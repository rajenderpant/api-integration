'use client';

import React, { useState } from 'react';
import FileFilter from '@/components/FileFilter';
import FileList from '@/components/FileList';

interface FileItem {
  id: string;
  filename: string;
  originalName: string;
  size: number;
  mimeType: string;
  url: string;
  uploadedAt: string;
}

const FilesPage: React.FC = () => {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploadLoading, setUploadLoading] = useState(false);

  const handleFilesChange = (newFiles: FileItem[]) => {
    setFiles(newFiles);
  };

  const handleLoadingChange = (isLoading: boolean) => {
    setLoading(isLoading);
  };

  const handleFileDelete = (fileId: string) => {
    setFiles(prev => prev.filter(file => file.id !== fileId));
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = event.target.files;
    if (!selectedFiles || selectedFiles.length === 0) return;

    setUploadLoading(true);
    
    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();
      
      // Add all selected files
      Array.from(selectedFiles).forEach(file => {
        formData.append('files', file);
      });

      const response = await fetch('http://localhost:8080/api/files/upload-multiple', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          // Refresh the file list
          setFiles(prev => [...data.data, ...prev]);
          alert(`Successfully uploaded ${data.data.length} file(s)`);
        } else {
          alert('Upload failed: ' + data.message);
        }
      } else {
        alert('Upload failed. Please try again.');
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('Upload failed. Please try again.');
    } finally {
      setUploadLoading(false);
      // Reset the file input
      event.target.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">File Manager</h1>
          <p className="text-gray-600">Upload, organize, and manage your files</p>
        </div>

        {/* Upload Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Upload Files</h2>
          <div className="flex items-center space-x-4">
            <label className="cursor-pointer">
              <input
                type="file"
                multiple
                onChange={handleFileUpload}
                disabled={uploadLoading}
                className="hidden"
                accept="*/*"
              />
              <div className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50">
                {uploadLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600 mr-2"></div>
                    Uploading...
                  </>
                ) : (
                  <>
                    📤 Choose Files
                  </>
                )}
              </div>
            </label>
            <span className="text-sm text-gray-500">
              Select multiple files to upload
            </span>
          </div>
        </div>

        {/* Filter Section */}
        <FileFilter
          onFilesChange={handleFilesChange}
          onLoadingChange={handleLoadingChange}
          className="mb-6"
        />

        {/* File List Section */}
        <FileList
          files={files}
          loading={loading}
          onFileDelete={handleFileDelete}
          className="mb-6"
        />
      </div>
    </div>
  );
};

export default FilesPage;
