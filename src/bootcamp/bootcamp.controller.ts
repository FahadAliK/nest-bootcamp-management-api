import {
  Body,
  Controller,
  Post,
  UseGuards,
  Request,
  Get,
  Param,
  Put,
  Delete,
} from '@nestjs/common';
import { BootcampService } from './bootcamp.service';
import { CreateBootcampDto } from './dto/createBootcamp.dto';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import type { AuthRequest } from './interfaces/interface';
import { Roles } from 'src/auth/decorators/roles.decorators';
import { RolesGuard } from 'src/auth/guards/roles.guard';

@Controller({ path: 'bootcamps', version: '1' })
export class BootcampController {
  constructor(private readonly bootcampService: BootcampService) {}

  @Get()
  async getAllBootcamps() {
    const bootcamps = await this.bootcampService.getBootcamps();
    return { success: true, count: bootcamps.length, data: bootcamps };
  }

  @Get(':id')
  async getBootcamp(@Param() params: { id: string }) {
    const bootcampId = params.id;
    const bootcamp = await this.bootcampService.getBootcampById(bootcampId);
    return { success: true, data: bootcamp };
  }

  @Get('radius/:zipcode/:radius')
  async getBootcampsWithRadius(
    @Param() params: { zipcode: string; radius: string },
  ) {
    const { zipcode, radius } = params;
    const bootcamp = await this.bootcampService.getBootcampByRadius(
      zipcode,
      radius,
    );
    return { success: true, data: bootcamp };
  }

  @Post()
  @Roles('ADMIN')
  @UseGuards(AuthGuard, RolesGuard)
  async createBootcamp(
    @Request() req: AuthRequest,
    @Body() createBootcampDto: CreateBootcampDto,
  ) {
    const userId = req.user.id;
    return await this.bootcampService.createBootcamp(createBootcampDto, userId);
  }

  @Put(':id')
  @UseGuards(AuthGuard)
  async updateBootcamp(
    @Param() params: { id: string },
    @Body() createBootcampDto: CreateBootcampDto,
  ) {
    const bootcampId = params.id;
    const updatedBootcamp = await this.bootcampService.updateBootcamp(
      createBootcampDto,
      bootcampId,
    );
    return { success: true, data: updatedBootcamp };
  }

  @Delete(':id')
  async deleteBootcamp(@Param() params: { id: string }) {
    const bootcampId = params.id;
    const deletedBootcamp =
      await this.bootcampService.deleteBootcamp(bootcampId);
    return { success: true, data: deletedBootcamp };
  }
}
