import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaClientKnownRequestError } from 'generated/prisma/internal/prismaNamespace';
import { RegisterUserDto } from 'src/auth/dto/registerUser.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UserService {
  constructor(private readonly prismaService: PrismaService) {}
  async createUser(registerUserDto: RegisterUserDto) {
    try {
      const user = await this.prismaService.prisma.user.create({
        data: {
          name: registerUserDto.name,
          email: registerUserDto.email,
          password: registerUserDto.password,
          role: registerUserDto.role,
          otp: registerUserDto.otp,
          otpExpiry: registerUserDto.otpExpiry,
        },
      });
      return user;
    } catch (error: unknown) {
      const err = error as PrismaClientKnownRequestError;
      const DUPLICATE_KEY_CODE = 'P2002';
      if (err.code === DUPLICATE_KEY_CODE) {
        throw new ConflictException('Email is already taken.');
      }
      throw err;
    }
  }
  async getUserByEmail(email: string) {
    const user = await this.prismaService.prisma.user.findUniqueOrThrow({
      where: { email },
    });
    return user;
  }
  async getUserById(id: string) {
    const user = await this.prismaService.prisma.user.findFirst({
      where: { id },
    });
    if (!user) throw new UnauthorizedException();
    return user;
  }
}
