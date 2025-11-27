'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAutoRefresh } from '../../../hooks/useAutoRefresh';
import { Machine, ChartDataPoint } from '../../../types';
import { machineService } from '../../../services/api';
import ProtectedRoute from '../../../components/ProtectedRoute';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import '../../../lib/fontawesome';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart
} from 'recharts';

const MachineDetailsPage = () => {
  const [machine, setMachine] = useState<Machine | null>(null);
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const params = useParams();
  const machineId = parseInt(params.id as string);

  const fetchMachine = useCallback(async () => {
    try {
      setError('');
      const data = await machineService.getMachine(machineId);
      setMachine(data);
      
      // Generate sample chart data for temperature trends
      const generateChartData = () => {
        const chartPoints = [];
        const now = new Date();
        const baseTemp: number = data?.temperature || 70;
        for (let i = 23; i >= 0; i--) {
          const time = new Date(now.getTime() - i * 60 * 60 * 1000);
          const variation = Math.random() * 10 - 5;
          chartPoints.push({
            time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            temperature: Math.max(0, baseTemp + variation),
            timestamp: time.toISOString()
          });
        }
        return chartPoints;
      };
      
      setChartData(generateChartData());
    } catch (err: unknown) {
      console.error('Error fetching machine:', err);
      setError(typeof err === 'object' && err && 'message' in err ? err.message as string : 'Failed to load machine data');
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  }, [machineId]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchMachine();
  };

  const handleBack = () => {
    router.push('/dashboard');
  };

  useEffect(() => {
    if (!machineId || isNaN(machineId)) {
      setError('Invalid machine ID');
      setIsLoading(false);
      return;
    }

    fetchMachine();
  }, [fetchMachine, machineId]);

  // Auto-refresh every 10 seconds
  useAutoRefresh({
    callback: fetchMachine,
    interval: 10000,
    enabled: !isLoading && !error && !!machine
  });

  const getStatusIcon = (status: Machine['status']) => {
    switch (status) {
      case 'Running':
        return <FontAwesomeIcon icon="play" className="h-4 w-4 text-green-600" />;
      case 'Idle':
        return <FontAwesomeIcon icon="pause" className="h-4 w-4 text-yellow-600" />;
      case 'Stopped':
        return <FontAwesomeIcon icon="stop" className="h-4 w-4 text-red-600" />;
      case 'Maintenance':
        return <FontAwesomeIcon icon="wrench" className="h-4 w-4 text-orange-600" />;
      default:
        return <FontAwesomeIcon icon="question" className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: Machine['status']) => {
    switch (status) {
      case 'Running':
        return 'text-green-800 bg-green-100 border-green-200';
      case 'Idle':
        return 'text-yellow-800 bg-yellow-100 border-yellow-200';
      case 'Stopped':
        return 'text-red-800 bg-red-100 border-red-200';
      case 'Maintenance':
        return 'text-orange-800 bg-orange-100 border-orange-200';
      default:
        return 'text-gray-800 bg-gray-100 border-gray-200';
    }
  };

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString(),
      time: date.toLocaleTimeString()
    };
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center bg-white border border-gray-200 p-8 rounded-lg shadow-sm">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-gray-900 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-900 font-medium">Loading Machine Data...</p>
          <p className="text-gray-600 text-sm mt-1">Please wait while we fetch the latest information</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center bg-white border border-gray-200 p-8 rounded-lg shadow-sm">
          <div className="bg-red-100 p-3 rounded-full w-fit mx-auto mb-4">
            <FontAwesomeIcon icon="exclamation-triangle" className="h-8 w-8 text-red-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">System Error</h2>
          <p className="text-red-600 mb-6">{error}</p>
          <button
            onClick={handleBack}
            className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center mx-auto"
          >
            <FontAwesomeIcon icon="arrow-left" className="h-4 w-4 mr-2" />
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (!machine) {
    return null;
  }

  const { date, time } = formatDateTime(machine.lastUpdated);

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        {/* Simple Header */}
        <div className="bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <button
                  onClick={handleBack}
                  className="bg-gray-100 hover:bg-gray-200 p-2 rounded-lg transition-colors duration-200 flex items-center"
                >
                  <FontAwesomeIcon icon="arrow-left" className="h-4 w-4 text-gray-600" />
                </button>
                <div className="h-6 w-px bg-gray-300"></div>
                <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center">
                  <FontAwesomeIcon icon="cog" className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">{machine.name}</h1>
                  <p className="text-sm text-gray-600">Machine #{machine.id.toString().padStart(3, '0')}</p>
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
                  onClick={handleRefresh}
                  disabled={refreshing}
                  className="bg-gray-900 hover:bg-gray-800 disabled:bg-gray-400 text-white px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-lg flex items-center"
                >
                  <FontAwesomeIcon icon="refresh" className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                  {refreshing ? 'Refreshing...' : 'Refresh'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Machine Overview */}
            <div className="lg:col-span-1">
              <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-gray-900">Machine Overview</h2>
                  <div className={`px-3 py-1 rounded-full border text-sm font-medium ${getStatusColor(machine.status)}`}>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(machine.status)}
                      <span>{machine.status}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Current Temperature</label>
                    <div className="mt-1 flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        machine.temperature > 70 ? 'bg-red-500' :
                        machine.temperature > 60 ? 'bg-yellow-500' : 'bg-green-500'
                      }`}></div>
                      <span className="text-2xl font-semibold text-gray-900">{machine.temperature.toFixed(1)}°C</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-600">Energy Consumption</label>
                    <div className="mt-1">
                      <span className="text-2xl font-semibold text-gray-900">{machine.energyConsumption}</span>
                      <span className="text-gray-600 ml-1">kWh</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-600">Last Updated</label>
                    <div className="mt-1 text-gray-900">
                      <div className="font-medium">{date}</div>
                      <div className="text-sm text-gray-600">{time}</div>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-600">Machine ID</label>
                    <div className="mt-1">
                      <span className="bg-gray-100 px-3 py-1 rounded font-mono text-gray-800">#{machine.id}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Temperature Chart */}
            <div className="lg:col-span-2">
              <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">Temperature Trends</h2>
                    <p className="text-sm text-gray-600">Last 24 hours</p>
                  </div>
                  <div className="flex items-center space-x-2 bg-green-50 px-3 py-1 rounded-full">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-green-700">Live Data</span>
                  </div>
                </div>

                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="temperatureGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6B7280" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#6B7280" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis 
                        dataKey="time" 
                        stroke="#6B7280"
                        fontSize={12}
                        tickLine={false}
                      />
                      <YAxis 
                        stroke="#6B7280"
                        fontSize={12}
                        tickLine={false}
                      />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: 'white',
                          border: '1px solid #E5E7EB',
                          borderRadius: '8px',
                          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="temperature"
                        stroke="#374151"
                        strokeWidth={2}
                        fill="url(#temperatureGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default MachineDetailsPage;