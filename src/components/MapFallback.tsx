import React from 'react';
import { Map, AlertCircle } from 'lucide-react';

interface MapFallbackProps {
  onRetry: () => void;
}

const MapFallback: React.FC<MapFallbackProps> = ({ onRetry }) => {
  return (
    <div className="flex-1 flex items-center justify-center bg-gray-100 p-8">
      <div className="text-center max-w-md">
        <div className="mb-4">
          <Map className="h-16 w-16 text-gray-400 mx-auto" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Map Loading Issue</h3>
        <p className="text-gray-600 mb-6">
          The map is having trouble loading. This could be due to:
        </p>
        <ul className="text-sm text-gray-600 mb-6 text-left space-y-2">
          <li className="flex items-center">
            <AlertCircle className="h-4 w-4 mr-2 text-yellow-500" />
            Internet connection issues
          </li>
          <li className="flex items-center">
            <AlertCircle className="h-4 w-4 mr-2 text-yellow-500" />
            Map service temporarily unavailable
          </li>
          <li className="flex items-center">
            <AlertCircle className="h-4 w-4 mr-2 text-yellow-500" />
            Browser compatibility issues
          </li>
        </ul>
        <div className="space-y-3">
          <button
            onClick={onRetry}
            className="w-full bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors"
          >
            Try Again
          </button>
          <p className="text-xs text-gray-500">
            You can still view projects in the list view
          </p>
        </div>
      </div>
    </div>
  );
};

export default MapFallback;

