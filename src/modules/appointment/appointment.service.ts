import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment } from './appointment.entity';

@Injectable()
export class AppointmentService {
    constructor(
        @InjectRepository(Appointment)
        private readonly appointmentRepo: Repository<Appointment>,
    ) { }

    async createAppointment(patientId: string, doctorId: string, date: Date) {
        const newAppointment = this.appointmentRepo.create({
            patient: { patient_id: patientId } as any, // Map khóa ngoại
            doctor: { doctor_id: doctorId } as any,    // Map khóa ngoại
            appointment_date: date,
            status: 'Scheduled',
        });
        return await this.appointmentRepo.save(newAppointment);
    }

    async getAllAppointments() {
        return await this.appointmentRepo.find({
            relations: ['patient', 'doctor'],
        });
    }
}