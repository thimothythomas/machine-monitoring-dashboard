// Types that match our NestJS backend

export interface Machine {
  id: number;
  name: string;
  status: 'Running' | 'Idle' | 'Stopped' | 'Maintenance';
  temperature: number;
  energyConsumption: number;
  lastUpdated: string;
}

export interface User {
  id: number;
  email: string;
  name: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

// WebSocket event types
export interface TemperatureUpdate {
  machineId: number;
  temperature: number;
  lastUpdated: string;
}

export interface WebSocketEvents {
  'machines-data': Machine[];
  'temperature-update': TemperatureUpdate;
  'machine-updated': Machine;
}

// Chart data interface
export interface ChartDataPoint {
  time: string;
  temperature: number;
}