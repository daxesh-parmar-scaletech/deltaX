import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Table } from '../../components/ui/Table';
import { Badge } from '../../components/ui/Badge';
import { FilterSort } from '../../components/ui/FilterSort';
import { sampleAgents } from '../../utils/sampleData';
import { Plus, Edit, Play, MoreHorizontal, Calendar, Activity } from 'lucide-react';
import { AIAgent } from '../../types';

export const AIAgents: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortBy, setSortBy] = useState('');

  const filteredAndSortedAgents = useMemo(() => {
    let filtered = sampleAgents.filter((agent) => {
      const matchesSearch =
        agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        agent.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = !statusFilter || agent.status === statusFilter;
      return matchesSearch && matchesStatus;
    });

    if (sortBy) {
      filtered = [...filtered].sort((a, b) => {
        switch (sortBy) {
          case 'name':
            return a.name.localeCompare(b.name);
          case 'created':
            return new Date(b.createdOn).getTime() - new Date(a.createdOn).getTime();
          case 'active':
            return new Date(b.lastActive).getTime() - new Date(a.lastActive).getTime();
          case 'engagements':
            return b.engagementsCount - a.engagementsCount;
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

  const getStatusBadge = (status: AIAgent['status']) => {
    const variants = {
      active: 'success',
      inactive: 'warning',
      draft: 'default',
    } as const;

    return (
      <Badge variant={variants[status]}>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const columns = [
    {
      key: 'name',
      header: 'Agent Name',
      sortable: true,
      render: (value: string, row: AIAgent) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-sm text-gray-500 truncate max-w-xs">{row.description}</div>
        </div>
      ),
    },
    {
      key: 'createdOn',
      header: 'Created On',
      sortable: true,
      render: (value: string) => (
        <div className="flex items-center text-sm text-gray-600">
          <Calendar className="h-4 w-4 mr-1" />
          {formatDate(value)}
        </div>
      ),
    },
    {
      key: 'lastActive',
      header: 'Last Active',
      sortable: true,
      render: (value: string) => (
        <div className="flex items-center text-sm text-gray-600">
          <Activity className="h-4 w-4 mr-1" />
          {formatDate(value)}
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (value: AIAgent['status']) => getStatusBadge(value),
    },
    {
      key: 'engagementsCount',
      header: 'Engagements',
      sortable: true,
      render: (value: number) => <span className="text-sm font-medium text-gray-900">{value}</span>,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: () => (
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm">
            <Edit className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <Play className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  const sortOptions = [
    { label: 'Name', value: 'name' },
    { label: 'Created Date', value: 'created' },
    { label: 'Last Active', value: 'active' },
    { label: 'Engagements', value: 'engagements' },
  ];

  const filterOptions = [
    { label: 'Active', value: 'active' },
    { label: 'Inactive', value: 'inactive' },
    { label: 'Draft', value: 'draft' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">AI Agents</h1>
          <p className="text-gray-600 mt-1">Manage and configure your AI coaching agents</p>
        </div>
        <Button icon={<Plus className="h-4 w-4" />} onClick={() => navigate('/agents/new')}>
          Create New Agent
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Agents</p>
              <p className="text-2xl font-bold text-gray-900">{sampleAgents.length}</p>
            </div>
            <div className="p-2 bg-blue-100 rounded-lg">
              <Plus className="h-5 w-5 text-blue-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Agents</p>
              <p className="text-2xl font-bold text-gray-900">
                {sampleAgents.filter((a) => a.status === 'active').length}
              </p>
            </div>
            <div className="p-2 bg-green-100 rounded-lg">
              <Activity className="h-5 w-5 text-green-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Engagements</p>
              <p className="text-2xl font-bold text-gray-900">
                {sampleAgents.reduce((sum, agent) => sum + agent.engagementsCount, 0)}
              </p>
            </div>
            <div className="p-2 bg-purple-100 rounded-lg">
              <Activity className="h-5 w-5 text-purple-600" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Questions</p>
              <p className="text-2xl font-bold text-gray-900">
                {Math.round(
                  sampleAgents.reduce((sum, agent) => sum + agent.questionsCount, 0) /
                    sampleAgents.length
                )}
              </p>
            </div>
            <div className="p-2 bg-orange-100 rounded-lg">
              <Plus className="h-5 w-5 text-orange-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Agents Table */}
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
        <Table columns={columns} data={filteredAndSortedAgents} />
      </Card>
    </div>
  );
};
