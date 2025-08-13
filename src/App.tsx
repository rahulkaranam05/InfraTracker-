

import { useState, useMemo, useEffect } from 'react';
import { Project } from './types/Project';
import Header from './components/Header';
import Hero from './components/Hero';
import ModernLayout from './components/ModernLayout';
import ProjectDetails from './components/ProjectDetails';
import StatsOverview from './components/StatsOverview';
import LoadingSpinner from './components/LoadingSpinner';
import ExportButton from './components/ExportButton';
import { mockProjects } from "./data/mockProjects";

function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [projectTypeFilter, setProjectTypeFilter] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'name' | 'budget' | 'awardDate' | 'status'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError(null);
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        setProjects(mockProjects);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch projects');
        console.error('Error fetching projects:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const filteredAndSortedProjects = useMemo(() => {
    let filtered = projects.filter((project) => {
      const matchesSearch =
        project.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.contractor?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesLocation =
        locationFilter === '' ||
        project.location?.toLowerCase().includes(locationFilter.toLowerCase());

      const matchesStatus =
        statusFilter === '' || project.status === statusFilter;

      const matchesType =
        projectTypeFilter === '' || project.projectType === projectTypeFilter;

      return matchesSearch && matchesLocation && matchesStatus && matchesType;
    });

    // Sort projects
    filtered.sort((a, b) => {
      let aValue: any = a[sortBy];
      let bValue: any = b[sortBy];

      if (sortBy === 'budget') {
        aValue = Number(aValue);
        bValue = Number(bValue);
      } else if (sortBy === 'awardDate') {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      } else {
        aValue = String(aValue).toLowerCase();
        bValue = String(bValue).toLowerCase();
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [projects, searchTerm, locationFilter, statusFilter, projectTypeFilter, sortBy, sortOrder]);

  const clearFilters = () => {
    setSearchTerm('');
    setLocationFilter('');
    setStatusFilter('');
    setProjectTypeFilter('');
    setSortBy('name');
    setSortOrder('asc');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <div className="text-red-500 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Something went wrong</h3>
            <p className="text-gray-600 mb-6">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="btn-primary"
            >
              Try Again
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Hero projects={projects} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">
            Project Dashboard
          </h2>
          <p className="text-gray-600">
            Monitor infrastructure projects across India with real-time transparency and accountability.
          </p>
        </div>

        <StatsOverview projects={projects} />

        {/* Modern Layout with Map Integration */}
        <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <ModernLayout
            projects={projects}
            filteredProjects={filteredAndSortedProjects}
            onProjectSelect={setSelectedProject}
            selectedProject={selectedProject}
          />
        </div>

        {selectedProject && (
          <ProjectDetails
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </main>
    </div>
  );
}

export default App;
