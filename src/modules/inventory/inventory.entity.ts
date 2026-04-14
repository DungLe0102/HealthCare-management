import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Inventory {
    @PrimaryGeneratedColumn()
    inventory_id!: number;

    @Column()
    item_name!: string;

    @Column('int')
    quantity!: number;

    @Column({ type: 'date', nullable: true })
    expiration_date!: Date;
}