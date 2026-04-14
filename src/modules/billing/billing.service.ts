import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Billing } from './billing.entity';

@Injectable()
export class BillingService {
    constructor(
        @InjectRepository(Billing)
        private readonly billingRepo: Repository<Billing>,
    ) { }

    async createBilling(patientId: string, amount: number, payment_status: string) {
        const newBilling = this.billingRepo.create({
            patient: { patient_id: patientId } as any, // Map khóa ngoại
            amount: amount,
            payment_status: payment_status,
        });
        return await this.billingRepo.save(newBilling);
    }

    async getAllBillings() {
        return await this.billingRepo.find({ relations: ['patient'] });
    }
}