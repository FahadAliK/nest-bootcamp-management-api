import { Injectable } from '@nestjs/common';
import crypto from 'crypto';
@Injectable()
export class OtpService {
  generateOtp(length: number = 6) {
    const otp = crypto
      .randomInt(Math.pow(10, length - 1), Math.pow(10, length))
      .toString();
    return otp;
  }
}
