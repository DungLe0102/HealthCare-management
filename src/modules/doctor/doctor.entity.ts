import { Entity, PrimaryGeneratedColumn, Column, OneToMany, DeleteDateColumn } from 'typeorm';
import { Appointment } from '../appointment/appointment.entity';

@Entity()
export class Doctor {
    @PrimaryGeneratedColumn('uuid')
    doctor_id!: string;

    @Column()
    first_name!: string;

    @Column()
    last_name!: string;

    @Column()
    specialization!: string;

    @Column({ nullable: true })
    schedule?: string;

    @DeleteDateColumn()
    deletedAt?: Date;

    @OneToMany(() => Appointment, (appointment) => appointment.doctor)
    appointments!: Appointment[];
}