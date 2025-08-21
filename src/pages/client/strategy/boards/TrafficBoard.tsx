import { DollarSign, TrendingUp } from 'lucide-react';
import { StrategyCard, type Strategy } from './StrategyCard';

export const TrafficBoard = () => {
  const organicStrategies: Strategy[] = [
    {
      strategy: 'Content Marketing',
      description: 'Educational blog posts and videos',
      timeframe: '3-6 months',
      pros: ['High-quality leads', 'Long-term asset', 'Authority building'],
      cons: ['Time intensive', 'Slow initial results'],
    },
    {
      strategy: 'Social Media Organic',
      description: 'Platform-specific value content',
      timeframe: '1-3 months',
      pros: ['Direct engagement', 'Community building', 'Cost effective'],
      cons: ['Algorithm dependent', 'Time consuming'],
    },
  ];

  const paidStrategies: Strategy[] = [
    {
      strategy: 'Facebook/Instagram Ads',
      description: 'Targeted campaigns to warm audiences',
      timeframe: '1-4 weeks',
      pros: ['Quick results', 'Precise targeting', 'Scalable'],
      cons: ['Requires budget', 'Learning curve'],
    },
    {
      strategy: 'Google Ads',
      description: 'Search and display campaigns',
      timeframe: '2-6 weeks',
      pros: ['High intent traffic', 'Immediate visibility', 'Measurable ROI'],
      cons: ['Competitive', 'Requires optimization'],
    },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-green-500" />
          Organic Strategies
        </h3>
        <div className="space-y-4">
          {organicStrategies.map((strategy, index) => (
            <StrategyCard key={index} strategy={strategy} />
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <DollarSign className="h-5 w-5 text-blue-500" />
          Paid Strategies
        </h3>
        <div className="space-y-4">
          {paidStrategies.map((strategy, index) => (
            <StrategyCard key={index} strategy={strategy} />
          ))}
        </div>
      </div>
    </div>
  );
};
