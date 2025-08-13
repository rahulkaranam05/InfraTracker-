import React from 'react';
import { TrendingUp, MapPin, BarChart3 } from 'lucide-react';
import SimpleMapView from './SimpleMapView';
import { Project } from '../types/Project';

interface HeroProps {
  projects?: Project[];
}

const Hero: React.FC<HeroProps> = ({ projects = [] }) => {
  return (
    <section className="hero-gradient py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-6">
            Browse everything.
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Track infrastructure projects across India with transparency and accountability. 
            Monitor progress, detect anomalies, and ensure public funds are used effectively.
          </p>
        </div>

        {/* Data Visualization Screen */}
        <div className="relative max-w-4xl mx-auto">
          <div className="data-screen p-8 md:p-12">
            {/* Screen Header */}
            <div className="flex items-center justify-between mb-8">
                             <div className="text-gray-300 text-sm">
                 Reports &gt; Overview
               </div>
              <div className="flex items-center space-x-2 bg-gray-700 rounded-lg px-3 py-1">
                <span className="text-gray-300 text-sm">All States (28)</span>
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Main Data Display */}
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="text-6xl font-bold text-white mb-2">78%</div>
                <div className="text-gray-300 text-lg mb-6">Transparency Score</div>
                <div className="text-gray-400 text-sm">
                  Average transparency rating across all infrastructure projects in India
                </div>
              </div>

              {/* Chart Visualization */}
              <div className="relative">
                <div className="bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-lg p-6 h-48 flex items-end justify-between">
                  {/* Chart Bars */}
                  <div className="flex items-end space-x-2 h-32">
                    <div className="bg-white bg-opacity-20 rounded-t w-8 h-16"></div>
                    <div className="bg-white bg-opacity-20 rounded-t w-8 h-20"></div>
                    <div className="bg-white bg-opacity-20 rounded-t w-8 h-24"></div>
                    <div className="bg-white bg-opacity-20 rounded-t w-8 h-28"></div>
                    <div className="bg-white bg-opacity-20 rounded-t w-8 h-32"></div>
                    <div className="bg-white bg-opacity-20 rounded-t w-8 h-28"></div>
                    <div className="bg-white bg-opacity-20 rounded-t w-8 h-24"></div>
                  </div>
                </div>
                
                {/* Timeline */}
                <div className="flex justify-between mt-4 text-gray-300 text-sm">
                  <span>2021</span>
                  <span>2022</span>
                  <span>2023</span>
                  <span>2024</span>
                </div>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-gray-700">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">₹2.4T</div>
                <div className="text-gray-400 text-sm">Total Budget</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">1,247</div>
                <div className="text-gray-400 text-sm">Active Projects</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">28</div>
                <div className="text-gray-400 text-sm">States Covered</div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Map Section */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">
              Project Locations Across India
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore infrastructure projects on our interactive map. Click on markers to view project details.
            </p>
          </div>
          
          <div className="max-w-6xl mx-auto">
            <div className="hero-map-container bg-white border border-gray-200">
              <SimpleMapView
                projects={projects}
                selectedProject={null}
                onProjectSelect={() => {}}
                showPopups={false}
              />
            </div>
          </div>
        </div>

        {/* Trusted By Section */}
        <div className="mt-16 text-center">
          <p className="trusted-by mb-6">Trusted by:</p>
          <div className="logo-grid max-w-2xl mx-auto">
            <div className="logo-placeholder">Ministry of Road Transport</div>
            <div className="logo-placeholder">NHAI</div>
            <div className="logo-placeholder">Ministry of Railways</div>
            <div className="logo-placeholder">Ministry of Power</div>
            <div className="logo-placeholder">Ministry of Water Resources</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
