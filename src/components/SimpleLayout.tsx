import React, { useState } from 'react';
import { Project } from '../types/Project';
import { MapPin, Grid, Map, Filter, ChevronDown, Star, Users, Wifi, Car, Utensils, Building } from 'lucide-react';

interface SimpleLayoutProps {
  projects: Project[];
  filteredProjects: Project[];
  onProjectSelect: (project: Project) => void;
  selectedProject: Project | null;
}

const SimpleLayout: React.FC<SimpleLayoutProps> = ({
  projects,
  filteredProjects,
  onProjectSelect,
  selectedProject,
}) => {
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-emerald-100 text-emerald-800';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800';
      case 'Planning':
        return 'bg-yellow-100 text-yellow-800';
      case 'On Hold':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Filter Bar */}
      <div className="filter-bar">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {/* View Toggle */}
            <div className="view-toggle">
              <button
                onClick={() => setViewMode('list')}
                className={`view-toggle-button ${viewMode === 'list' ? 'active' : 'inactive'}`}
              >
                <Grid className="h-4 w-4 mr-2" />
                List
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`view-toggle-button ${viewMode === 'map' ? 'active' : 'inactive'}`}
              >
                <Map className="h-4 w-4 mr-2" />
                Map
              </button>
            </div>

            {/* Filter Dropdowns */}
            <div className="flex items-center space-x-2">
              <button className="filter-button inactive">
                <MapPin className="h-4 w-4 mr-2" />
                Location
                <ChevronDown className="h-4 w-4 ml-1" />
              </button>
              <button className="filter-button inactive">
                Budget
                <ChevronDown className="h-4 w-4 ml-1" />
              </button>
              <button className="filter-button inactive">
                Status
                <ChevronDown className="h-4 w-4 ml-1" />
              </button>
              <button className="filter-button inactive">
                Type
                <ChevronDown className="h-4 w-4 ml-1" />
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button className="filter-button inactive">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </button>
            <button className="filter-button inactive">
              Sort By: Popularity
              <ChevronDown className="h-4 w-4 ml-1" />
            </button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">
          {filteredProjects.length} Infrastructure Projects in India
        </h2>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex">
        {viewMode === 'list' ? (
          /* List View */
          <div className="flex-1 p-6 bg-gray-50">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <div key={project.id} className="property-listing">
                  {/* Project Image Placeholder */}
                  <div className="property-image bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center">
                    <div className="text-center">
                      <Building className="h-12 w-12 text-emerald-600 mx-auto mb-2" />
                      <p className="text-sm text-emerald-700 font-medium">Infrastructure Project</p>
                    </div>
                  </div>

                  {/* Project Badge */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="property-badge preferred">
                      <Star className="h-3 w-3 mr-1" />
                      High Priority
                    </span>
                    <span className={`property-badge ${getStatusColor(project.status)}`}>
                      {project.status}
                    </span>
                  </div>

                  {/* Project Details */}
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{project.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{project.location}</p>
                    <p className="text-sm text-gray-500 line-clamp-2">{project.description}</p>
                  </div>

                  {/* Amenities */}
                  <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Wifi className="h-4 w-4 mr-1" />
                      <span>Monitoring</span>
                    </div>
                    <div className="flex items-center">
                      <Car className="h-4 w-4 mr-1" />
                      <span>Transport</span>
                    </div>
                    <div className="flex items-center">
                      <Utensils className="h-4 w-4 mr-1" />
                      <span>Utilities</span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="property-price original">{formatCurrency(project.budget * 1.1)}</span>
                        <span className="property-price ml-2">{formatCurrency(project.budget)}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <Users className="h-4 w-4 mr-1" />
                        <span>Active</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-2">
                    <button
                      onClick={() => onProjectSelect(project)}
                      className="flex-1 bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors"
                    >
                      View Details
                    </button>
                    <button className="flex-1 border border-emerald-600 text-emerald-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-emerald-50 transition-colors">
                      Track Progress
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Map View Placeholder */
          <div className="flex-1 flex items-center justify-center bg-gray-100">
            <div className="text-center">
              <Map className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Map View</h3>
              <p className="text-gray-600 mb-4">Map integration will be available after installing dependencies</p>
              <button
                onClick={() => setViewMode('list')}
                className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors"
              >
                Switch to List View
              </button>
            </div>
          </div>
        )}
      </div>

      {/* WhatsApp Floating Button */}
      <div className="whatsapp-float">
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
        </svg>
      </div>
    </div>
  );
};

export default SimpleLayout;


