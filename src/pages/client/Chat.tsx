import React from 'react';
import { Card } from '../../components/ui/Card';

import { ChatInterface } from './chat/ChatInterface';

export const Chat: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">AI Chat Assistant</h1>
          <p className="text-gray-600 mt-1">Get personalized business guidance through our AI coach</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 ">
        <Card className="lg:col-span-3 h-full flex flex-col" padding="none">
          <ChatInterface />
        </Card>
      </div>
    </div>
  );
};
