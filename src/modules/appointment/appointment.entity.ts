import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Patient } from '../patient/patient.entity';
import { Doctor } from '../doctor/doctor.entity';

@Entity()
export class Appointment {
    // SỬA Ở ĐÂY: Đổi sang uuid và string
    @PrimaryGeneratedColumn('uuid')
    appointment_id!: string;

    @Column({ type: 'timestamp' })
    appointment_date!: Date;

    @Column({ type: 'varchar', length: 50 })
    status!: string;

    @ManyToOne(() => Patient, (patient) => patient.appointments)
    @JoinColumn({ name: 'patient_id' })
    patient!: Patient;

    @ManyToOne(() => Doctor, (doctor) => doctor.appointments)
    @JoinColumn({ name: 'doctor_id' })
    doctor!: Doctor;
}