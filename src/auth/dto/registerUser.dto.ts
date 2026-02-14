import { IsEmail, IsEnum, IsString } from 'class-validator';
import { Role } from 'generated/prisma/enums';
export class RegisterUserDto {
  @IsString()
  name: string;
  @IsEmail()
  email: string;
  @IsString()
  password: string;
  @IsEnum(Role)
  role: Role;
  otp: string;
  otpExpiry: Date;
}
