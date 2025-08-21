import React from 'react';
import { Card } from '../../components/ui/Card';
import { LineChart } from '../../components/charts/LineChart';
import { BarChart } from '../../components/charts/BarChart';
import { DoughnutChart } from '../../components/charts/DoughnutChart';
import { dashboardMetrics } from '../../utils/sampleData';
import { 
  Bot, 
  Users, 
  DollarSign, 
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const metrics = dashboardMetrics;

  const engagementChartData = {
    labels: metrics.engagementData.labels,
    datasets: [
      {
        label: 'Client Engagements',
        data: metrics.engagementData.data,
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const revenueChartData = {
    labels: metrics.revenueData.labels,
    datasets: [
      {
        label: 'Revenue',
        data: metrics.revenueData.data,
        backgroundColor: ['#10B981', '#059669', '#047857', '#065F46'],
        borderColor: '#065F46',
        borderWidth: 1,
      },
    ],
  };

  const clientStatusChartData = {
    labels: metrics.clientStatusData.labels,
    datasets: [
      {
        data: metrics.clientStatusData.data,
        backgroundColor: ['#3B82F6', '#6B7280', '#10B981'],
        borderColor: ['#1E40AF', '#4B5563', '#059669'],
        borderWidth: 2,
      },
    ],
  };

  const metricCards = [
    {
      title: 'Total AI Agents',
      value: metrics.totalAgents.toString(),
      icon: Bot,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      trend: '+2 this month',
      trendUp: true
    },
    {
      title: 'Active Clients',
      value: metrics.activeClients.toString(),
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      trend: '+8 this month',
      trendUp: true
    },
    {
      title: 'Total Revenue',
      value: `$${(metrics.totalRevenue / 1000).toFixed(0)}k`,
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      trend: `+${metrics.monthlyGrowth}%`,
      trendUp: true
    },
    {
      title: 'Growth Rate',
      value: `${metrics.monthlyGrowth}%`,
      icon: TrendingUp,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      trend: '+2.1% vs last month',
      trendUp: true
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your coaching business.</p>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metricCards.map((metric, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{metric.value}</p>
                <div className="flex items-center mt-2">
                  {metric.trendUp ? (
                    <ArrowUpRight className="h-4 w-4 text-green-500" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4 text-red-500" />
                  )}
                  <span className={`text-sm ml-1 ${metric.trendUp ? 'text-green-600' : 'text-red-600'}`}>
                    {metric.trend}
                  </span>
                </div>
              </div>
              <div className={`p-3 rounded-lg ${metric.bgColor}`}>
                <metric.icon className={`h-6 w-6 ${metric.color}`} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Client Engagement Trends</h3>
            <p className="text-sm text-gray-600">Daily engagement over the past month</p>
          </div>
          <LineChart data={engagementChartData} height={250} />
        </Card>

        <Card>
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Revenue Growth</h3>
            <p className="text-sm text-gray-600">Monthly revenue progression</p>
          </div>
          <BarChart data={revenueChartData} height={250} />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Client Status Distribution</h3>
            <p className="text-sm text-gray-600">Breakdown of client activity levels</p>
          </div>
          <DoughnutChart data={clientStatusChartData} height={200} />
        </Card>

        <Card className="lg:col-span-2">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
            <p className="text-sm text-gray-600">Latest client interactions and system updates</p>
          </div>
          <div className="space-y-4">
            {[
              {
                title: 'New client engagement',
                description: 'Michael Chen completed Business Foundation Assessment',
                time: '2 hours ago',
                type: 'engagement'
              },
              {
                title: 'AI Agent Update',
                description: 'Growth Strategy Consultant agent was updated with new questions',
                time: '4 hours ago',
                type: 'system'
              },
              {
                title: 'Revenue Milestone',
                description: 'Monthly revenue target of $125k achieved',
                time: '1 day ago',
                type: 'revenue'
              },
              {
                title: 'Client Conversion',
                description: 'Emily Rodriguez upgraded to premium coaching package',
                time: '2 days ago',
                type: 'conversion'
              }
            ].map((activity, index) => (
              <div key={index} className="flex items-start space-x-3 py-2">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'engagement' ? 'bg-blue-500' :
                  activity.type === 'system' ? 'bg-purple-500' :
                  activity.type === 'revenue' ? 'bg-green-500' : 'bg-orange-500'
                }`} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                  <p className="text-xs text-gray-600">{activity.description}</p>
                  <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};