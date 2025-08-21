import { useState, useRef, useEffect } from 'react';
import { Send, User, Loader2 } from 'lucide-react';

import TypngAnimation from './ui/TypngAnimation';
import { Button } from '../../../components/ui/ButtonUI';
import { cn } from '../../../utils/utils';
import { Input } from './ui/input';
import { ScrollArea } from '../../../components/ui/scroll-area';
import { Avatar, AvatarFallback } from './ui/avatar';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  isTyping?: boolean;
}

interface ChatInterfaceProps {
  onCompleteAssessment?: (assessmentData: any) => void;
}

export function ChatInterface({ onCompleteAssessment }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content:
        "Hello! I'm René Renk, your business strategist. I'll help analyze your business and create a personalized growth strategy. Let's start with a simple question: Do you already have an online business, or do you want to build one from scratch?",
      sender: 'ai',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [currentQuestionStep, setCurrentQuestionStep] = useState(1);
  const [assessmentData, setAssessmentData] = useState<any>({});
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]') as HTMLDivElement;
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsAiTyping(true);

    // Refocus input after sending message
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100);

    // Simulate AI response with actual business coaching logic
    setTimeout(() => {
      const aiResponse = generateAiResponse(inputValue, currentQuestionStep, assessmentData);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: aiResponse.message,
        sender: 'ai',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsAiTyping(false);
      setCurrentQuestionStep(prev => prev + 1);

      if (aiResponse.assessmentUpdate) {
        const updatedData = { ...assessmentData, ...aiResponse.assessmentUpdate };
        setAssessmentData(updatedData);

        if (aiResponse.isComplete && onCompleteAssessment) {
          onCompleteAssessment(updatedData);
        }
      }
    }, 1500 + Math.random() * 1000);
  };

  const generateAiResponse = (userInput: string, step: number, currentData: any) => {
    interface AiResponse {
      message: string;
      assessmentUpdate?: any;
      isComplete?: boolean;
    }

    const responses: Record<number, AiResponse> = {
      1: {
        message:
          userInput.toLowerCase().includes('existing') || userInput.toLowerCase().includes('have')
            ? "Great! Since you already have a business, I'd love to understand it better. What is your niche or industry? For example, are you in fitness, coaching, e-commerce, consulting, or something else?"
            : "Excellent! Starting a new business is exciting. What area do you have special expertise, passion, or hobby that you'd like to monetize? For example, cooking, personal development, finance, marketing, or any other field you're knowledgeable about?",
        assessmentUpdate: {
          businessType: userInput.toLowerCase().includes('existing') ? 'existing' : 'new',
        },
      },
      2: {
        message:
          currentData.businessType === 'existing'
            ? 'Thanks for sharing your niche! Now, I need to understand your current financial position. What are your average monthly revenue and profit? Please provide specific numbers if possible - this helps me create the most accurate strategy for your growth.'
            : "That's a valuable area of expertise! Now, what kind of problem do you want to solve for your future target audience? What specific result do you want to enable for your clients through your expertise?",
        assessmentUpdate: { niche: 'captured' },
      },
      3: {
        message:
          currentData.businessType === 'existing'
            ? 'Perfect! Understanding your financials is crucial. Next, what is the price of your most expensive product or service, and approximately how many customers do you have for this product per year? This helps me calculate your customer lifetime value.'
            : 'Excellent vision! What kind of business model are you considering? Are you thinking about coaching programs, online courses, digital products, consulting services, or perhaps a combination? And do you have any initial ideas for pricing?',
        assessmentUpdate: { finances: 'captured' },
      },
      4: {
        message:
          "Now I'd like to understand your current marketing approach. What traffic sources are you currently using or planning to use? For example: Instagram, Facebook, YouTube, Google Ads, email marketing, content marketing, or others?",
        assessmentUpdate: { products: 'captured' },
      },
      5: {
        message:
          'Great information! Last question: What are your biggest challenges right now? Are you struggling with lead generation, converting prospects to customers, scaling your operations, time management, or something else? Understanding your pain points helps me prioritize the strategy.',
        assessmentUpdate: { marketing: 'captured' },
      },
      6: {
        message:
          "Perfect! I have all the information I need to create your personalized business strategy. I'm analyzing your responses and will present you with a comprehensive strategy board that includes your client analysis, strategic roadmap, product recommendations, marketing funnels, and traffic strategies. This will appear in just a moment!",
        assessmentUpdate: { challenges: 'captured' },
        isComplete: true,
      },
    };

    return (
      responses[step] || {
        message: 'Thank you for that information. Let me process everything and create your strategy.',
        isComplete: true,
      }
    );
  };

  return (
    <div className="flex flex-col h-[calc(100vh-300px)] border border-border rounded-lg bg-card shadow-lg">
      {/* Chat Header */}
      <div className="flex items-center gap-3 p-4 border-b border-border gradient-accent">
        <Avatar className="h-8 w-8">
          <AvatarFallback className="bg-primary text-primary-foreground">
            <AIAvatar />
            {/* <Bot  /> */}
          </AvatarFallback>
        </Avatar>
        <div>
          <h3 className="font-semibold text-sm">Business Strategist</h3>
          <p className="text-xs text-muted-foreground">Building your personalized strategy</p>
        </div>
      </div>

      {/* Messages Area */}
      <ScrollArea className="flex-1 px-4 " ref={scrollAreaRef}>
        <div className="space-y-4 py-4">
          {messages.map(message => (
            <div
              key={message.id}
              className={cn('flex gap-3 chat-message-enter', message.sender === 'user' ? 'flex-row-reverse' : 'flex-row')}
            >
              <Avatar className="h-8 w-8">
                <AvatarFallback
                  className={cn(
                    message.sender === 'user'
                      ? 'bg-chat-user-bg text-chat-user-fg shadow-md'
                      : 'bg-chat-ai-bg text-chat-ai-fg border shadow-md'
                  )}
                >
                  {message.sender === 'user' ? <User className="h-4 w-4" /> : <AIAvatar />}
                </AvatarFallback>
              </Avatar>
              <div
                className={cn(
                  'max-w-[80%] rounded-lg p-3 text-sm',
                  message.sender === 'user'
                    ? 'bg-chat-user-bg text-chat-user-fg shadow-md'
                    : 'bg-chat-ai-bg text-chat-ai-fg shadow-md border'
                )}
              >
                {message.content}
                <div className="text-xs opacity-70 mt-1">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}

          {/* AI Typing Indicator */}
          {isAiTyping && <TypngAnimation />}
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="p-4 border-t border-border bg-muted/30">
        <div className="flex gap-2">
          <Input
            ref={inputRef}
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            placeholder="Type your response..."
            className="flex-1"
            onKeyPress={e => e.key === 'Enter' && handleSendMessage()}
            disabled={isAiTyping}
          />
          <Button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isAiTyping}
            className="gradient-primary text-primary-foreground hover:opacity-90"
          >
            {isAiTyping ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </Button>
        </div>
      </div>
    </div>
  );
}

export const AIAvatar = () => (
  <img
    className="object-contain"
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2cHTUHgtPS8TXJPNe2UeCKyQLNFUtACt8rtk6WX0v0PADqNky7z8p60xLPF984gfsCSk&usqp=CAU"
    alt="rene"
  ></img>
);
