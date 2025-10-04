'use client';

import React, { useState, useEffect } from 'react';

interface FileItem {
  id: string;
  filename: string;
  originalName: string;
  size: number;
  mimeType: string;
  url: string;
  uploadedAt: string;
}

interface HeaderFilterProps {
  onFilesChange: (files: FileItem[]) => void;
  onLoadingChange: (loading: boolean) => void;
  isOpen: boolean;
  onClose: () => void;
}

const HeaderFilter: React.FC<HeaderFilterProps> = ({ 
  onFilesChange, 
  onLoadingChange, 
  isOpen,
  onClose 
}) => { 
  const [filters, setFilters] = useState({
    search: '',
    type: '',
    minSize: '',
    maxSize: '',
    fromDate: '',
    toDate: ''
  });
  
  const [fileTypes, setFileTypes] = useState<string[]>([]);

  // Fetch file types on component mount
  useEffect(() => {
    if (isOpen) {
      fetchFileTypes();
    }
  }, [isOpen]);

  // Apply filters when filter values change
  useEffect(() => {
    if (isOpen) {
      applyFilters();
    }
  }, [filters, isOpen]);

  const fetchFileTypes = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:8080/api/files', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          const types = [...new Set(data.data.map((file: FileItem) => 
            file.mimeType.split('/')[0]
          ))] as string[];
          setFileTypes(types);
        }
      }
    } catch (error) {
      console.error('Error fetching file types:', error);
    }
  };

  const applyFilters = async () => {
    onLoadingChange(true);
    
    try {
      const token = localStorage.getItem('token');
      const queryParams = new URLSearchParams();
      
      if (filters.search) queryParams.append('q', filters.search);
      if (filters.type) queryParams.append('type', filters.type);
      if (filters.minSize) queryParams.append('minSize', filters.minSize);
      if (filters.maxSize) queryParams.append('maxSize', filters.maxSize);
      if (filters.fromDate) queryParams.append('from', filters.fromDate);
      if (filters.toDate) queryParams.append('to', filters.toDate);

      const url = `http://localhost:8080/api/files${queryParams.toString() ? '?' + queryParams.toString() : ''}`;
      
      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          onFilesChange(data.data);
          // Emit event for main page to show results
          window.dispatchEvent(new CustomEvent('headerFilterResults', {
            detail: { files: data.data }
          }));
        } else {
          onFilesChange([]);
          window.dispatchEvent(new CustomEvent('headerFilterResults', {
            detail: { files: [] }
          }));
        }
      } else {
        onFilesChange([]);
        window.dispatchEvent(new CustomEvent('headerFilterResults', {
          detail: { files: [] }
        }));
      }
    } catch (error) {
      console.error('Error applying filters:', error);
      onFilesChange([]);
    } finally {
      onLoadingChange(false);
    }
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      type: '',
      minSize: '',
      maxSize: '',
      fromDate: '',
      toDate: ''
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        {/* Backdrop */}
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
          onClick={onClose}
        ></div>
        
        {/* Filter Panel */}
        <div className="relative bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">File Filters11</h3>
            <div className="flex space-x-2">
              <button
                onClick={clearFilters}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Clear All
              </button>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Search */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Search Files
                </label>
                <input
                  type="text"
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                  placeholder="Search by filename..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              {/* File Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  File Type
                </label>
                <select
                  value={filters.type}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">All Types</option>
                  {fileTypes.map(type => (
                    <option key={type} value={type}>
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Min Size */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Min Size (MB)
                </label>
                <input
                  type="number"
                  value={filters.minSize}
                  onChange={(e) => handleFilterChange('minSize', e.target.value)}
                  placeholder="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              {/* Max Size */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Max Size (MB)
                </label>
                <input
                  type="number"
                  value={filters.maxSize}
                  onChange={(e) => handleFilterChange('maxSize', e.target.value)}
                  placeholder="1000"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              {/* From Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  From Date
                </label>
                <input
                  type="date"
                  value={filters.fromDate}
                  onChange={(e) => handleFilterChange('fromDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              {/* To Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  To Date
                </label>
                <input
                  type="date"
                  value={filters.toDate}
                  onChange={(e) => handleFilterChange('toDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderFilter;
