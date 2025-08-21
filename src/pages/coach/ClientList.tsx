import React, { useState, useMemo } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { ProgressBar } from '../../components/ui/ProgressBar';
import { FilterSort } from '../../components/ui/FilterSort';
import { sampleClients } from '../../utils/sampleData';
import { 
  Users, 
  MessageCircle, 
  TrendingUp, 
  Star,
  MoreHorizontal,
  Mail,
  Building,
  Calendar,
  Filter
} from 'lucide-react';
import { Client } from '../../types';

export const ClientList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortBy, setSortBy] = useState('');

  const filteredAndSortedClients = useMemo(() => {
    let filtered = sampleClients.filter(client => {
      const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          client.company.toLowerCase().includes(searchTerm.toLowerCase());
      
      let matchesStatus = true;
      if (statusFilter === 'high-potential') matchesStatus = client.isHighPotential;
      if (statusFilter === 'engaged') matchesStatus = client.isEngagedProactively;
      if (statusFilter === 'active') matchesStatus = client.engagementScore > 70;
      
      return matchesSearch && matchesStatus;
    });

    if (sortBy) {
      filtered = [...filtered].sort((a, b) => {
        switch (sortBy) {
          case 'name':
            return a.name.localeCompare(b.name);
          case 'engagement':
            return b.engagementScore - a.engagementScore;
          case 'recent':
            return new Date(b.lastActive).getTime() - new Date(a.lastActive).getTime();
          case 'conversations':
            return b.conversationsCount - a.conversationsCount;
          default:
            return 0;
        }
      });
    }

    return filtered;
  }, [searchTerm, statusFilter, sortBy]);

  const handleReset = () => {
    setSearchTerm('');
    setStatusFilter('');
    setSortBy('');
  };

  const getEngagementColor = (score: number) => {
    if (score >= 80) return 'green';
    if (score >= 60) return 'blue';
    if (score >= 40) return 'yellow';
    return 'red';
  };

  const formatDate = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const sortOptions = [
    { label: 'Name', value: 'name' },
    { label: 'Engagement Score', value: 'engagement' },
    { label: 'Recent Activity', value: 'recent' },
    { label: 'Conversations', value: 'conversations' }
  ];

  const filterOptions = [
    { label: 'High Potential', value: 'high-potential' },
    { label: 'Engaged Proactively', value: 'engaged' },
    { label: 'Highly Active', value: 'active' }
  ];

  const summaryStats = {
    total: sampleClients.length,
    highPotential: sampleClients.filter(c => c.isHighPotential).length,
    engaged: sampleClients.filter(c => c.isEngagedProactively).length,
    avgEngagement: Math.round(sampleClients.reduce((sum, c) => sum + c.engagementScore, 0) / sampleClients.length)
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Client Management</h1>
          <p className="text-gray-600 mt-1">Monitor and manage your coaching clients</p>
        </div>
        <Button icon={<Users className="h-4 w-4" />}>
          Export Client List
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Clients</p>
              <p className="text-2xl font-bold text-gray-900">{summaryStats.total}</p>
            </div>
            <div className="p-2 bg-blue-100 rounded-lg">
              <Users className="h-5 w-5 text-blue-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">High Potential</p>
              <p className="text-2xl font-bold text-gray-900">{summaryStats.highPotential}</p>
            </div>
            <div className="p-2 bg-green-100 rounded-lg">
              <Star className="h-5 w-5 text-green-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Proactively Engaged</p>
              <p className="text-2xl font-bold text-gray-900">{summaryStats.engaged}</p>
            </div>
            <div className="p-2 bg-purple-100 rounded-lg">
              <TrendingUp className="h-5 w-5 text-purple-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Engagement</p>
              <p className="text-2xl font-bold text-gray-900">{summaryStats.avgEngagement}%</p>
            </div>
            <div className="p-2 bg-orange-100 rounded-lg">
              <TrendingUp className="h-5 w-5 text-orange-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filter and Search */}
      <Card padding="none">
        <FilterSort
          searchValue={searchTerm}
          onSearchChange={setSearchTerm}
          sortOptions={sortOptions}
          selectedSort={sortBy}
          onSortChange={setSortBy}
          filterOptions={filterOptions}
          selectedFilter={statusFilter}
          onFilterChange={setStatusFilter}
          onReset={handleReset}
        />

        {/* Client Grid */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedClients.map((client) => (
              <Card key={client.id} hover className="h-full">
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        {client.avatar ? (
                          <img
                            src={client.avatar}
                            alt={client.name}
                            className="w-12 h-12 rounded-full object-cover"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center">
                            <Users className="h-6 w-6 text-gray-600" />
                          </div>
                        )}
                        <div className={`absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                          client.engagementScore > 70 ? 'bg-green-400' : 
                          client.engagementScore > 40 ? 'bg-yellow-400' : 'bg-red-400'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{client.name}</h3>
                        <p className="text-sm text-gray-600 flex items-center">
                          <Building className="h-3 w-3 mr-1" />
                          {client.company}
                        </p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Contact Info */}
                  <div className="text-sm text-gray-600 flex items-center">
                    <Mail className="h-3 w-3 mr-2" />
                    {client.email}
                  </div>

                  {/* Engagement Score */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Engagement</span>
                      <span className="text-sm text-gray-600">{client.engagementScore}%</span>
                    </div>
                    <ProgressBar 
                      value={client.engagementScore}
                      color={getEngagementColor(client.engagementScore)}
                      showLabel={false}
                    />
                  </div>

                  {/* Labels */}
                  <div className="flex flex-wrap gap-2">
                    {client.isHighPotential && (
                      <Badge variant="success" size="sm">
                        <Star className="h-3 w-3 mr-1" />
                        High Potential
                      </Badge>
                    )}
                    {client.isEngagedProactively && (
                      <Badge variant="info" size="sm">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        Engaged Proactively
                      </Badge>
                    )}
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center">
                      <MessageCircle className="h-4 w-4 mr-1" />
                      {client.conversationsCount} conversations
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {formatDate(client.lastActive)}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-2 pt-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      View Details
                    </Button>
                    <Button size="sm" className="flex-1">
                      Message
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {filteredAndSortedClients.length === 0 && (
            <div className="text-center py-12">
              <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No clients found</h3>
              <p className="text-gray-600">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};