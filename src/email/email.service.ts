import { Injectable } from '@nestjs/common';
import { User } from 'generated/prisma/client';
import nodemailer, { Transporter } from 'nodemailer';

@Injectable()
export class EmailService {
  private transporter: Transporter;
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
      auth: {
        user: process.env.SMTP_USER_NAME,
        pass: process.env.SMTP_USER_PASSWORD,
      },
    });
  }
  sendEmail(user: User, otp: string) {
    return new Promise((resolve, reject) => {
      this.transporter.sendMail(
        {
          from: 'noreply@nest.com',
          to: [user.email],
          subject: 'Email Verification',
          text: `You OTP is ${otp}`,
        },
        (err, info) => {
          if (err) {
            return reject(err);
          }
          resolve(info);
        },
      );
    });
  }
}
