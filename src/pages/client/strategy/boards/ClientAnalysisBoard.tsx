import { Users, Target } from 'lucide-react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';

ChartJS.register(ArcElement, Tooltip, Legend);

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const clientSegments = [
  { name: 'Early-Stage Entrepreneurs', value: 35 },
  { name: 'Scaling Business Owners', value: 25 },
  { name: 'Coaches & Consultants', value: 20 },
  { name: 'E-commerce Founders', value: 15 },
  { name: 'Other Professionals', value: 5 },
];

export const ClientAnalysisBoard = () => {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <Card className="border-l-4 border-l-blue-500">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-500" />
            Target
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-muted-foreground">
          <div>
            <h4 className="font-medium mb-2">Demographics & Psychographics</h4>
            <ul className="list-disc list-inside">
              <li>Business owners seeking growth (25-45 years)</li>
              <li>Tech-savvy professionals</li>
              <li>Invested in personal development</li>
              <li>Values efficiency and results</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">Fears & Challenges</h4>
            <ul className="list-disc list-inside">
              <li>Fear of stagnant growth</li>
              <li>Overwhelmed by marketing options</li>
              <li>Lack of systematic approach</li>
              <li>Time constraints</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">Desires & Vision</h4>
            <ul className="list-disc list-inside">
              <li>Predictable revenue growth</li>
              <li>Automated systems</li>
              <li>Freedom and flexibility</li>
              <li>Impact and legacy</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-purple-500">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-purple-500" />
            Client Segments
          </CardTitle>
        </CardHeader>
        <CardContent className="w-full ">
          <Pie data={chartData} options={chartOptions} />
        </CardContent>
      </Card>

      <Card className="border-l-4 border-l-green-500 flex flex-col justify-start">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5 text-green-500" />
            Strategic Assessment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Business Maturity</span>
              <Badge variant="secondary">{'Startup Stage'}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Market Positioning</span>
              <Badge variant="outline">Opportunity Rich</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Growth Potential</span>
              <Badge className="bg-success text-success-foreground">High</Badge>
            </div>
            <div className="mt-4 p-3 bg-accent/30 rounded-lg">
              <p className="text-sm font-medium mb-1">Key Insight</p>
              <p className="text-sm text-accent-foreground">
                {'You have valuable expertise. The key is packaging and positioning it for maximum market impact.'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const chartData = {
  labels: clientSegments.map(segment => segment.name),
  datasets: [
    {
      data: clientSegments.map(segment => segment.value),
      backgroundColor: COLORS,
      borderWidth: 1,
    },
  ],
};

const chartOptions = {
  responsive: true,
  plugins: {
    legend: {
      display: true,
      position: 'top' as const,
    },
    tooltip: {
      callbacks: {
        label: function (context) {
          const label = context.label || '';
          const value = context.parsed || 0;
          return `${label}: ${value}%`;
        },
      },
    },
  },
};
