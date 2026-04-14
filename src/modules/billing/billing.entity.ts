import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Patient } from '../patient/patient.entity';


@Entity()
export class Billing {
    @PrimaryGeneratedColumn()
    billing_id!: number;

    @Column('decimal', { precision: 10, scale: 2 })
    amount!: number;

    @Column({ type: 'date' })
    billing_date!: Date;

    @Column()
    payment_status!: string; // 'Paid', 'Unpaid', 'Pending'

    // Nối với bảng Patient
    @ManyToOne(() => Patient)

    @JoinColumn({ name: 'patient_id' })

    patient!: Patient;
}