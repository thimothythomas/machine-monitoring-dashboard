import { Injectable, NotFoundException } from '@nestjs/common';
import { Machine } from '../common/interfaces/machine.interface';
import { UpdateMachineDto } from './dto/update-machine.dto';
import { MachineResponseDto } from './dto/machine-response.dto';

@Injectable()
export class MachinesService {
  // Mock database - in production, this would be replaced with actual database calls
  private machines: Machine[] = [
    {
      id: 1,
      name: 'Lathe Machine',
      status: 'Running',
      temperature: 75,
      energyConsumption: 1200,
      lastUpdated: new Date(),
    },
    {
      id: 2,
      name: 'CNC Milling Machine',
      status: 'Idle',
      temperature: 65,
      energyConsumption: 800,
      lastUpdated: new Date(),
    },
    {
      id: 3,
      name: 'Injection Molding Machine',
      status: 'Stopped',
      temperature: 85,
      energyConsumption: 1500,
      lastUpdated: new Date(),
    },
  ];

  getAllMachines(): MachineResponseDto[] {
    return this.machines.map((machine) => new MachineResponseDto(machine));
  }

  getMachineById(id: number): MachineResponseDto {
    const machine = this.machines.find((m) => m.id === id);
    if (!machine) {
      throw new NotFoundException(`Machine with ID ${id} not found`);
    }
    return new MachineResponseDto(machine);
  }

  updateMachine(id: number, updateData: UpdateMachineDto): MachineResponseDto {
    const machineIndex = this.machines.findIndex((m) => m.id === id);
    if (machineIndex === -1) {
      throw new NotFoundException(`Machine with ID ${id} not found`);
    }

    const updatedMachine = {
      ...this.machines[machineIndex],
      ...updateData,
      lastUpdated: new Date(),
    };

    this.machines[machineIndex] = updatedMachine;

    return new MachineResponseDto(updatedMachine);
  }

  // Method to get raw machine data (for WebSocket usage)
  getRawMachineById(id: number): Machine | undefined {
    return this.machines.find((m) => m.id === id);
  }

  // Method to simulate random temperature changes (for WebSocket demo)
  simulateTemperatureChange(id: number): Machine | null {
    const machine = this.machines.find((m) => m.id === id);
    if (!machine) {
      return null;
    }

    // Simulate temperature fluctuation based on machine status
    let temperatureChange = 0;
    switch (machine.status) {
      case 'Running':
        temperatureChange = Math.random() * 10 - 5; // -5 to +5
        break;
      case 'Idle':
        temperatureChange = Math.random() * 2 - 1; // -1 to +1
        break;
      case 'Stopped':
        temperatureChange = Math.random() * -2; // 0 to -2 (cooling down)
        break;
      case 'Maintenance':
        temperatureChange = Math.random() * -3; // 0 to -3 (cooling down faster)
        break;
    }

    machine.temperature = Math.max(
      20,
      Math.min(150, machine.temperature + temperatureChange),
    );
    machine.lastUpdated = new Date();

    return machine;
  }
}
