import { Module, forwardRef } from '@nestjs/common';
import { MachinesController } from './machines.controller';
import { MachinesService } from './machines.service';
import { WebsocketsModule } from '../websockets/websockets.module';

@Module({
  imports: [forwardRef(() => WebsocketsModule)],
  controllers: [MachinesController],
  providers: [MachinesService],
  exports: [MachinesService],
})
export class MachinesModule {}
