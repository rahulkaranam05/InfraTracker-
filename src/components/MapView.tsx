import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Icon } from 'leaflet';
import { Project } from '../types/Project';
import { MapPin, TrendingUp, Building, Clock } from 'lucide-react';

interface MapViewProps {
  projects: Project[];
  selectedProject: Project | null;
  onProjectSelect: (project: Project) => void;
}

// Custom marker icon
const createCustomIcon = (color: string) => {
  return new Icon({
    iconUrl: `data:image/svg+xml;base64,${btoa(`
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill="${color}" stroke="white" stroke-width="2"/>
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="${color}"/>
        <circle cx="12" cy="9" r="2.5" fill="white"/>
      </svg>
    `)}`,
    iconSize: [24, 24],
    iconAnchor: [12, 24],
    popupAnchor: [0, -24],
  });
};

// Component to handle map updates
const MapUpdater: React.FC<{ selectedProject: Project | null }> = ({ selectedProject }) => {
  const map = useMap();

  useEffect(() => {
    if (selectedProject && selectedProject.coordinates) {
      map.setView(
        [selectedProject.coordinates.lat, selectedProject.coordinates.lng],
        15
      );
    }
  }, [selectedProject, map]);

  return null;
};

const MapView: React.FC<MapViewProps> = ({ projects, selectedProject, onProjectSelect }) => {
  const [mapCenter, setMapCenter] = useState<[number, number]>([20.5937, 78.9629]); // India center

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return '#10b981'; // emerald-500
      case 'In Progress':
        return '#3b82f6'; // blue-500
      case 'Planning':
        return '#f59e0b'; // amber-500
      case 'On Hold':
        return '#ef4444'; // red-500
      default:
        return '#6b7280'; // gray-500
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

  return (
    <div className="h-full w-full rounded-lg overflow-hidden border border-gray-200" style={{ height: '600px' }}>
      <MapContainer
        center={mapCenter}
        zoom={5}
        className="h-full w-full"
        style={{ height: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <MapUpdater selectedProject={selectedProject} />

        {projects.map((project) => {
          if (!project.coordinates) return null;
          
          const icon = createCustomIcon(getStatusColor(project.status));
          
          return (
            <Marker
              key={project.id}
              position={[project.coordinates.lat, project.coordinates.lng]}
              icon={icon}
              eventHandlers={{
                click: () => onProjectSelect(project),
              }}
            >
              <Popup>
                <div className="p-2 min-w-[200px]">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: getStatusColor(project.status) }}></div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-gray-900 truncate">
                        {project.name}
                      </h3>
                      <p className="text-xs text-gray-500 mb-2">{project.location}</p>
                      
                      <div className="space-y-1">
                        <div className="flex items-center text-xs text-gray-600">
                          <Building className="h-3 w-3 mr-1" />
                          <span>{project.contractor}</span>
                        </div>
                        <div className="flex items-center text-xs text-gray-600">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          <span>{formatCurrency(project.budget)}</span>
                        </div>
                        <div className="flex items-center text-xs text-gray-600">
                          <Clock className="h-3 w-3 mr-1" />
                          <span>{project.status}</span>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => onProjectSelect(project)}
                        className="mt-2 w-full text-xs bg-emerald-600 text-white px-2 py-1 rounded hover:bg-emerald-700 transition-colors"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default MapView;

