import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional } from 'class-validator';

export class CreateDoctorDto {
    @ApiProperty({ description: 'Tên Bác sĩ', example: 'Gregory' })
    @IsString()
    first_name!: string;

    @ApiProperty({ description: 'Họ Bác sĩ', example: 'House' })
    @IsString()
    last_name!: string;

    @ApiProperty({ description: 'Chuyên khoa', example: 'Diagnostic Medicine' })
    @IsString()
    specialization!: string;

    @ApiPropertyOptional({ description: 'Lịch làm việc', example: 'Thứ 2 - Thứ 6' })
    @IsString()
    @IsOptional()
    schedule?: string;
}