import { Machine } from '../../common/interfaces/machine.interface';

export class MachineResponseDto {
  id: number;
  name: string;
  status: string;
  temperature: number;
  energyConsumption: number;
  lastUpdated: Date;

  constructor(machine: Machine) {
    this.id = machine.id;
    this.name = machine.name;
    this.status = machine.status;
    this.temperature = machine.temperature;
    this.energyConsumption = machine.energyConsumption;
    this.lastUpdated = machine.lastUpdated || new Date();
  }
}
