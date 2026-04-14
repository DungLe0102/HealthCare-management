import { Entity, PrimaryGeneratedColumn, Column, OneToMany, DeleteDateColumn } from 'typeorm';
import { Appointment } from '../appointment/appointment.entity';
import { Billing } from '../billing/billing.entity';

@Entity()
export class Patient {
    @PrimaryGeneratedColumn('uuid')
    patient_id!: string;

    @Column()
    first_name!: string;

    @Column()
    last_name!: string;

    @Column({ type: 'date' })
    dob!: Date;

    @Column()
    gender!: string;

    @Column({ nullable: true })
    address!: string;

    @Column({ nullable: true })
    phone!: string;

    @Column({ nullable: true })
    insurance_info!: string;

    @Column({ nullable: true })
    avatar_url?: string;

    @DeleteDateColumn()
    deletedAt?: Date;

    @OneToMany(() => Appointment, (appointment) => appointment.patient)
    appointments!: Appointment[];

    @OneToMany(() => Billing, (billing) => billing.patient)
    billings!: Billing[];
}