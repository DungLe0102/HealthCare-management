import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Doctor } from './doctor.entity';

@Injectable()
export class DoctorService {
    constructor(
        @InjectRepository(Doctor)
        private readonly doctorRepo: Repository<Doctor>,
    ) { }

    async createDoctor(data: Partial<Doctor>) {
        const newDoctor = this.doctorRepo.create(data);
        return await this.doctorRepo.save(newDoctor);
    }

    async getAllDoctors() {
        return await this.doctorRepo.find({
            relations: ['appointments'],
        });
    }
}