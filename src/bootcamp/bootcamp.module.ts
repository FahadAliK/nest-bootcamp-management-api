import { Module } from '@nestjs/common';
import { BootcampService } from './bootcamp.service';
import { BootcampController } from './bootcamp.controller';
import { UserModule } from 'src/user/user.module';
import { GeocodeModule } from 'src/geocode/geocode.module';

@Module({
  imports: [UserModule, GeocodeModule],
  providers: [BootcampService],
  controllers: [BootcampController],
})
export class BootcampModule {}
