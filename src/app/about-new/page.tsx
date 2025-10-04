'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface AboutData {
  mission: string;
  description: string;
  features: {
    id: string;
    title: string;
    description: string;
    icon: string;
    color: string;
  }[];
  technologies: {
    id: string;
    name: string;
    description: string;
    icon: string;
  }[];
  statistics: {
    users: number;
    files: number;
    uptime: string;
  };
}

export default function AboutNew() {
  const [aboutData, setAboutData] = useState<AboutData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAboutData();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchAboutData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('http://localhost:8080/api/about', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setAboutData(data);
      } else {
        // If API fails, use default data
        setAboutData(getDefaultAboutData());
      }
    } catch (error) {
      console.error('Error fetching about data:', error);
      setError('Failed to load data');
      // Use default data as fallback
      setAboutData(getDefaultAboutData());
    } finally {
      setLoading(false);
    }
  };

  const getDefaultAboutData = (): AboutData => ({
    mission: "To democratize file management and make powerful tools accessible to everyone, regardless of technical expertise. We believe in simplicity, security, and speed.",
    description: "We're building the future of file management and user collaboration. Our platform combines cutting-edge technology with intuitive design to provide you with the best possible experience.",
    features: [
      {
        id: '1',
        title: 'Lightning Fast',
        description: 'Built with Next.js and Spring Boot for optimal performance and scalability.',
        icon: '🚀',
        color: 'blue'
      },
      {
        id: '2',
        title: 'Secure by Design',
        description: 'Enterprise-grade security with JWT authentication and encrypted data storage.',
        icon: '🔒',
        color: 'green'
      },
      {
        id: '3',
        title: 'Mobile First',
        description: 'Responsive design that works perfectly on all devices and screen sizes.',
        icon: '📱',
        color: 'purple'
      },
      {
        id: '4',
        title: 'Smart Search',
        description: 'Advanced filtering and search capabilities to find your files instantly.',
        icon: '🔍',
        color: 'yellow'
      },
      {
        id: '5',
        title: 'Cloud Storage',
        description: 'Reliable cloud storage with MongoDB for your files and metadata.',
        icon: '☁️',
        color: 'indigo'
      },
      {
        id: '6',
        title: 'Developer Friendly',
        description: 'Built with modern technologies and best practices for easy maintenance.',
        icon: '🛠️',
        color: 'red'
      }
    ],
    technologies: [
      {
        id: '1',
        name: 'Next.js',
        description: 'React Framework',
        icon: '⚛️'
      },
      {
        id: '2',
        name: 'Spring Boot',
        description: 'Java Backend',
        icon: '🍃'
      },
      {
        id: '3',
        name: 'MongoDB',
        description: 'NoSQL Database',
        icon: '🍃'
      },
      {
        id: '4',
        name: 'Tailwind CSS',
        description: 'Utility-First CSS',
        icon: '🎨'
      }
    ],
    statistics: {
      users: 1500,
      files: 75000,
      uptime: '99.9%'
    }
  });

  const getColorClasses = (color: string) => {
    const colorMap: { [key: string]: string } = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      purple: 'bg-purple-100 text-purple-600',
      yellow: 'bg-yellow-100 text-yellow-600',
      indigo: 'bg-indigo-100 text-indigo-600',
      red: 'bg-red-100 text-red-600'
    };
    return colorMap[color] || 'bg-gray-100 text-gray-600';
  };

  const getStatColor = (index: number) => {
    const colors = ['text-blue-600', 'text-green-600', 'text-purple-600'];
    return colors[index] || 'text-gray-600';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading about information...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error && !aboutData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-red-600 text-xl mb-4">⚠️</div>
            <p className="text-red-600 mb-4">{error}</p>
            <button 
              onClick={fetchAboutData}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!aboutData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            <p className="text-gray-600">No data available</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            About Our Platform (Dynamic Version)
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {aboutData.description}
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-blue-600 text-2xl">🎯</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {aboutData.mission}
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {aboutData.features.map((feature) => (
            <div key={feature.id} className="bg-white rounded-xl shadow-md p-6 text-center">
              <div className={`w-12 h-12 ${getColorClasses(feature.color)} rounded-lg flex items-center justify-center mx-auto mb-4`}>
                <span className="text-xl">{feature.icon}</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Technology Stack */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-lg p-8 text-white mb-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Technology Stack</h2>
            <p className="text-blue-100 text-lg">
              We use cutting-edge technologies to deliver the best experience
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutData.technologies.map((tech) => (
              <div key={tech.id} className="text-center">
                <div className="bg-white bg-opacity-20 rounded-lg p-4 mb-3">
                  <span className="text-2xl">{tech.icon}</span>
                </div>
                <h4 className="font-semibold">{tech.name}</h4>
                <p className="text-blue-100 text-sm">{tech.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Platform Stats</h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className={`text-4xl font-bold ${getStatColor(0)} mb-2`}>
                {aboutData.statistics.users.toLocaleString()}+
              </div>
              <p className="text-gray-600">Active Users</p>
            </div>
            <div>
              <div className={`text-4xl font-bold ${getStatColor(1)} mb-2`}>
                {aboutData.statistics.files.toLocaleString()}+
              </div>
              <p className="text-gray-600">Files Managed</p>
            </div>
            <div>
              <div className={`text-4xl font-bold ${getStatColor(2)} mb-2`}>
                {aboutData.statistics.uptime}
              </div>
              <p className="text-gray-600">Uptime</p>
            </div>
          </div>
        </div>

        {/* Static Call to Action */}
        <div className="text-center bg-gray-50 rounded-2xl p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
            Join thousands of users who trust our platform for their file management needs.
          </p>
          
          <div className="flex justify-center space-x-4">
            <Link 
              href="/"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-medium transition-colors duration-200"
            >
              Explore Platform
            </Link>
            <Link 
              href="/about"
              className="bg-white hover:bg-gray-50 text-blue-600 border border-blue-600 px-8 py-3 rounded-lg text-lg font-medium transition-colors duration-200"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
