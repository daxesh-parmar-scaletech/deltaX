import { CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend, Filler } from 'chart.js';
import { cn } from '../../../../utils/utils';

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend, Filler);

export const StrategyRoadmapBoard = () => {
  return (
    <div>
      <div>
        <Line data={chartData} options={chartOptions} style={{ maxHeight: 300, width: '100%' }} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
        {phases.map((phase, index) => (
          <Card key={phase.phase} className={cn('transition-all', phase.status === 'active' && 'ring-2 ring-primary animate-pulse-glow')}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="flex items-start gap-1">
                  <div
                    className={cn(
                      'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium',
                      phase.status === 'active' ? 'gradient-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                    )}
                  >
                    {index + 1}
                  </div>
                  <div>
                    <div className="text-lg">{phase.title}</div>
                    <div className="text-sm text-muted-foreground font-normal">{phase.duration}</div>
                  </div>
                </CardTitle>
                <Badge variant={phase.status === 'active' ? 'default' : 'secondary'}>
                  {phase.status === 'active' ? 'Current Phase' : 'Upcoming'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-2">
                {phase.tasks.map((task, taskIndex) => (
                  <div key={taskIndex} className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-muted-foreground" />
                    {task}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

const phases = [
  {
    phase: 'Phase 1',
    title: 'Foundation & Optimization',
    duration: 'Month 1-2',
    status: 'active',
    tasks: [
      'Audit current systems and processes',
      'Optimize high-converting elements',
      'Implement tracking and analytics',
      'Create content calendar',
    ],
  },
  {
    phase: 'Phase 2',
    title: 'Traffic & Lead Generation',
    duration: 'Month 2-4',
    status: 'upcoming',
    tasks: [
      'Launch targeted advertising campaigns',
      'Optimize organic content strategy',
      'Build strategic partnerships',
      'Implement lead magnets',
    ],
  },
  {
    phase: 'Phase 3',
    title: 'Scale & Systematize',
    duration: 'Month 4-6',
    status: 'upcoming',
    tasks: ['Automate repetitive processes', 'Expand successful campaigns', 'Develop team and systems', 'Launch premium offerings'],
  },
];

const progressData = [
  { month: 'Jan', progress: 20, phase: 'Phase 1' },
  { month: 'Feb', progress: 40, phase: 'Phase 1' },
  { month: 'Mar', progress: 60, phase: 'Phase 2' },
  { month: 'Apr', progress: 70, phase: 'Phase 2' },
  { month: 'May', progress: 85, phase: 'Phase 3' },
  { month: 'Jun', progress: 100, phase: 'Phase 3' },
];

const chartData = {
  labels: progressData.map(item => item.month),
  datasets: [
    {
      label: 'Progress',
      data: progressData.map(item => item.progress),
      fill: true,
      backgroundColor: 'rgba(59, 130, 246, 0.2)',
      borderColor: '#3b82f6',
      tension: 0.4,

      pointRadius: 8, // bigger points
      pointHoverRadius: 12, // bigger on hover

      // Different colors per point (example colors)
      pointBackgroundColor: [
        'rgba(59, 130, 246, 0.4)', // light blue
        'rgba(16, 185, 129, 0.4)', // light green
        'rgba(245, 158, 11, 0.4)', // light amber
        'rgba(239, 68, 68, 0.4)', // light red
        'rgba(139, 92, 246, 0.4)', // light purple
        'rgba(217, 70, 239, 0.4)', // light pink
      ],
    },
  ],
};

const chartOptions = {
  responsive: true,
  onHover: (event: any, chartElement: any) => {
    const target = event.native ? event.native.target : event.target;
    if (chartElement.length) {
      target.style.cursor = 'pointer'; // Show pointer when hovered over any point
    } else {
      target.style.cursor = 'default'; // Default cursor otherwise
    }
  },
  plugins: {
    tooltip: {
      callbacks: {
        title: context => {
          const idx = context[0].dataIndex;
          const phaseObj = phases.find(p => p.phase === progressData[idx].phase);
          console.log('🚀 ~ context:', context);
          return `${context[0].label} - ${phaseObj?.title || ''}`;
        },
        label: context => {
          const idx = context.dataIndex;
          const phaseObj = phases.find(p => p.phase === progressData[idx].phase);
          if (phaseObj?.tasks) {
            // Return array: first line is progress, following are tasks as bullet points
            return [
              `Progress: ${context.parsed.y}%`,
              ...phaseObj.tasks.slice(0, 2).map(task => `• ${task}`), // prefixed with bullet
            ];
          }
          return `Progress: ${context.parsed.y}%`;
        },
      },
    },
  },
  scales: {
    x: { title: { display: true, text: 'Month' } },
    y: { title: { display: true, text: 'Progress (%)' }, beginAtZero: true, max: 100 },
  },
};
