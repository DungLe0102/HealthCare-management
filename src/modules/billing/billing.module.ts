import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Billing } from './billing.entity';
import { BillingService } from './billing.service';
import { BillingController } from './billing.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Billing])],
    providers: [BillingService],
    controllers: [BillingController],
})
export class BillingModule { }