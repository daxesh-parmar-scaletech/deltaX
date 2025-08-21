import { AIAgent, Client, DashboardMetrics, Question } from '../types';

export const sampleAgents: AIAgent[] = [
  {
    id: '1',
    name: 'Business Foundation Assessor',
    description: 'Evaluates business readiness and foundation strength',
    createdOn: '2024-01-15',
    lastActive: '2024-01-28',
    status: 'active',
    questionsCount: 12,
    engagementsCount: 34
  },
  {
    id: '2',
    name: 'Growth Strategy Consultant',
    description: 'Identifies growth opportunities and scaling strategies',
    createdOn: '2024-01-10',
    lastActive: '2024-01-27',
    status: 'active',
    questionsCount: 15,
    engagementsCount: 28
  },
  {
    id: '3',
    name: 'Market Research Analyst',
    description: 'Analyzes market conditions and competitive landscape',
    createdOn: '2024-01-08',
    lastActive: '2024-01-20',
    status: 'inactive',
    questionsCount: 8,
    engagementsCount: 12
  },
  {
    id: '4',
    name: 'Revenue Optimization Expert',
    description: 'Focuses on revenue streams and monetization strategies',
    createdOn: '2024-01-05',
    lastActive: '2024-01-25',
    status: 'draft',
    questionsCount: 10,
    engagementsCount: 0
  }
];

export const sampleClients: Client[] = [
  {
    id: '1',
    name: 'Michael Chen',
    email: 'michael.chen@techstartup.com',
    company: 'TechStart Solutions',
    avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400',
    engagementScore: 92,
    lastActive: '2024-01-28',
    isHighPotential: true,
    isEngagedProactively: true,
    conversationsCount: 12
  },
  {
    id: '2',
    name: 'Emily Rodriguez',
    email: 'emily@fashionbrand.com',
    company: 'Sustainable Fashion Co.',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    engagementScore: 78,
    lastActive: '2024-01-26',
    isHighPotential: true,
    isEngagedProactively: false,
    conversationsCount: 8
  },
  {
    id: '3',
    name: 'David Thompson',
    email: 'david@consultingfirm.com',
    company: 'Strategic Consulting Group',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
    engagementScore: 65,
    lastActive: '2024-01-24',
    isHighPotential: false,
    isEngagedProactively: true,
    conversationsCount: 15
  },
  {
    id: '4',
    name: 'Lisa Park',
    email: 'lisa@healthwellness.com',
    company: 'Wellness Innovations',
    avatar: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=400',
    engagementScore: 45,
    lastActive: '2024-01-22',
    isHighPotential: false,
    isEngagedProactively: false,
    conversationsCount: 4
  }
];

export const dashboardMetrics: DashboardMetrics = {
  totalAgents: 4,
  activeClients: 24,
  totalRevenue: 125000,
  monthlyGrowth: 15.3,
  engagementData: {
    labels: ['Jan 1', 'Jan 8', 'Jan 15', 'Jan 22', 'Jan 29'],
    data: [42, 55, 67, 48, 73]
  },
  revenueData: {
    labels: ['Oct', 'Nov', 'Dec', 'Jan'],
    data: [85000, 92000, 108000, 125000]
  },
  clientStatusData: {
    labels: ['Active', 'Inactive', 'New'],
    data: [18, 6, 8]
  }
};

export const defaultQuestions: Question[] = [
  {
    id: '1',
    text: 'Do you already have an online business, or do you want to build one?',
    type: 'multiple-choice',
    options: ['I have an existing online business', 'I want to build a new business', 'I have an offline business seeking online expansion'],
    required: true,
    category: 'classification'
  },
  {
    id: '2',
    text: 'What is your primary business niche or industry?',
    type: 'text',
    required: true,
    category: 'business-info'
  },
  {
    id: '3',
    text: 'What is your current monthly revenue range?',
    type: 'multiple-choice',
    options: ['$0 - $1,000', '$1,000 - $10,000', '$10,000 - $50,000', '$50,000+'],
    required: false,
    category: 'business-info'
  },
  {
    id: '4',
    text: 'What are your main products or services?',
    type: 'text',
    required: true,
    category: 'business-info'
  },
  {
    id: '5',
    text: 'How automated are your current business processes?',
    type: 'scale',
    required: false,
    category: 'business-info'
  },
  {
    id: '6',
    text: 'What is your biggest business challenge right now?',
    type: 'multiple-choice',
    options: ['Getting more customers', 'Increasing revenue per customer', 'Scaling operations', 'Managing team/resources', 'Product development', 'Market positioning'],
    required: true,
    category: 'challenges'
  },
  {
    id: '7',
    text: 'What are your primary business goals for the next 6 months?',
    type: 'text',
    required: true,
    category: 'goals'
  }
];