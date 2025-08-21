import { FC } from 'react';
import { AIAvatar } from '../ChatInterface';
import { Avatar, AvatarFallback } from './avatar';

const TypngAnimation: FC = () => (
  <div className="flex gap-3">
    <Avatar className="h-8 w-8">
      <AvatarFallback className="bg-chat-ai-bg text-chat-ai-fg border shadow-md">
        <AIAvatar />
      </AvatarFallback>
    </Avatar>
    <div className="bg-chat-ai-bg text-chat-ai-fg rounded-lg p-3 text-sm border shadow-md">
      <div className="flex gap-1">
        <div className="w-2 h-2 bg-current rounded-full animate-thinking" />
        <div className="w-2 h-2 bg-current rounded-full animate-thinking" style={{ animationDelay: '0.2s' }}></div>
        <div className="w-2 h-2 bg-current rounded-full animate-thinking" style={{ animationDelay: '0.4s' }}></div>
      </div>
    </div>
  </div>
);

export default TypngAnimation;
