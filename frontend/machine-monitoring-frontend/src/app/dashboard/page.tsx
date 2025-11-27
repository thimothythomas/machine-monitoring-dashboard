'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import ProtectedRoute from '../../components/ProtectedRoute';
import { Machine } from '../../types';
import { machineService } from '../../services/api';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const DashboardPage: React.FC = () => {
  const [machines, setMachines] = useState<Machine[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { logout } = useAuth();
  const router = useRouter();

  const fetchMachines = async () => {
    try {
      setError(null);
      const data = await machineService.getAllMachines();
      setMachines(data);
    } catch (err: unknown) {
      console.error('Error fetching machines:', err);
      setError(typeof err === 'object' && err && 'message' in err ? err.message as string : 'Failed to load machine data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  useEffect(() => {
    fetchMachines();
    
    // Auto-refresh every 10 seconds
    const interval = setInterval(fetchMachines, 10000);
    
    return () => clearInterval(interval);
  }, []);

  const handleMachineClick = (machineId: number) => {
    router.push(`/machines/${machineId.toString()}`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-800 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-emerald-500 border-t-transparent mx-auto"></div>
          <p className="mt-2 text-emerald-400 text-sm">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        {/* Minimalist Header Design */}
        <div className="relative z-10 bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center shadow-sm">
                    <FontAwesomeIcon icon="industry" className="h-5 w-5 text-white" />
                  </div>
                </div>
                <div className="h-6 w-px bg-gray-300"></div>
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">Machine Control Center</h1>
                  <p className="text-sm text-gray-600">Industrial Monitoring Platform</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">System Administrator</p>
                  <p className="text-sm text-gray-600">admin@example.com</p>
                  <div className="flex items-center justify-end mt-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-xs text-gray-600">Online</span>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-lg flex items-center"
                >
                  <FontAwesomeIcon icon="power-off" className="h-4 w-4 mr-2" />
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Clean Statistics Section */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {/* Total Machines Card */}
            <div className="bg-white border border-gray-200 p-6 rounded-lg hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900">{machines.length}</h3>
                  <p className="text-sm text-gray-600 mt-1">Total Machines</p>
                </div>
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <FontAwesomeIcon icon="industry" className="h-6 w-6 text-gray-600" />
                </div>
              </div>
            </div>
            
            {/* Running Machines Card */}
            <div className="bg-white border border-gray-200 p-6 rounded-lg hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900">
                    {machines.filter(m => m.status === 'Running').length}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">Running</p>
                </div>
                <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                  <FontAwesomeIcon icon="play-circle" className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </div>
            
            {/* Maintenance Card */}
            <div className="bg-white border border-gray-200 p-6 rounded-lg hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900">
                    {machines.filter(m => m.status === 'Maintenance').length}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">Maintenance</p>
                </div>
                <div className="w-12 h-12 bg-yellow-50 rounded-lg flex items-center justify-center">
                  <FontAwesomeIcon icon="wrench" className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </div>
            
            {/* Stopped Card */}
            <div className="bg-white border border-gray-200 p-6 rounded-lg hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900">
                    {machines.filter(m => m.status === 'Stopped').length}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">Stopped</p>
                </div>
                <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center">
                  <FontAwesomeIcon icon="stop" className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Simple Error Alert */}
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-r-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                  <FontAwesomeIcon icon="exclamation-triangle" className="h-4 w-4 text-white" />
                </div>
                <div>
                  <h4 className="font-medium text-red-800">System Alert</h4>
                  <span className="text-red-700 text-sm">{error}</span>
                </div>
              </div>
            </div>
          )}

          {/* Clean Machine Data Table */}
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
            <div className="bg-gray-50 p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center">
                    <FontAwesomeIcon icon="cogs" className="h-4 w-4 text-gray-600" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">Machine Status Overview</h2>
                    <p className="text-sm text-gray-600">Real-time monitoring dashboard</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 bg-green-50 px-2 py-1 rounded-full">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-green-700">Live</span>
                </div>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wide">Machine ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wide">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wide">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wide">Temperature</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wide">Last Updated</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wide">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {machines.map((machine) => (
                    <tr key={machine.id} className="hover:bg-gray-50 transition-colors duration-150">
                      <td className="px-6 py-4 text-sm font-mono font-medium text-gray-900">
                        <span className="bg-gray-100 px-2 py-1 rounded text-gray-800">{machine.id}</span>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{machine.name}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${
                          machine.status === 'Running' ? 'text-green-800 bg-green-100' :
                          machine.status === 'Stopped' ? 'text-red-800 bg-red-100' :
                          machine.status === 'Maintenance' ? 'text-yellow-800 bg-yellow-100' :
                          'text-gray-800 bg-gray-100'
                        }`}>
                          <FontAwesomeIcon 
                            icon={
                              machine.status === 'Running' ? 'play-circle' :
                              machine.status === 'Stopped' ? 'stop' :
                              machine.status === 'Maintenance' ? 'wrench' :
                              'pause'
                            } 
                            className="h-3 w-3 mr-1" 
                          />
                          {machine.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <div className={`w-2 h-2 rounded-full ${
                            machine.temperature > 70 ? 'bg-red-500' :
                            machine.temperature > 60 ? 'bg-yellow-500' :
                            'bg-green-500'
                          }`}></div>
                          <span className="text-sm font-mono text-gray-900">{machine.temperature}°C</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {new Date(machine.lastUpdated).toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleMachineClick(machine.id)}
                          className="bg-gray-900 hover:bg-gray-800 text-white px-3 py-1.5 text-sm font-medium transition-colors duration-200 rounded-md flex items-center"
                        >
                          <FontAwesomeIcon icon="eye" className="h-3 w-3 mr-2" />
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default DashboardPage;