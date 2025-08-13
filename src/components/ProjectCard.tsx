import React from 'react';
import { Project } from '../types/Project';
import { MapPin, Calendar, Building, Clock, TrendingUp } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onClick: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Planning':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'On Hold':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getProgressPercentage = (project: Project) => {
    const startDate = new Date(project.startDate);
    const expectedCompletion = new Date(project.expectedCompletion);
    const today = new Date();
    
    if (project.status === 'Completed') return 100;
    if (project.status === 'Planning') return 0;
    if (project.status === 'On Hold') return 50; // Default for on hold projects
    
    const totalDuration = expectedCompletion.getTime() - startDate.getTime();
    const elapsed = today.getTime() - startDate.getTime();
    
    if (totalDuration <= 0) return 0;
    
    const percentage = Math.min(Math.max((elapsed / totalDuration) * 100, 0), 95);
    return Math.round(percentage);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getDaysRemaining = (expectedCompletion: string) => {
    const today = new Date();
    const completionDate = new Date(expectedCompletion);
    const diffTime = completionDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Overdue';
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    return `${diffDays} days left`;
  };

  const progressPercentage = getProgressPercentage(project);
  const daysRemaining = getDaysRemaining(project.expectedCompletion);

  return (
    <div
      onClick={() => onClick(project)}
      className="modern-card cursor-pointer group relative overflow-hidden animate-fade-in"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(project);
        }
      }}
    >
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gray-200">
        <div 
          className={`h-full transition-all duration-300 ${
            progressPercentage >= 100 ? 'bg-emerald-500' : 
            progressPercentage >= 75 ? 'bg-blue-500' : 
            progressPercentage >= 50 ? 'bg-yellow-500' : 'bg-gray-400'
          }`}
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors line-clamp-1">
              {project.name}
            </h3>
            <div className="flex items-center text-gray-600 mt-1">
              <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
              <span className="text-sm truncate">{project.location}</span>
            </div>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium border flex-shrink-0 ${getStatusColor(
              project.status
            )}`}
          >
            {project.status}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>

        {/* Progress Indicator */}
        {project.status === 'In Progress' && (
          <div className="mb-4">
            <div className="flex items-center justify-between text-sm mb-1">
              <span className="text-gray-600">Progress</span>
              <span className="font-medium text-gray-900">{progressPercentage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">{daysRemaining}</p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center text-gray-600">
            <Building className="h-4 w-4 mr-2 flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-xs text-gray-500">Contractor</p>
              <p className="text-sm font-medium truncate">{project.contractor}</p>
            </div>
          </div>
          <div className="flex items-center text-gray-600">
            <span className="h-4 w-4 mr-2 flex-shrink-0 text-center font-bold text-emerald-600">₹</span>
            <div className="min-w-0">
              <p className="text-xs text-gray-500">Budget</p>
              <p className="text-sm font-medium">{formatCurrency(project.budget)}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center text-gray-600">
            <Calendar className="h-4 w-4 mr-2 flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-xs text-gray-500">Award Date</p>
              <p className="text-sm font-medium">{formatDate(project.awardDate)}</p>
            </div>
          </div>
          <div className="flex items-center text-gray-600">
            <Clock className="h-4 w-4 mr-2 flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-xs text-gray-500">Expected Completion</p>
              <p className="text-sm font-medium">{formatDate(project.expectedCompletion)}</p>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500 truncate">{project.projectType}</span>
            <span className="text-sm text-emerald-600 group-hover:text-emerald-700 font-medium flex items-center">
              View Details 
              <TrendingUp className="h-3 w-3 ml-1 group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;