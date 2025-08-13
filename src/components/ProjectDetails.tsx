import React from 'react';
import { Project } from '../types/Project';
import { 
  X, 
  MapPin, 
  Calendar, 
  Building, 
  Clock, 
  FileText, 
  Download,
  ExternalLink,
  Share2,
  Printer
} from 'lucide-react';
import ProjectTimeline from './ProjectTimeline';

interface ProjectDetailsProps {
  project: Project;
  onClose: () => void;
}

const ProjectDetails: React.FC<ProjectDetailsProps> = ({ project, onClose }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800 border-green-200';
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
      month: 'long',
      day: 'numeric',
    });
  };

  const getFileIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'pdf':
        return '📄';
      case 'cad':
      case 'dwg':
        return '📐';
      case 'zip':
        return '🗜️';
      default:
        return '📋';
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: project.name,
        text: `Check out this project: ${project.name}`,
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900">{project.name}</h2>
            <div className="flex items-center text-gray-600 mt-1">
              <MapPin className="h-4 w-4 mr-1" />
              <span className="text-sm">{project.location}</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleShare}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Share project"
            >
              <Share2 className="h-5 w-5 text-gray-500" />
            </button>
            <button
              onClick={handlePrint}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Print project details"
            >
              <Printer className="h-5 w-5 text-gray-500" />
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Close"
            >
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Project Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center space-x-4 mb-2">
                <span className="text-sm text-gray-500">{project.projectType}</span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                    project.status
                  )}`}
                >
                  {project.status}
                </span>
              </div>
            </div>
          </div>

          {/* Project Description */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Project Description</h3>
            <p className="text-gray-600 leading-relaxed">{project.description}</p>
          </div>

          {/* Key Information Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <Building className="h-5 w-5 text-blue-600 mr-2" />
                <h4 className="font-medium text-gray-900">Contractor</h4>
              </div>
              <p className="text-gray-600">{project.contractor}</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <span className="h-5 w-5 text-green-600 mr-2 font-bold text-lg">₹</span>
                <h4 className="font-medium text-gray-900">Budget</h4>
              </div>
              <p className="text-gray-600 font-semibold">{formatCurrency(project.budget)}</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <Calendar className="h-5 w-5 text-purple-600 mr-2" />
                <h4 className="font-medium text-gray-900">Award Date</h4>
              </div>
              <p className="text-gray-600">{formatDate(project.awardDate)}</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <Clock className="h-5 w-5 text-orange-600 mr-2" />
                <h4 className="font-medium text-gray-900">Expected Completion</h4>
              </div>
              <p className="text-gray-600">{formatDate(project.expectedCompletion)}</p>
            </div>
          </div>

          {/* Timeline and Additional Info */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <ProjectTimeline project={project} />
            
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <Calendar className="h-5 w-5 text-blue-600 mr-2" />
                  <h4 className="font-medium text-gray-900">Start Date</h4>
                </div>
                <p className="text-gray-600">{formatDate(project.startDate)}</p>
              </div>

              {project.coordinates && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <MapPin className="h-5 w-5 text-red-600 mr-2" />
                    <h4 className="font-medium text-gray-900">Coordinates</h4>
                  </div>
                  <p className="text-gray-600">
                    {project.coordinates.lat.toFixed(4)}, {project.coordinates.lng.toFixed(4)}
                  </p>
                  <button className="mt-2 text-blue-600 hover:text-blue-700 text-sm flex items-center">
                    <ExternalLink className="h-3 w-3 mr-1" />
                    View on Map
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Project Documents */}
          {project.documents && project.documents.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Documents</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 hover:shadow-sm transition-all"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center">
                        <span className="text-2xl mr-3">{getFileIcon(doc.type)}</span>
                        <div>
                          <h4 className="font-medium text-gray-900">{doc.name}</h4>
                          <p className="text-sm text-gray-500">{doc.type} • {doc.size}</p>
                        </div>
                      </div>
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <Download className="h-4 w-4 text-gray-500" />
                      </button>
                    </div>
                    <p className="text-xs text-gray-500">
                      Uploaded on {formatDate(doc.uploadDate)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;