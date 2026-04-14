import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail } from 'class-validator';

export class RegisterDto {
    @ApiProperty({ example: 'doctor_house' })
    @IsString()
    username!: string;

    @ApiProperty({ example: 'password123' })
    @IsString()
    password!: string;

    @ApiProperty({ example: 'dungle@gmail.com' })
    @IsEmail()
    email!: string;

    @ApiProperty({ example: 'PATIENT' })
    @IsString()
    role!: string;
}

export class LoginDto {
    @ApiProperty({ example: 'doctor_house' })
    @IsString()
    username!: string;

    @ApiProperty({ example: 'password123' })
    @IsString()
    password!: string;
}

export class VerifyOtpDto {
    @ApiProperty({ example: 'doctor_house' })
    @IsString()
    username!: string;

    @ApiProperty({ example: '123456' })
    @IsString()
    otp!: string;
}

// BỔ SUNG CHO FORGOT PASSWORD
export class ForgotPasswordDto {
    @ApiProperty({ example: 'dungle@gmail.com' })
    @IsEmail()
    email!: string;
}

export class ResetPasswordDto {
    @ApiProperty({ example: 'doctor_house' })
    @IsString()
    username!: string;

    @ApiProperty({ example: '123456' })
    @IsString()
    otp!: string;

    @ApiProperty({ example: 'new_password_123' })
    @IsString()
    newPassword!: string;
}