import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
  HttpCode,
  HttpStatus,
  Inject,
  forwardRef,
} from '@nestjs/common';
import { MachinesService } from './machines.service';
import { UpdateMachineDto } from './dto/update-machine.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { MachineResponseDto } from './dto/machine-response.dto';
import { MachineMonitoringGateway } from '../websockets/machine-monitoring.gateway';

@Controller('machines')
@UseGuards(JwtAuthGuard) // All routes in this controller require authentication
export class MachinesController {
  constructor(
    private readonly machinesService: MachinesService,
    @Inject(forwardRef(() => MachineMonitoringGateway))
    private readonly machineGateway: MachineMonitoringGateway,
  ) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  getAllMachines(): MachineResponseDto[] {
    return this.machinesService.getAllMachines();
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  getMachine(@Param('id', ParseIntPipe) id: number): MachineResponseDto {
    return this.machinesService.getMachineById(id);
  }

  @Post(':id/update')
  @HttpCode(HttpStatus.OK)
  updateMachine(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateMachineDto: UpdateMachineDto,
  ): MachineResponseDto {
    const updatedMachine = this.machinesService.updateMachine(
      id,
      updateMachineDto,
    );

    // Notify WebSocket clients about the update
    this.machineGateway.notifyMachineUpdate(id);

    return updatedMachine;
  }
}
