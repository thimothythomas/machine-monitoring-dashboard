import {
  IsNumber,
  IsString,
  IsOptional,
  IsIn,
  Min,
  Max,
} from 'class-validator';

export class UpdateMachineDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsIn(['Running', 'Idle', 'Stopped', 'Maintenance'])
  status?: 'Running' | 'Idle' | 'Stopped' | 'Maintenance';

  @IsOptional()
  @IsNumber({}, { message: 'Temperature must be a number' })
  @Min(-50, { message: 'Temperature cannot be below -50°C' })
  @Max(200, { message: 'Temperature cannot exceed 200°C' })
  temperature?: number;

  @IsOptional()
  @IsNumber({}, { message: 'Energy consumption must be a number' })
  @Min(0, { message: 'Energy consumption cannot be negative' })
  @Max(10000, { message: 'Energy consumption seems too high' })
  energyConsumption?: number;
}
