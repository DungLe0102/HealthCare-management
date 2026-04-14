import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { BullModule } from '@nestjs/bullmq';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { Account } from './account.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([Account]),
        JwtModule.register({
            secret: process.env.JWT_SECRET || 'secret_key_tam_thoi',
            signOptions: { expiresIn: '1d' },
        }),
        BullModule.registerQueue({
            name: 'hospital-queue',
        }),
    ],
    controllers: [AuthController],
    providers: [AuthService],
    exports: [AuthService],
})
export class AuthModule { }