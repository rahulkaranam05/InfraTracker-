import React, { useState } from 'react';
import { Project } from '../types/Project';
import { Download, FileText, FileSpreadsheet, FileJson } from 'lucide-react';

interface ExportButtonProps {
  projects: Project[];
  filteredProjects: Project[];
}

const ExportButton: React.FC<ExportButtonProps> = ({ projects, filteredProjects }) => {
  const [isOpen, setIsOpen] = useState(false);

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

  const exportToCSV = () => {
    const headers = [
      'Name',
      'Location',
      'Contractor',
      'Budget',
      'Award Date',
      'Start Date',
      'Expected Completion',
      'Status',
      'Description',
      'Project Type'
    ];

    const csvContent = [
      headers.join(','),
      ...filteredProjects.map(project => [
        `"${project.name}"`,
        `"${project.location}"`,
        `"${project.contractor}"`,
        project.budget,
        project.awardDate,
        project.startDate,
        project.expectedCompletion,
        project.status,
        `"${project.description}"`,
        `"${project.projectType}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `projects_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportToJSON = () => {
    const jsonContent = JSON.stringify(filteredProjects, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `projects_export_${new Date().toISOString().split('T')[0]}.json`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportToPDF = () => {
    // Simple PDF export using browser print functionality
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Projects Export</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; }
              table { width: 100%; border-collapse: collapse; margin-top: 20px; }
              th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
              th { background-color: #f2f2f2; }
              h1 { color: #333; }
              .summary { margin-bottom: 20px; }
            </style>
          </head>
          <body>
            <h1>Projects Report</h1>
            <div class="summary">
              <p><strong>Total Projects:</strong> ${filteredProjects.length}</p>
              <p><strong>Export Date:</strong> ${new Date().toLocaleDateString()}</p>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Budget</th>
                  <th>Contractor</th>
                  <th>Expected Completion</th>
                </tr>
              </thead>
              <tbody>
                ${filteredProjects.map(project => `
                  <tr>
                    <td>${project.name}</td>
                    <td>${project.location}</td>
                    <td>${project.status}</td>
                    <td>${formatCurrency(project.budget)}</td>
                    <td>${project.contractor}</td>
                    <td>${formatDate(project.expectedCompletion)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        <Download className="h-4 w-4 mr-2" />
        Export
      </button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-20">
            <div className="py-1" role="menu">
              <button
                onClick={() => {
                  exportToCSV();
                  setIsOpen(false);
                }}
                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                role="menuitem"
              >
                <FileSpreadsheet className="h-4 w-4 mr-3" />
                Export as CSV
              </button>
              <button
                onClick={() => {
                  exportToJSON();
                  setIsOpen(false);
                }}
                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                role="menuitem"
              >
                <FileJson className="h-4 w-4 mr-3" />
                Export as JSON
              </button>
              <button
                onClick={() => {
                  exportToPDF();
                  setIsOpen(false);
                }}
                className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                role="menuitem"
              >
                <FileText className="h-4 w-4 mr-3" />
                Export as PDF
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ExportButton;
