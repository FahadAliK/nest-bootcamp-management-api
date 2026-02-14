import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterUserDto } from './dto/registerUser.dto';
import { LoginUserDto } from './dto/loginUser.dto';
import { AuthGuard } from './guards/auth.guard';
import type { AuthRequest } from 'src/bootcamp/interfaces/interface';
import { VerifyOtpDto } from './dto/verifyOtp.dto';

@Controller({ path: 'auth', version: '1' })
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post('register')
  async register(@Body() registerUserDto: RegisterUserDto) {
    return await this.authService.register(registerUserDto);
  }
  @Post('verify-otp')
  async verifyOtp(@Body() verifyOtpDto: VerifyOtpDto) {
    return await this.authService.verifyOtp(verifyOtpDto);
  }

  @Post('resend-otp')
  async sendOtp(@Body() resendOtpDto: VerifyOtpDto) {
    return await this.authService.resendOtp(resendOtpDto);
  }

  @Post('login')
  async login(@Body() loginUserDto: LoginUserDto) {
    return await this.authService.login(loginUserDto);
  }
  @UseGuards(AuthGuard)
  @Get('me')
  me(@Request() req: AuthRequest) {
    const user = {
      id: req.user.id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
    };
    return user;
  }
  @UseGuards(AuthGuard)
  @Get('logout')
  logout() {
    return {
      success: true,
      message: 'Logged out successfully',
      token: '',
    };
  }
}
