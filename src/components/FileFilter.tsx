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

interface FileFilterProps {
  onFilesChange: (files: FileItem[]) => void;
  onLoadingChange: (loading: boolean) => void;
  className?: string;
}

const FileFilter: React.FC<FileFilterProps> = ({ 
  onFilesChange, 
  onLoadingChange, 
  className = "" 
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
  const [stats, setStats] = useState<{
    totalFiles: number;
    totalSize: number;
    averageFileSize: number;
    filesByType: Record<string, number>;
  } | null>(null);

  // Fetch file types and stats on component mount
  useEffect(() => {
    fetchFileTypes();
    fetchStats();
  }, []);

  // Apply filters when filter values change
  useEffect(() => {
    applyFilters();
  }, [filters]);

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

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:8080/api/files/stats', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setStats(data.data);
        }
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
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
        } else {
          onFilesChange([]);
        }
      } else {
        onFilesChange([]);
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

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">File Filters</h3>
        <button
          onClick={clearFilters}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {/* Search */}
        <div>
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

      {/* Statistics */}
      {stats && (
        <div className="border-t pt-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">File Statistics</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{stats.totalFiles}</div>
              <div className="text-gray-500">Total Files</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{formatFileSize(stats.totalSize)}</div>
              <div className="text-gray-500">Total Size</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{formatFileSize(stats.averageFileSize)}</div>
              <div className="text-gray-500">Avg Size</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {Object.keys(stats.filesByType).length}
              </div>
              <div className="text-gray-500">File Types</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileFilter;
