import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { defaultQuestions } from '../../utils/sampleData';
import { ArrowLeft, Plus, Edit, Trash2, Play, Upload, Save } from 'lucide-react';
import { Question } from '../../types';

export const ConfigureAgent: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNewAgent = !id;
  
  const [agentName, setAgentName] = useState(
    isNewAgent ? '' : 'Business Foundation Assessor'
  );
  const [agentDescription, setAgentDescription] = useState(
    isNewAgent ? '' : 'Evaluates business readiness and foundation strength'
  );
  const [questions, setQuestions] = useState<Question[]>(defaultQuestions);
  const [showQuestionForm, setShowQuestionForm] = useState(false);
  const [newQuestion, setNewQuestion] = useState<Partial<Question>>({
    text: '',
    type: 'text',
    required: false,
    category: 'business-info'
  });

  const handleSave = () => {
    // TODO: Implement save functionality
    console.log('Saving agent:', { agentName, agentDescription, questions });
    navigate('/agents');
  };

  const handleAddQuestion = () => {
    if (newQuestion.text) {
      const question: Question = {
        id: Date.now().toString(),
        text: newQuestion.text,
        type: newQuestion.type || 'text',
        required: newQuestion.required || false,
        category: newQuestion.category || 'business-info',
        options: newQuestion.options
      };
      setQuestions([...questions, question]);
      setNewQuestion({
        text: '',
        type: 'text',
        required: false,
        category: 'business-info'
      });
      setShowQuestionForm(false);
    }
  };

  const handleDeleteQuestion = (questionId: string) => {
    setQuestions(questions.filter(q => q.id !== questionId));
  };

  const getCategoryColor = (category: Question['category']) => {
    const colors = {
      'classification': 'info',
      'business-info': 'success',
      'goals': 'warning',
      'challenges': 'danger'
    } as const;
    return colors[category];
  };

  const getCategoryLabel = (category: Question['category']) => {
    const labels = {
      'classification': 'Classification',
      'business-info': 'Business Info',
      'goals': 'Goals',
      'challenges': 'Challenges'
    };
    return labels[category];
  };

  const getTypeIcon = (type: Question['type']) => {
    switch (type) {
      case 'multiple-choice':
        return '📝';
      case 'text':
        return '✏️';
      case 'scale':
        return '📊';
      default:
        return '❓';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button 
            variant="ghost" 
            size="sm" 
            icon={<ArrowLeft className="h-4 w-4" />}
            onClick={() => navigate('/agents')}
          >
            Back to Agents
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {isNewAgent ? 'Create New AI Agent' : 'Configure AI Agent'}
            </h1>
            <p className="text-gray-600 mt-1">
              {isNewAgent ? 'Set up a new AI agent with custom questions' : 'Set up questions and customize your agent\'s behavior'}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" icon={<Play className="h-4 w-4" />}>
            Test Agent in Playground
          </Button>
          <Button icon={<Save className="h-4 w-4" />} onClick={handleSave}>
            Save Changes
          </Button>
        </div>
      </div>

      {/* Agent Configuration */}
      <Card>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Agent Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Agent Name"
                value={agentName}
                onChange={(e) => setAgentName(e.target.value)}
                placeholder="Enter agent name"
                required
              />
              <Input
                label="Description"
                value={agentDescription}
                onChange={(e) => setAgentDescription(e.target.value)}
                placeholder="Brief description of the agent's purpose"
                required
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Question Configuration */}
      <Card>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Questions Configuration</h3>
              <p className="text-sm text-gray-600 mt-1">
                Customize the questions your AI agent will ask clients
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" icon={<Upload className="h-4 w-4" />} size="sm">
                Upload CSV
              </Button>
              <Button 
                icon={<Plus className="h-4 w-4" />} 
                size="sm"
                onClick={() => setShowQuestionForm(true)}
              >
                Add Question
              </Button>
            </div>
          </div>

          {/* Question Categories Summary */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg">
            {['classification', 'business-info', 'goals', 'challenges'].map(category => {
              const count = questions.filter(q => q.category === category as Question['category']).length;
              return (
                <div key={category} className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{count}</div>
                  <div className="text-sm text-gray-600 capitalize">{category.replace('-', ' ')}</div>
                </div>
              );
            })}
          </div>

          {/* Questions List */}
          <div className="space-y-4">
            {questions.map((question, index) => (
              <div key={question.id} className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center space-x-3">
                      <span className="text-lg">{getTypeIcon(question.type)}</span>
                      <Badge variant={getCategoryColor(question.category)} size="sm">
                        {getCategoryLabel(question.category)}
                      </Badge>
                      {question.required && (
                        <Badge variant="danger" size="sm">Required</Badge>
                      )}
                      <span className="text-sm text-gray-500">Question {index + 1}</span>
                    </div>
                    
                    <p className="text-gray-900 font-medium">{question.text}</p>
                    
                    {question.options && question.options.length > 0 && (
                      <div className="ml-4 space-y-1">
                        {question.options.map((option, optionIndex) => (
                          <div key={optionIndex} className="text-sm text-gray-600 flex items-center">
                            <span className="w-2 h-2 bg-gray-300 rounded-full mr-2"></span>
                            {option}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    <Button variant="ghost" size="sm" icon={<Edit className="h-4 w-4" />} />
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      icon={<Trash2 className="h-4 w-4 text-red-500" />}
                      onClick={() => handleDeleteQuestion(question.id)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Add New Question Form */}
          {showQuestionForm ? (
            <Card className="border-2 border-blue-200 bg-blue-50">
              <div className="space-y-4">
                <h4 className="text-lg font-medium text-gray-900">Add New Question</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <Input
                      label="Question Text"
                      value={newQuestion.text || ''}
                      onChange={(e) => setNewQuestion({...newQuestion, text: e.target.value})}
                      placeholder="Enter your question"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Question Type
                    </label>
                    <select
                      value={newQuestion.type || 'text'}
                      onChange={(e) => setNewQuestion({...newQuestion, type: e.target.value as Question['type']})}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="text">Text Input</option>
                      <option value="multiple-choice">Multiple Choice</option>
                      <option value="scale">Scale (1-10)</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Category
                    </label>
                    <select
                      value={newQuestion.category || 'business-info'}
                      onChange={(e) => setNewQuestion({...newQuestion, category: e.target.value as Question['category']})}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="classification">Classification</option>
                      <option value="business-info">Business Info</option>
                      <option value="goals">Goals</option>
                      <option value="challenges">Challenges</option>
                    </select>
                  </div>
                  
                  {newQuestion.type === 'multiple-choice' && (
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Options (one per line)
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Option 1&#10;Option 2&#10;Option 3"
                        onChange={(e) => setNewQuestion({
                          ...newQuestion, 
                          options: e.target.value.split('\n').filter(opt => opt.trim())
                        })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                  )}
                  
                  <div className="md:col-span-2">
                    <label className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={newQuestion.required || false}
                        onChange={(e) => setNewQuestion({...newQuestion, required: e.target.checked})}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">Required question</span>
                    </label>
                  </div>
                </div>
                
                <div className="flex justify-end space-x-3">
                  <Button 
                    variant="outline" 
                    onClick={() => setShowQuestionForm(false)}
                  >
                    Cancel
                  </Button>
                  <Button onClick={handleAddQuestion}>
                    Add Question
                  </Button>
                </div>
              </div>
            </Card>
          ) : (
            <Card className="border-2 border-dashed border-gray-200 bg-gray-50">
              <div className="text-center py-8">
                <Plus className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">Add New Question</h4>
                <p className="text-gray-600 mb-4">Create a custom question for your AI agent</p>
                <Button 
                  variant="outline"
                  onClick={() => setShowQuestionForm(true)}
                >
                  Create Question
                </Button>
              </div>
            </Card>
          )}
        </div>
      </Card>

      {/* Settings */}
      <Card>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Agent Settings</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Enable Auto-responses</p>
                <p className="text-xs text-gray-600">Agent will automatically respond to common queries</p>
              </div>
              <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600 transition-colors">
                <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
              </button>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Collect Analytics</p>
                <p className="text-xs text-gray-600">Track engagement metrics and response patterns</p>
              </div>
              <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600 transition-colors">
                <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
              </button>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Send Notifications</p>
                <p className="text-xs text-gray-600">Notify when clients complete assessments</p>
              </div>
              <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition-colors">
                <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};