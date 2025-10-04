'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import FileFilter from '@/components/FileFilter';
import FileList from '@/components/FileList';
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

export default function Home() {
  const [user, setUser] = useState<{
    id: string;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    middleName?: string;
    createdAt: string;
  } | null>(null);
  const [files, setFiles] = useState<FileItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [headerFilteredFiles, setHeaderFilteredFiles] = useState<FileItem[]>([]);
  const [showHeaderResults, setShowHeaderResults] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      setUser(JSON.parse(userData));
    }

    // Listen for header filter results
    const handleHeaderFilterResults = (event: CustomEvent) => {
      setHeaderFilteredFiles(event.detail.files);
      setShowHeaderResults(true);
    };

    window.addEventListener('headerFilterResults', handleHeaderFilterResults as EventListener);
    
    return () => {
      window.removeEventListener('headerFilterResults', handleHeaderFilterResults as EventListener);
    };
  }, []);

  const handleFilesChange = (newFiles: FileItem[]) => {
    setFiles(newFiles);
  };

  const handleLoadingChange = (isLoading: boolean) => {
    setLoading(isLoading);
  };

  const handleFileDelete = (fileId: string) => {
    setFiles(prev => prev.filter(file => file.id !== fileId));
    setHeaderFilteredFiles(prev => prev.filter(file => file.id !== fileId));
  };

  const handleHeaderFileDelete = (fileId: string) => {
    setHeaderFilteredFiles(prev => prev.filter(file => file.id !== fileId));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {!user ? (
          // Not logged in - show welcome page
          <>
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Welcome to Our Platform
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
                Join thousands of users and start your journey with us. Explore our platform and discover what we have to offer.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 mt-16">
              <div className="text-center p-6 bg-white rounded-lg shadow-md">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-blue-600 text-xl">🚀</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Easy Setup</h3>
                <p className="text-gray-600">Get started in minutes with our simple registration process.</p>
              </div>
              
              <div className="text-center p-6 bg-white rounded-lg shadow-md">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-green-600 text-xl">🔒</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Secure</h3>
                <p className="text-gray-600">Your data is protected with enterprise-grade security.</p>
              </div>
              
              <div className="text-center p-6 bg-white rounded-lg shadow-md">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-purple-600 text-xl">⚡</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Fast</h3>
                <p className="text-gray-600">Lightning-fast performance for the best user experience.</p>
              </div>
            </div>
          </>
        ) : (
          // Logged in - show file management
          <>
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome back, {user.firstName}!
              </h1>
              <p className="text-gray-600">Manage your files and explore our platform</p>
              
              {/* Quick Filter Button */}
              <div className="mt-4">
                <button
                  onClick={() => {
                    // Trigger header filter programmatically
                    const filterButton = document.querySelector('[data-filter-button]') as HTMLButtonElement;
                    if (filterButton) filterButton.click();
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium flex items-center space-x-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z" />
                  </svg>
                  <span>Quick Filter Files</span>
                </button>
                <p className="text-sm text-gray-500 mt-1">Click to open file filter modal</p>
              </div>
            </div>

            {/* Header Filter Results */}
            {showHeaderResults && (
              <FilterResults
                files={headerFilteredFiles}
                loading={false}
                onFileDelete={handleHeaderFileDelete}
                className="mb-6"
              />
            )}

            {/* File Filter Section */}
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

            {/* Quick Actions */}
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <Link 
                href="/files"
                className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-blue-600 text-xl">📁</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">File Manager</h3>
                <p className="text-gray-600">Upload, organize, and manage all your files in one place.</p>
              </Link>
              
              <Link 
                href="/dashboard"
                className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-green-600 text-xl">📊</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Dashboard</h3>
                <p className="text-gray-600">View your account information and quick statistics.</p>
              </Link>
              
              <div className="p-6 bg-white rounded-lg shadow-md">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-purple-600 text-xl">⚙️</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Settings</h3>
                <p className="text-gray-600">Customize your experience and manage your preferences.</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
