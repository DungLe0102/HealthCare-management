import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNumber, IsDateString, IsOptional } from 'class-validator';

export class CreateInventoryDto {
    @ApiProperty({ description: 'Tên vật tư y tế', example: 'Paracetamol 500mg' })
    @IsString()
    item_name!: string;

    @ApiProperty({ description: 'Số lượng', example: 1000 })
    @IsNumber()
    quantity!: number;

    @ApiPropertyOptional({ description: 'Ngày hết hạn', example: '2026-12-31' })
    @IsDateString()
    @IsOptional()
    expiration_date?: Date;
}