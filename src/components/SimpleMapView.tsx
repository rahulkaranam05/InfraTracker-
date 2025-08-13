import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import { Project } from '../types/Project';
import MapFallback from './MapFallback';

interface SimpleMapViewProps {
  projects: Project[];
  selectedProject: Project | null;
  onProjectSelect: (project: Project) => void;
  showPopups?: boolean;
}

// Simple marker icon
const simpleIcon = new Icon({
  iconUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iMTAiIGZpbGw9IiMxMGI5ODEiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIvPgo8cGF0aCBkPSJNMTIgMkM4LjEzIDIgNSw1LjEzIDUsOWMwLDUuMjUgNywxMyA3LDEzczctNy43NSA3LTEzYzAtMy44Ny0zLjEzLTctNy03eiIgZmlsbD0iIzEwYjk4MSIvPgo8Y2lyY2xlIGN4PSIxMiIgY3k9IjkiIHI9IjIuNSIgZmlsbD0id2hpdGUiLz4KPC9zdmc+',
  iconSize: [24, 24],
  iconAnchor: [12, 24],
  popupAnchor: [0, -24],
});

const SimpleMapView: React.FC<SimpleMapViewProps> = ({ projects, selectedProject, onProjectSelect, showPopups = true }) => {
  const [mapError, setMapError] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);

  console.log('SimpleMapView rendering with projects:', projects.length);

  useEffect(() => {
    // Set a timeout to detect if map fails to load
    const timeout = setTimeout(() => {
      if (!mapLoaded) {
        console.log('Map failed to load within timeout');
        setMapError(true);
      }
    }, 5000);

    return () => clearTimeout(timeout);
  }, [mapLoaded]);

  const handleMapLoad = () => {
    console.log('Map loaded successfully');
    setMapLoaded(true);
    setMapError(false);
  };

  const handleRetry = () => {
    setMapError(false);
    setMapLoaded(false);
  };

  if (mapError) {
    return <MapFallback onRetry={handleRetry} />;
  }
  
  return (
    <div style={{ height: '500px', width: '100%' }}>
      <MapContainer
        center={[20.5937, 78.9629]} // India center
        zoom={5}
        style={{ height: '100%', width: '100%' }}
        whenCreated={handleMapLoad}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {projects.map((project) => {
          if (!project.coordinates) {
            console.log('Project without coordinates:', project.name);
            return null;
          }
          
          console.log('Adding marker for project:', project.name, 'at:', project.coordinates);
          
          return (
            <Marker
              key={project.id}
              position={[project.coordinates.lat, project.coordinates.lng]}
              icon={simpleIcon}
              eventHandlers={{
                click: () => {
                  console.log('Marker clicked:', project.name);
                  onProjectSelect(project);
                },
              }}
                         >
               {showPopups && (
                 <Popup>
                   <div style={{ padding: '8px', minWidth: '200px' }}>
                     <h3 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '4px' }}>
                       {project.name}
                     </h3>
                     <p style={{ fontSize: '12px', color: '#6b7280', marginBottom: '8px' }}>
                       {project.location}
                     </p>
                     <p style={{ fontSize: '12px', color: '#6b7280' }}>
                       Status: {project.status}
                     </p>
                     <button
                       onClick={() => onProjectSelect(project)}
                       style={{
                         marginTop: '8px',
                         width: '100%',
                         fontSize: '12px',
                         backgroundColor: '#10b981',
                         color: 'white',
                         padding: '4px 8px',
                         border: 'none',
                         borderRadius: '4px',
                         cursor: 'pointer'
                       }}
                     >
                       View Details
                     </button>
                   </div>
                 </Popup>
               )}
             </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default SimpleMapView;
