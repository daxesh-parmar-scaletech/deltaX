import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

import { Clock, CheckCircle } from 'lucide-react';

export type Strategy = {
  strategy: string;
  description: string;
  timeframe: string;
  pros: string[];
  cons: string[];
};

export const StrategyCard = ({ strategy }: { strategy: Strategy }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{strategy.strategy}</CardTitle>
        <p className="text-muted-foreground text-sm">{strategy.description}</p>
        <div className="flex items-center gap-2 mt-1">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm">{strategy.timeframe}</span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4 className="text-sm font-medium text-green-600 mb-2">Pros</h4>
            <ul className="text-xs space-y-1">
              {strategy.pros.map((pro, index) => (
                <li key={index} className="flex items-center gap-1">
                  <CheckCircle className="h-3 w-3 text-green-500" />
                  {pro}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-medium text-orange-600 mb-2">Cons</h4>
            <ul className="text-xs space-y-1">
              {strategy.cons.map((con, index) => (
                <li key={index} className="flex items-center gap-1">
                  <div className="h-3 w-3 rounded-full bg-orange-500" />
                  {con}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
