import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsDateString } from 'class-validator';

export class CreateAppointmentDto {
    @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
    @IsUUID()
    patientId!: string;

    @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
    @IsUUID()
    doctorId!: string;

    @ApiProperty({ example: '2026-04-15T08:30:00Z' })
    @IsDateString()
    date!: Date;
}