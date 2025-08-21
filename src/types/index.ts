export interface Coach {
  id: string;
  name: string;
  email: string;
  company: string;
  avatar?: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  company: string;
  avatar?: string;
  engagementScore: number;
  lastActive: string;
  isHighPotential: boolean;
  isEngagedProactively: boolean;
  conversationsCount: number;
}

export interface AIAgent {
  id: string;
  name: string;
  description: string;
  createdOn: string;
  lastActive: string;
  status: 'active' | 'inactive' | 'draft';
  questionsCount: number;
  engagementsCount: number;
}

export interface Question {
  id: string;
  text: string;
  type: 'multiple-choice' | 'text' | 'scale';
  options?: string[];
  required: boolean;
  category: 'classification' | 'business-info' | 'goals' | 'challenges';
}

export interface DashboardMetrics {
  totalAgents: number;
  activeClients: number;
  totalRevenue: number;
  monthlyGrowth: number;
  engagementData: {
    labels: string[];
    data: number[];
  };
  revenueData: {
    labels: string[];
    data: number[];
  };
  clientStatusData: {
    labels: string[];
    data: number[];
  };
}

export type UserRole = 'coach' | 'client';