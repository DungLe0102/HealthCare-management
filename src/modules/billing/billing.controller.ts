import { Controller, Post, Get, Body } from '@nestjs/common';
import { BillingService } from './billing.service';
import { CreateBillingDto } from './create-billing.dto';

@Controller('billings')
export class BillingController {
    constructor(private readonly billingService: BillingService) { }

    @Post()
    async create(@Body() body: CreateBillingDto) {
        return this.billingService.createBilling(body.patientId, body.amount, body.payment_status);
    }

    @Get()
    async findAll() {
        return this.billingService.getAllBillings();
    }
}