import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsDateString, IsOptional } from 'class-validator';

export class CreatePatientDto {
    @ApiProperty({ example: 'John' })
    @IsString()
    first_name!: string;

    @ApiProperty({ example: 'Doe' })
    @IsString()
    last_name!: string;

    @ApiProperty({ example: '1990-01-01' })
    @IsDateString()
    dob!: Date;

    @ApiProperty({ example: 'Nam' })
    @IsString()
    gender!: string;

    @ApiPropertyOptional({ example: '123 Đường ABC, Hà Nội' })
    @IsString()
    @IsOptional()
    address?: string;

    @ApiPropertyOptional({ example: '0987654321' })
    @IsString()
    @IsOptional()
    phone?: string;

    @ApiPropertyOptional({ example: 'BHYT-123456789' })
    @IsString()
    @IsOptional()
    insurance_info?: string;
}