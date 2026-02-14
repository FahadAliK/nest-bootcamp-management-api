import {
  Body,
  Controller,
  Post,
  UseGuards,
  Request,
  Param,
  Get,
  Put,
  Delete,
} from '@nestjs/common';
import { CreateCourseDto } from './dto/createCourse.dto';
import { CourseService } from './course.service';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import type { AuthRequest } from '../bootcamp/interfaces/interface';

@Controller({ path: '', version: '1' })
export class CourseController {
  constructor(private readonly courseService: CourseService) {}

  @Get('courses')
  async getAllCourses() {
    const courses = await this.courseService.getCourses();
    return { success: true, count: courses.length, data: courses };
  }

  @Get('courses/:id')
  async getCourse(@Param() params: { id: string }) {
    const courseId = params.id;
    const course = await this.courseService.getCourseById(courseId);
    return { success: true, data: course };
  }

  @Get('bootcamps/:id/courses')
  async getCoursesForBootcamp(@Param() params: { id: string }) {
    const bootcampId = params.id;
    const coursesByBootcamps =
      await this.courseService.getCoursesByBootcampId(bootcampId);
    return {
      success: true,
      length: coursesByBootcamps.length,
      data: coursesByBootcamps,
    };
  }

  @Post('bootcamps/:id/courses')
  @UseGuards(AuthGuard)
  async createCourse(
    @Param() params: { id: string },
    @Body() createCourseDto: CreateCourseDto,
    @Request() req: AuthRequest,
  ) {
    const bootcampId = params.id;
    const userId = req.user.id;
    const createdCourse = await this.courseService.createCourse(
      createCourseDto,
      userId,
      bootcampId,
    );
    return { success: true, data: createdCourse };
  }
  @Put('courses/:id')
  async updateCourse(
    @Param() params: { id: string },
    @Body() createCourseDto: CreateCourseDto,
  ) {
    const courseId = params.id;
    const updatedCourse = await this.courseService.updateCourse(
      createCourseDto,
      courseId,
    );
    return { success: true, data: updatedCourse };
  }

  @Delete('courses/:id')
  async deleteCourse(@Param() params: { id: string }) {
    const courseId = params.id;
    const deletedCourse = await this.courseService.deleteCourse(courseId);
    return { success: true, data: deletedCourse };
  }
}
