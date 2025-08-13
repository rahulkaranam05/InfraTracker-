import React from 'react';
import { Project } from '../types/Project';
import { TrendingUp, Clock, CheckCircle, PauseCircle, AlertTriangle } from 'lucide-react';

interface StatsOverviewProps {
  projects: Project[];
}

const StatsOverview: React.FC<StatsOverviewProps> = ({ projects }) => {
  const totalProjects = projects.length;
  const totalBudget = projects.reduce((sum, project) => sum + project.budget, 0);
  const completedProjects = projects.filter(p => p.status === 'Completed').length;
  const inProgressProjects = projects.filter(p => p.status === 'In Progress').length;
  const planningProjects = projects.filter(p => p.status === 'Planning').length;
  const onHoldProjects = projects.filter(p => p.status === 'On Hold').length;

  // Calculate overdue projects
  const overdueProjects = projects.filter(p => {
    if (p.status === 'In Progress') {
      const today = new Date();
      const completionDate = new Date(p.expectedCompletion);
      return today > completionDate;
    }
    return false;
  }).length;

  // Calculate completion rate
  const completionRate = totalProjects > 0 ? Math.round((completedProjects / totalProjects) * 100) : 0;

  // Calculate average budget
  const averageBudget = totalProjects > 0 ? totalBudget / totalProjects : 0;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(amount);
  };

  const stats = [
    {
      icon: TrendingUp,
      label: 'Total Projects',
      value: totalProjects.toString(),
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      trend: null,
    },
    {
      icon: 'rupee',
      label: 'Total Budget',
      value: formatCurrency(totalBudget),
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      trend: null,
    },
    {
      icon: CheckCircle,
      label: 'Completed',
      value: completedProjects.toString(),
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      trend: `${completionRate}%`,
    },
    {
      icon: Clock,
      label: 'In Progress',
      value: inProgressProjects.toString(),
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      trend: null,
    },
    {
      icon: PauseCircle,
      label: 'On Hold',
      value: onHoldProjects.toString(),
      color: 'text-red-600',
      bgColor: 'bg-red-100',
      trend: null,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-sm transition-all">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                {stat.trend && (
                  <p className="text-xs text-gray-500 mt-1">Completion rate</p>
                )}
              </div>
                          <div className={`p-2 rounded-lg ${stat.bgColor}`}>
              {stat.icon === 'rupee' ? (
                <span className={`h-6 w-6 ${stat.color} font-bold text-xl flex items-center justify-center`}>₹</span>
              ) : (
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              )}
            </div>
            </div>
          </div>
        ))}
      </div>

      {/* Additional Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Completion Progress */}
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-gray-900">Completion Progress</h3>
            <span className="text-sm text-gray-500">{completionRate}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-green-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${completionRate}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">
            {completedProjects} of {totalProjects} projects completed
          </p>
        </div>

        {/* Budget Insights */}
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-gray-900">Budget Insights</h3>
            <DollarSign className="h-4 w-4 text-green-600" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Total Budget:</span>
              <span className="font-medium">{formatCurrency(totalBudget)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Average per Project:</span>
              <span className="font-medium">{formatCurrency(averageBudget)}</span>
            </div>
          </div>
        </div>

        {/* Project Status Distribution */}
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-gray-900">Status Distribution</h3>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Planning:</span>
              <span className="font-medium">{planningProjects}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Overdue:</span>
              <span className="font-medium text-red-600">{overdueProjects}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsOverview;