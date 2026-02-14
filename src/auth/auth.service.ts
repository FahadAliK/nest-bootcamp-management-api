import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterUserDto } from './dto/registerUser.dto';
import bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';
import { User } from 'generated/prisma/client';
import { LoginUserDto } from './dto/loginUser.dto';
import { JwtPayload } from './interfaces/interface';
import { EmailService } from 'src/email/email.service';
import { OtpService } from 'src/otp/otp.service';
import { VerifyOtpDto } from './dto/verifyOtp.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
    private readonly emailService: EmailService,
    private readonly otpService: OtpService,
    private readonly prismaService: PrismaService,
  ) {}
  async generateToken(user: User) {
    const payload: JwtPayload = { sub: user.id };
    const token = await this.jwtService.signAsync<JwtPayload>(payload);
    return token;
  }
  async register(registerUserDto: RegisterUserDto) {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(registerUserDto.password, salt);
    const otp = this.otpService.generateOtp();
    const otpHash = await bcrypt.hash(otp, salt);

    const user: User = await this.userService.createUser({
      name: registerUserDto.name,
      email: registerUserDto.email,
      role: registerUserDto.role,
      password: hash,
      otp: otpHash,
      otpExpiry: new Date(Date.now() + 5 * 60 * 1000),
    });
    try {
      await this.emailService.sendEmail(user, otp);
    } catch (err: unknown) {
      console.error(err);
      throw new InternalServerErrorException({
        success: false,
        message:
          'Unable to send OTP email at the moment. Please try again later.',
      });
    }
    return { success: true, message: 'OTP Email Send Successfully.' };
  }
  async login(loginUserDto: LoginUserDto) {
    const user = await this.userService.getUserByEmail(loginUserDto.email);
    if (!user) {
      throw new NotFoundException('User does not exists.');
    }
    const emailVerified: boolean = user.emailVerified;
    if (!emailVerified) {
      throw new BadRequestException('Email not verified.');
    }
    const isPasswordMatched: boolean = await bcrypt.compare(
      loginUserDto.password,
      user.password,
    );
    if (!isPasswordMatched) {
      throw new ConflictException('password is incorrect.');
    }
    const token = await this.generateToken(user);
    return { success: true, message: 'User Logged in Successfully', token };
  }
  async verifyOtp(verifyOtpDto: VerifyOtpDto) {
    const user = await this.userService.getUserByEmail(verifyOtpDto.email);
    if (!user) {
      throw new NotFoundException('User does not exists.');
    }
    const isOtpExpired: boolean = new Date() > user.otpExpiry;
    if (isOtpExpired) {
      return { success: false, message: 'OTP Expired.' };
    }
    const isOtpMatched: boolean = await bcrypt.compare(
      verifyOtpDto.otp,
      user.otp,
    );
    if (!isOtpMatched) {
      return { success: false, message: 'Invalid OTP.' };
    }
    await this.prismaService.prisma.user.update({
      where: { email: verifyOtpDto.email },
      data: {
        otp: '',
        otpExpiry: '',
        emailVerified: true,
      },
    });
    return { success: true, message: 'OTP Verified.' };
  }
  async resendOtp(resendOtpDto: VerifyOtpDto) {
    const user = await this.userService.getUserByEmail(resendOtpDto.email);
    if (!user) {
      throw new NotFoundException('User does not exists.');
    }
    const salt = await bcrypt.genSalt(10);
    const otp = this.otpService.generateOtp();
    const otpHash = await bcrypt.hash(otp, salt);
    await this.prismaService.prisma.user.update({
      where: { email: resendOtpDto.email },
      data: {
        otp: otpHash,
        otpExpiry: new Date(Date.now() + 5 * 60 * 1000),
        emailVerified: false,
      },
    });
    try {
      await this.emailService.sendEmail(user, otp);
    } catch (err: unknown) {
      console.error(err);
      throw new InternalServerErrorException({
        success: false,
        message:
          'Unable to send OTP email at the moment. Please try again later.',
      });
    }
    return { success: true, message: 'OTP Email Send Successfully.' };
  }
}
