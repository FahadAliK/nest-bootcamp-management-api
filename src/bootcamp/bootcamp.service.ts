import { Injectable } from '@nestjs/common';
import { CreateBootcampDto } from './dto/createBootcamp.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { GeocodeService } from 'src/geocode/geocode.service';
import { LatitudeLongitude } from 'src/geocode/interfaces/interface';

@Injectable()
export class BootcampService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly geocodeService: GeocodeService,
  ) {}
  async createBootcamp(createBootcampDto: CreateBootcampDto, userId: string) {
    return this.prismaService.prisma.bootcamp.create({
      data: {
        name: createBootcampDto.name,
        description: createBootcampDto.description,
        location: createBootcampDto.location,
        careers: createBootcampDto.careers,
        authorId: userId,
      },
    });
  }
  async getBootcamps() {
    return this.prismaService.prisma.bootcamp.findMany();
  }
  async getBootcampById(bootcampId: string) {
    const bootcamp = await this.prismaService.prisma.bootcamp.findUniqueOrThrow(
      {
        where: { id: bootcampId },
      },
    );
    return bootcamp;
  }
  async getBootcampByRadius(zipcode: string, radius: string) {
    const location: LatitudeLongitude =
      await this.geocodeService.geocode(zipcode);
    const { longitude, latitude } = location;
    return this.prismaService.prisma.bootcamp.findRaw({
      filter: {
        location: {
          $near: {
            $geometry: {
              type: 'Point',
              coordinates: [longitude, latitude],
            },
            $maxDistance: radius,
          },
        },
      },
    });
  }
  async updateBootcamp(
    createBootcampDto: CreateBootcampDto,
    bootcampId: string,
  ) {
    const updatedBootcamp = await this.prismaService.prisma.bootcamp.update({
      where: { id: bootcampId },
      data: {
        name: createBootcampDto.name,
        description: createBootcampDto.description,
        location: createBootcampDto.location,
        careers: createBootcampDto.careers,
      },
    });
    return updatedBootcamp;
  }
  async deleteBootcamp(bootcampId: string) {
    const deletedBootcamp = await this.prismaService.prisma.bootcamp.delete({
      where: { id: bootcampId },
    });
    return deletedBootcamp;
  }
}
