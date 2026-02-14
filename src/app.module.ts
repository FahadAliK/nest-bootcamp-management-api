import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { PrismaModule } from './prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { BootcampModule } from './bootcamp/bootcamp.module';
import { GeocodeModule } from './geocode/geocode.module';
import { CourseModule } from './course/course.module';
import { ReviewsModule } from './reviews/reviews.module';
import { EmailModule } from './email/email.module';
import { OtpModule } from './otp/otp.module';
import { ThrottlerModule } from '@nestjs/throttler';
@Module({
  imports: [
    AuthModule,
    UserModule,
    PrismaModule,
    ConfigModule.forRoot(),
    BootcampModule,
    GeocodeModule,
    CourseModule,
    ReviewsModule,
    EmailModule,
    OtpModule,
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60000, // 60 seconds
          limit: 10,
        },
      ],
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
