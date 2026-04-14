import { Injectable, UnauthorizedException, BadRequestException, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Account } from './account.entity';
import { JwtService } from '@nestjs/jwt';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { Redis } from 'ioredis';

@Injectable()
export class AuthService implements OnModuleInit {
    private redisClient: Redis;

    constructor(
        @InjectRepository(Account)
        private readonly accountRepo: Repository<Account>,
        private readonly jwtService: JwtService,
        @InjectQueue('hospital-queue') private readonly mailQueue: Queue,
    ) {
        this.redisClient = new Redis({
            host: process.env.REDIS_HOST || 'localhost',
            port: Number(process.env.REDIS_PORT) || 6379,
        });
    }

    async onModuleInit() {
        const adminExist = await this.accountRepo.findOne({ where: { role: 'ADMIN' } });
        if (!adminExist) {
            const admin = this.accountRepo.create({
                username: 'superadmin', password: 'admin_password_123', email: 'admin@system.com', role: 'ADMIN', is_active: true,
            });
            await admin.hashPassword();
            await this.accountRepo.save(admin);
        }
    }

    async register(dto: any) {
        const checkExist = await this.accountRepo.findOne({ where: { username: dto.username } });
        if (checkExist) throw new BadRequestException('Username đã tồn tại!');

        const newAccount = this.accountRepo.create();
        Object.assign(newAccount, dto);
        await newAccount.hashPassword();
        await this.accountRepo.save(newAccount);

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        await this.redisClient.set(`otp:${dto.username}`, otp, 'EX', 300);
        console.log(` MÃ OTP CỦA BẠN LÀ: ${otp}`);

        await this.mailQueue.add('send-otp-email', { email: dto.email, username: dto.username, otp: otp });

        return { message: 'Đăng ký thành công! Vui lòng kiểm tra Email để lấy mã OTP.' };
    }

    async verifyOtp(username: string, otp: string) {
        const storedOtp = await this.redisClient.get(`otp:${username}`);
        if (!storedOtp || storedOtp !== otp) throw new BadRequestException('Mã OTP không đúng hoặc đã hết hạn!');

        await this.accountRepo.update({ username }, { is_active: true });
        await this.redisClient.del(`otp:${username}`);
        return { message: 'Kích hoạt tài khoản thành công!' };
    }

    async login(dto: any) {
        const account = await this.accountRepo.findOne({ where: { username: dto.username } });
        if (!account || !(await account.validatePassword(dto.password))) throw new UnauthorizedException('Sai thông tin!');
        if (!account.is_active) throw new UnauthorizedException('Tài khoản chưa được kích hoạt Email!');

        const payload = { sub: account.account_id, username: account.username, role: account.role };
        return { access_token: this.jwtService.sign(payload), role: account.role, message: 'Đăng nhập thành công!' };
    }

    async forgotPassword(email: string) {
        const account = await this.accountRepo.findOne({ where: { email } });
        if (!account) throw new NotFoundException('Email không tồn tại trong hệ thống!');

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        await this.redisClient.set(`reset_otp:${account.username}`, otp, 'EX', 300);

        await this.mailQueue.add('send-forgot-password-email', { email: account.email, username: account.username, otp: otp });

        return { message: 'Mã đặt lại mật khẩu đã được gửi vào Email của bạn.' };
    }

    async resetPassword(dto: any) {
        const storedOtp = await this.redisClient.get(`reset_otp:${dto.username}`);
        if (!storedOtp || storedOtp !== dto.otp) throw new BadRequestException('Mã OTP không đúng hoặc đã hết hạn!');

        const account = await this.accountRepo.findOne({ where: { username: dto.username } });
        if (!account) throw new NotFoundException('Không tìm thấy tài khoản!');

        account.password = dto.newPassword;
        await account.hashPassword();
        await this.accountRepo.save(account);
        await this.redisClient.del(`reset_otp:${dto.username}`);

        return { message: 'Mật khẩu đã được thay đổi thành công.' };
    }
}