import { Module, forwardRef } from '@nestjs/common';
import { MachineMonitoringGateway } from './machine-monitoring.gateway';
import { MachinesModule } from '../machines/machines.module';

@Module({
  imports: [forwardRef(() => MachinesModule)],
  providers: [MachineMonitoringGateway],
  exports: [MachineMonitoringGateway],
})
export class WebsocketsModule {}
