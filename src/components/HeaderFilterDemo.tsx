'use client';

import React, { useState } from 'react';
import HeaderFilter from './HeaderFilter';

interface FileItem {
  id: string;
  filename: string;
  originalName: string;
  size: number;
  mimeType: string;
  url: string;
  uploadedAt: string;
}

const HeaderFilterDemo: React.FC = () => {
  const [showFilter, setShowFilter] = useState(false);
  const [files, setFiles] = useState<FileItem[]>([]);
  const [loading, setLoading] = useState(false);

  const handleFilesChange = (newFiles: FileItem[]) => {
    setFiles(newFiles);
  };

  const handleLoadingChange = (isLoading: boolean) => {
    setLoading(isLoading);
  };

  const toggleFilter = () => {
    setShowFilter(!showFilter);
  };

  const closeFilter = () => {
    setShowFilter(false);
  };

  return (
    <div className="bg-white shadow-md border-b border-gray-200 p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        {/* <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">L</span>
          </div>
          <span className="text-xl font-bold text-gray-900">MyApp</span>
        </div> */}

        {/* Filter Button - This is how you call the filter component in header */}
        <div className="flex items-center space-x-4">
          <span className="text-gray-700 text-sm">Welcome, User!</span>
          
          {/* THIS IS THE FILTER COMPONENT CALL IN HEADER */}
          <button
            onClick={toggleFilter}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center space-x-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z" />
            </svg>
            <span>Filter Files</span>
            {loading && (
              <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white"></div>
            )}
          </button>

          <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200">
            Logout
          </button>
        </div>
      </div>

      {/* Filter Modal - This is how the filter component is rendered */}
      <HeaderFilter
        onFilesChange={handleFilesChange}
        onLoadingChange={handleLoadingChange}
        isOpen={showFilter}
        onClose={closeFilter}
      />

      {/* Show filtered files count */}
      {files.length > 0 && (
        <div className="max-w-7xl mx-auto mt-2">
          <p className="text-sm text-green-600">
            Found {files.length} file(s) matching your filter criteria
          </p>
        </div>
      )}
    </div>
  );
};

export default HeaderFilterDemo;
