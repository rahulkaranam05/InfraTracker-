import React from 'react';
import { Project } from '../types/Project';
import { Calendar, MapPin, Clock, CheckCircle } from 'lucide-react';

interface ProjectTimelineProps {
  project: Project;
}

const ProjectTimeline: React.FC<ProjectTimelineProps> = ({ project }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getTimelineStatus = (date: string, status: string) => {
    const today = new Date();
    const milestoneDate = new Date(date);
    
    if (status === 'Completed') return 'completed';
    if (today >= milestoneDate) return 'overdue';
    return 'upcoming';
  };

  const timelineItems = [
    {
      title: 'Project Awarded',
      date: project.awardDate,
      icon: CheckCircle,
      description: 'Project contract awarded to contractor',
      status: 'completed',
    },
    {
      title: 'Project Started',
      date: project.startDate,
      icon: Calendar,
      description: 'Construction work began on site',
      status: getTimelineStatus(project.startDate, project.status),
    },
    {
      title: 'Expected Completion',
      date: project.expectedCompletion,
      icon: Clock,
      description: 'Target completion date',
      status: getTimelineStatus(project.expectedCompletion, project.status),
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-100 border-green-200';
      case 'overdue':
        return 'text-red-600 bg-red-100 border-red-200';
      case 'upcoming':
        return 'text-blue-600 bg-blue-100 border-blue-200';
      default:
        return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return '✓';
      case 'overdue':
        return '⚠';
      case 'upcoming':
        return '○';
      default:
        return '○';
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Project Timeline</h3>
      
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200"></div>
        
        <div className="space-y-6">
          {timelineItems.map((item, index) => (
            <div key={index} className="relative flex items-start">
              {/* Timeline Dot */}
              <div className={`absolute left-4 w-4 h-4 rounded-full border-2 flex items-center justify-center text-xs font-bold ${getStatusColor(item.status)}`}>
                {getStatusIcon(item.status)}
              </div>
              
              {/* Content */}
              <div className="ml-12 flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-gray-900">{item.title}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(item.status)}`}>
                    {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                  </span>
                </div>
                
                <p className="text-sm text-gray-600 mb-1">{item.description}</p>
                <p className="text-xs text-gray-500">{formatDate(item.date)}</p>
                
                {/* Progress indicator for current phase */}
                {item.status === 'overdue' && (
                  <div className="mt-2">
                    <div className="flex items-center text-xs text-red-600">
                      <Clock className="h-3 w-3 mr-1" />
                      Overdue
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Duration */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-sm font-medium text-gray-900">Project Duration</h4>
            <p className="text-sm text-gray-600">
              {formatDate(project.startDate)} - {formatDate(project.expectedCompletion)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-gray-900">
              {Math.ceil((new Date(project.expectedCompletion).getTime() - new Date(project.startDate).getTime()) / (1000 * 60 * 60 * 24))} days
            </p>
            <p className="text-xs text-gray-500">Total duration</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectTimeline;


