import axios, { AxiosResponse } from 'axios';
import Cookies from 'js-cookie';
import { Machine, LoginCredentials, AuthResponse, User } from '../types';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = Cookies.get('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      Cookies.remove('auth_token');
      Cookies.remove('user_data');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  // Login user and store token
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response: AxiosResponse<AuthResponse> = await api.post('/auth/login', credentials);
      const { access_token, user } = response.data;
      
      // Store token and user data in cookies
      Cookies.set('auth_token', access_token, { expires: 1 }); // 1 day
      Cookies.set('user_data', JSON.stringify(user), { expires: 1 });
      
      return response.data;
    } catch (error: unknown) {
      if (error && typeof error === 'object' && 'response' in error) {
        const axiosError = error as { response?: { data?: { message?: string } } };
        throw new Error(axiosError.response?.data?.message || 'Login failed');
      }
      throw new Error('Login failed');
    }
  },

  // Logout user
  logout(): void {
    Cookies.remove('auth_token');
    Cookies.remove('user_data');
  },

  // Get current user from cookie
  getCurrentUser(): User | null {
    const userData = Cookies.get('user_data');
    return userData ? JSON.parse(userData) : null;
  },

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return !!Cookies.get('auth_token');
  },

  // Get user profile from backend
  async getProfile(): Promise<User> {
    const response: AxiosResponse<User> = await api.get('/auth/profile');
    return response.data;
  }
};

export const machineService = {
  // Get all machines
  async getAllMachines(): Promise<Machine[]> {
    const response: AxiosResponse<Machine[]> = await api.get('/machines');
    return response.data;
  },

  // Get specific machine
  async getMachine(id: number): Promise<Machine> {
    const response: AxiosResponse<Machine> = await api.get(`/machines/${id}`);
    return response.data;
  },

  // Update machine
  async updateMachine(id: number, data: Partial<Machine>): Promise<Machine> {
    const response: AxiosResponse<Machine> = await api.post(`/machines/${id}/update`, data);
    return response.data;
  }
};

export default api;