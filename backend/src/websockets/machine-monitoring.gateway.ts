import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Injectable, Logger } from '@nestjs/common';
import { MachinesService } from '../machines/machines.service';

@Injectable()
@WebSocketGateway({
  cors: {
    origin: '*', // In production, specify your frontend domain
  },
})
export class MachineMonitoringGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  private logger: Logger = new Logger('MachineMonitoringGateway');
  private temperatureSimulationInterval: NodeJS.Timeout;

  constructor(private readonly machinesService: MachinesService) {
    // Start temperature simulation every 5 seconds
    this.startTemperatureSimulation();
  }

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);

    // Send current machine data to newly connected client
    const machines = this.machinesService.getAllMachines();
    client.emit('machines-data', machines);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('subscribe-machine')
  handleSubscribeToMachine(
    @MessageBody() data: { machineId: number },
    @ConnectedSocket() client: Socket,
  ) {
    const machineId = data.machineId;
    const machine = this.machinesService.getMachineById(machineId);

    if (machine) {
      void client.join(`machine-${machineId}`);
      client.emit('subscribed', {
        machineId,
        message: 'Subscribed to machine updates',
      });
      this.logger.log(`Client ${client.id} subscribed to machine ${machineId}`);
    } else {
      client.emit('error', { message: 'Machine not found' });
    }
  }

  @SubscribeMessage('unsubscribe-machine')
  handleUnsubscribeFromMachine(
    @MessageBody() data: { machineId: number },
    @ConnectedSocket() client: Socket,
  ) {
    const machineId = data.machineId;
    void client.leave(`machine-${machineId}`);
    client.emit('unsubscribed', {
      machineId,
      message: 'Unsubscribed from machine updates',
    });
    this.logger.log(
      `Client ${client.id} unsubscribed from machine ${machineId}`,
    );
  }

  private startTemperatureSimulation() {
    this.temperatureSimulationInterval = setInterval(() => {
      // Simulate temperature changes for all machines
      const machines = this.machinesService.getAllMachines();

      machines.forEach((machine) => {
        const updatedMachine = this.machinesService.simulateTemperatureChange(
          machine.id,
        );
        if (updatedMachine) {
          // Emit to specific machine subscribers
          this.server.to(`machine-${machine.id}`).emit('temperature-update', {
            machineId: machine.id,
            temperature: updatedMachine.temperature,
            lastUpdated: updatedMachine.lastUpdated,
          });
        }
      });

      // Emit updated machines data to all connected clients
      const updatedMachines = this.machinesService.getAllMachines();
      this.server.emit('machines-data', updatedMachines);
    }, 5000); // Update every 5 seconds
  }

  onModuleDestroy() {
    if (this.temperatureSimulationInterval) {
      clearInterval(this.temperatureSimulationInterval);
    }
  }

  // Method to notify about manual machine updates
  notifyMachineUpdate(machineId: number) {
    const updatedMachine = this.machinesService.getMachineById(machineId);
    this.server
      .to(`machine-${machineId}`)
      .emit('machine-updated', updatedMachine);

    // Also emit to general machines data
    const allMachines = this.machinesService.getAllMachines();
    this.server.emit('machines-data', allMachines);
  }
}
