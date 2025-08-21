import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { ArrowDown } from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export const FunnelsBoard = () => {
  return (
    <div className="grid grid-cols-2 gap-2">
      <div className="space-y-6">
        {funnelSteps.map((step, index) => (
          <div key={index} className="relative">
            <Card className="border-none shadow-md bg-gradient-to-r from-indigo-50 via-white to-indigo-50 hover:shadow-lg transition-all">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold">{step.step}</CardTitle>
                  <Badge variant="secondary" className="text-xs">
                    {step.conversion}%
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{step.description}</p>
                <div className="mt-3 rounded-md bg-muted/50 p-2 text-xs">{getStepStrategy(step.step)}</div>
              </CardContent>
            </Card>

            {index < funnelSteps.length - 1 && (
              <div className="flex justify-center mt-6">
                <ArrowDown className="h-6 w-6 text-primary" />
              </div>
            )}
          </div>
        ))}
      </div>
      <div>
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold tracking-tight">Marketing Funnel Strategy</h2>
          <p className="text-muted-foreground text-sm">Conversion journey for launching business</p>
        </div>
        <Bar data={chartData} options={chartOptions} style={{ padding: '30px' }} />
      </div>
    </div>
  );
};

function getStepStrategy(step: string): string {
  const strategies: Record<string, string> = {
    'Traffic Source': 'Start with one primary channel and master before expanding',
    'Landing Page': 'High-converting design with clear value proposition and social proof',
    'Email Sequence': 'Build trust through valuable content while positioning your expertise',
    'Sales Page': 'Address specific pain points with compelling transformation promise',
    'Upsell/Cross-sell': 'Maximize customer lifetime value with relevant additional offerings',
  };
  return strategies[step] || 'Optimize for maximum conversion and user experience';
}

const funnelSteps = [
  { name: 'Traffic Source', step: 'Traffic Source', description: 'Social media, ads, content marketing', conversion: 100 },
  { name: 'Landing Page', step: 'Landing Page', description: 'Lead magnet opt-in', conversion: 30 },
  { name: 'Email Sequence', step: 'Email Sequence', description: 'Value-driven nurture series', conversion: 20 },
  { name: 'Sales Page', step: 'Sales Page', description: 'Core offer presentation', conversion: 6 },
  { name: 'Upsell/Cross-sell', step: 'Upsell/Cross-sell', description: 'Additional value offerings', conversion: 25 },
];

const chartData = {
  labels: funnelSteps.map(step => step.step),
  datasets: [
    {
      label: 'Conversion (%)',
      data: funnelSteps.map(step => step.conversion),
      backgroundColor: '#82ca9d',
      borderRadius: 4,
      barThickness: 80,
    },
  ],
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      callbacks: {
        label: context => `${context.parsed.y}%`,
      },
    },
  },
  scales: {
    x: {
      ticks: {
        format: { localeMatcher: 'best fit' },
        font: { size: 12 },
        maxRotation: 0,
        minRotation: 0,
      },
    },
    y: {
      beginAtZero: true,
      suggestedMax: 120,
    },
  },
};
