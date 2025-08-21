import { useState } from 'react';

import { Users, Target, ShoppingBag, Filter, TrendingUp } from 'lucide-react';
import { ClientAnalysisBoard } from './boards/ClientAnalysisBoard';
import { StrategyRoadmapBoard } from './boards/StrategyRoadmapBoard';
import { ProductsBoard } from './boards/ProductsBoard';
import { FunnelsBoard } from './boards/FunnelsBoard';
import { TrafficBoard } from './boards/TrafficBoard';
import { cn } from '../../../utils/utils';
import { Button } from '../../../components/ui/ButtonUI';

export function StrategyBoards() {
  const [activeBoard, setActiveBoard] = useState<string>('analysis');

  const boards = [
    { id: 'analysis', title: 'Client Analysis', icon: Users, color: 'bg-blue-500' },
    { id: 'roadmap', title: 'Strategy Roadmap', icon: Target, color: 'bg-purple-500' },
    { id: 'products', title: 'Products & Offers', icon: ShoppingBag, color: 'bg-green-500' },
    { id: 'funnels', title: 'Marketing Funnels', icon: Filter, color: 'bg-orange-500' },
    { id: 'traffic', title: 'Traffic Strategies', icon: TrendingUp, color: 'bg-pink-500' },
  ];

  const renderBoardContent = () => {
    switch (activeBoard) {
      case 'analysis':
        return <ClientAnalysisBoard />;
      case 'roadmap':
        return <StrategyRoadmapBoard />;
      case 'products':
        return <ProductsBoard />;
      case 'funnels':
        return <FunnelsBoard />;
      case 'traffic':
        return <TrafficBoard />;
      default:
        return <ClientAnalysisBoard />;
    }
  };

  return (
    <div className="w-full space-y-16">
      <div className="flex flex-wrap gap-2">
        {boards.map(board => {
          const Icon = board.icon;
          return (
            <Button
              key={board.id}
              variant={activeBoard === board.id ? 'default' : 'outline'}
              onClick={() => setActiveBoard(board.id)}
              className={cn(
                'flex items-center gap-2 transition-all hover:text-primary-foreground',
                activeBoard === board.id && 'gradient-primary text-primary-foreground'
              )}
            >
              <Icon className="h-4 w-4" />
              {board.title}
            </Button>
          );
        })}
      </div>

      <div className="animate-slide-in-bottom">{renderBoardContent()}</div>
    </div>
  );
}
