import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsNumber, IsString } from 'class-validator';

export class CreateBillingDto {
    @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
    @IsUUID()
    patientId!: string;

    @ApiProperty({ example: 500000 })
    @IsNumber()
    amount!: number;

    @ApiProperty({ example: 'Paid' })
    @IsString()
    payment_status!: string;
}