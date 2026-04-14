import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto, LoginDto, VerifyOtpDto, ForgotPasswordDto, ResetPasswordDto } from './auth.dto';
import { Public } from './public.decorator';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Auth - Cổng đăng nhập & Xác thực')
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Public()
    @Post('register')
    @ApiOperation({ summary: 'Đăng ký tài khoản (Nhận OTP qua Email)' })
    async register(@Body() body: RegisterDto) { return this.authService.register(body); }

    @Public()
    @Post('verify')
    @ApiOperation({ summary: 'Xác thực OTP kích hoạt tài khoản' })
    async verifyOtp(@Body() body: VerifyOtpDto) { return this.authService.verifyOtp(body.username, body.otp); }

    @Public()
    @Post('login')
    @ApiOperation({ summary: 'Đăng nhập lấy Token' })
    async login(@Body() body: LoginDto) { return this.authService.login(body); }

    @Public()
    @Post('forgot-password')
    @ApiOperation({ summary: 'Yêu cầu quên mật khẩu (Gửi OTP)' })
    async forgotPassword(@Body() body: ForgotPasswordDto) { return this.authService.forgotPassword(body.email); }

    @Public()
    @Post('reset-password')
    @ApiOperation({ summary: 'Đặt lại mật khẩu bằng OTP' })
    async resetPassword(@Body() body: ResetPasswordDto) { return this.authService.resetPassword(body); }
}