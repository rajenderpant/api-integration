'use client';

import React, { useState } from 'react';
import HeaderFilter from '@/components/HeaderFilter';
import FilterResults from '@/components/FilterResults';

interface FileItem {
  id: string;
  filename: string;
  originalName: string;
  size: number;
  mimeType: string;
  url: string;
  uploadedAt: string;
}

const TestFilterPage: React.FC = () => {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [showFilter, setShowFilter] = useState(false);

  const handleFilesChange = (newFiles: FileItem[]) => {
    setFiles(newFiles);
  };

  const handleLoadingChange = (isLoading: boolean) => {
    setLoading(isLoading);
  };

  const handleFileDelete = (fileId: string) => {
    setFiles(prev => prev.filter(file => file.id !== fileId));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">File Filter Test Page</h1>
          <p className="text-gray-600">Test the file filter functionality here</p>
        </div>

        {/* Filter Button */}
        <div className="mb-6">
          <button
            onClick={() => setShowFilter(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z" />
            </svg>
            <span>Open File Filter</span>
          </button>
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">How to Use the Filter:</h3>
          <ol className="list-decimal list-inside space-y-1 text-blue-800">
            <li>Click the &quot;Open File Filter&quot; button above</li>
            <li>Set your filter criteria (search, type, size, date)</li>
            <li>Results will appear below automatically</li>
            <li>You can download or delete files from the results</li>
          </ol>
        </div>

        {/* Filter Results */}
        <FilterResults
          files={files}
          loading={loading}
          onFileDelete={handleFileDelete}
          className="mb-6"
        />

        {/* Filter Modal */}
        <HeaderFilter
          onFilesChange={handleFilesChange}
          onLoadingChange={handleLoadingChange}
          isOpen={showFilter}
          onClose={() => setShowFilter(false)}
        />
      </div>
    </div>
  );
};

export default TestFilterPage;
