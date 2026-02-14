import { Module } from '@nestjs/common';
import { GeocodeService } from './geocode.service';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule.forRoot()],
  providers: [GeocodeService],
  exports: [GeocodeService],
})
export class GeocodeModule {}
