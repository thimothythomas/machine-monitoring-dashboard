export interface Machine {
  id: number;
  name: string;
  status: 'Running' | 'Idle' | 'Stopped' | 'Maintenance';
  temperature: number;
  energyConsumption: number;
  lastUpdated?: Date;
}
