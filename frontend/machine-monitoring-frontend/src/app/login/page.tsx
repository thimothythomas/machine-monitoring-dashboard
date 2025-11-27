'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import '../../lib/fontawesome';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const router = useRouter();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const success = await login({ email, password });
      if (success) {
        router.push('/dashboard');
      } else {
        setError('Invalid email or password. Use admin@example.com / password123');
      }
    } catch {
      setError('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = () => {
    setEmail('admin@example.com');
    setPassword('password123');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4 relative">
      {/* Enhanced geometric background pattern */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-16 left-12 w-32 h-32 border-2 border-emerald-400/30 rotate-45 transform animate-pulse"></div>
          <div className="absolute bottom-24 right-16 w-24 h-24 border border-orange-400/20 rotate-12 animate-bounce"></div>
          <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-teal-500/10 rotate-45 animate-pulse"></div>
          <div className="absolute bottom-1/3 left-1/4 w-20 h-20 border border-yellow-400/20 rotate-12"></div>
          <div className="absolute top-2/3 left-2/3 w-12 h-12 border border-emerald-400/30 rotate-45 animate-ping"></div>
          <div className="absolute top-32 right-32 w-28 h-28 bg-orange-400/8 rotate-12"></div>
          
          {/* Additional floating elements */}
          <div className="absolute top-1/4 left-1/3 w-6 h-6 bg-emerald-400/20 rounded-full animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/3 w-4 h-4 bg-orange-400/20 rounded-full animate-bounce"></div>
        </div>
      </div>
      
      <div className="relative z-10 w-full max-w-sm">
        <div className="bg-white/95 backdrop-blur-sm border-l-4 border-emerald-500 shadow-2xl p-8 hover:shadow-3xl transition-shadow duration-300 rounded-lg">
          {/* Enhanced header design */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 mr-3 flex items-center justify-center shadow-lg">
                <FontAwesomeIcon icon="industry" className="h-5 w-5 text-white drop-shadow-sm" />
              </div>
              <div className="h-px bg-gradient-to-r from-emerald-500 to-emerald-300 flex-1"></div>
            </div>
            <h1 className="text-2xl font-bold text-slate-800 mb-1">System Access</h1>
            <p className="text-slate-600 text-sm mb-4">Industrial Monitoring Platform</p>
            <div className="bg-gradient-to-r from-slate-100 to-slate-50 border-l-2 border-emerald-500 p-3 text-xs text-slate-700 rounded-r-lg">
              <div className="flex items-center">
                <FontAwesomeIcon icon="info-circle" className="h-3 w-3 text-emerald-500 mr-2" />
                <span className="font-mono">admin@example.com / password123</span>
              </div>
            </div>
          </div>

          {/* Custom Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="border-l-4 border-red-500 bg-red-50 p-3 rounded-r-lg">
                <div className="flex">
                  <FontAwesomeIcon icon="exclamation-triangle" className="h-4 w-4 text-red-500 mt-0.5" />
                  <span className="text-sm text-red-700 ml-2">{error}</span>
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email Address
              </label>
              <div className="relative group">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 pr-12 border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-all duration-300 bg-white text-slate-900 group-hover:border-emerald-300 rounded-sm"
                  placeholder="Enter email address"
                  required
                />
                <div className="absolute right-4 top-3.5">
                  <FontAwesomeIcon icon="envelope" className="h-4 w-4 text-emerald-500 opacity-70" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>
              <div className="relative group">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 pr-12 border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-all duration-300 bg-white text-slate-900 group-hover:border-emerald-300 rounded-sm"
                  placeholder="Enter password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-emerald-500 opacity-70 hover:opacity-100 transition-opacity duration-200 focus:outline-none"
                >
                  <FontAwesomeIcon 
                    icon={showPassword ? "eye-slash" : "eye"} 
                    className="h-4 w-4" 
                  />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-medium py-3.5 px-4 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 rounded-lg"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <FontAwesomeIcon icon="lock" className="h-4 w-4 mr-2" />
                    Authenticate
                  </>
                )}
              </button>
              
              <button
                type="button"
                onClick={handleDemoLogin}
                className="w-full text-emerald-600 hover:text-emerald-700 text-sm font-medium py-2.5 border border-emerald-500 hover:bg-emerald-50 transition-all duration-300 hover:shadow-md rounded-lg flex items-center justify-center"
              >
                <FontAwesomeIcon icon="info-circle" className="h-3 w-3 mr-2" />
                Load Demo Credentials
              </button>
            </div>
          </form>
          
          {/* Footer */}
          <div className="mt-6 pt-4 border-t border-slate-200">
            <p className="text-xs text-slate-500 text-center font-mono">Industrial Monitoring System</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;