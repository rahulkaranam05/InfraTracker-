import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="relative">
        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
      <div className="text-center">
        <h3 className="text-lg font-medium text-gray-900 mb-2">Loading Projects</h3>
        <p className="text-gray-600">Please wait while we fetch your data...</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;


