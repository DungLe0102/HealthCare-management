import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import * as nodemailer from 'nodemailer';

@Processor('hospital-queue')
export class NotificationProcessor extends WorkerHost {
    private transporter;

    constructor() {
        super();
        // Lấy chìa khóa từ .env để khởi động xe
        this.transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });
    }

    async process(job: Job<any, any, string>): Promise<any> {
        const { email, username, otp } = job.data;

        try {
            if (job.name === 'send-otp-email') {
                await this.transporter.sendMail({
                    from: '"Bệnh viện PTIT" <no-reply@hospital.com>',
                    to: email,
                    subject: 'Kích hoạt tài khoản Y tế',
                    html: `<h2>Chào ${username},</h2><p>Mã kích hoạt của bạn là: <b style="color:red; font-size: 24px">${otp}</b></p><p>Mã có hiệu lực 5 phút.</p>`,
                });
                console.log(`✅ Đã gửi mã OTP thành công tới: ${email}`);
            }

            if (job.name === 'send-forgot-password-email') {
                await this.transporter.sendMail({
                    from: '"Bệnh viện PTIT" <no-reply@hospital.com>',
                    to: email,
                    subject: 'Khôi phục mật khẩu',
                    html: `<h2>Chào ${username},</h2><p>Mã khôi phục mật khẩu của bạn là: <b style="color:blue; font-size: 24px">${otp}</b></p><p>Mã có hiệu lực 5 phút.</p>`,
                });
                console.log(`Đã gửi mã Khôi phục mật khẩu tới: ${email}`);
            }
        } catch (error) {
            console.error(' Lỗi khi gửi mail Nodemailer:', error);
        }
        return {};
    }
}