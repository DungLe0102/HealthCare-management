import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Entity()
export class Account {
    @PrimaryGeneratedColumn('uuid')
    account_id!: string;

    @Column({ unique: true })
    username!: string;

    @Column()
    password!: string;

    @Column()
    email!: string;

    @Column({ default: false }) // Cờ kích hoạt email
    is_active!: boolean;

    @Column()
    role!: string;

    async hashPassword() {
        this.password = await bcrypt.hash(this.password, 10);
    }

    async validatePassword(password: string): Promise<boolean> {
        return await bcrypt.compare(password, this.password);
    }
}