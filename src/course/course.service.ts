import { Injectable } from '@nestjs/common';
import { CreateCourseDto } from './dto/createCourse.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class CourseService {
  constructor(private readonly prismaService: PrismaService) {}
  async getCourses() {
    const courses = await this.prismaService.prisma.course.findMany();
    return courses;
  }
  async getCourseById(courseId: string) {
    const course = await this.prismaService.prisma.course.findUnique({
      where: { id: courseId },
    });
    return course;
  }
  async getCoursesByBootcampId(id: string) {
    const coursesByBootcamp = await this.prismaService.prisma.course.findMany({
      where: { bootcampId: id },
    });
    return coursesByBootcamp;
  }
  async createCourse(
    createCourseDto: CreateCourseDto,
    userId: string,
    bootcampId: string,
  ) {
    const createdCourse = await this.prismaService.prisma.course.create({
      data: {
        title: createCourseDto.title,
        description: createCourseDto.description,
        bootcampId,
        authorId: userId,
      },
    });
    return createdCourse;
  }
  async updateCourse(createCourseDto: CreateCourseDto, id: string) {
    const updatedCourse = await this.prismaService.prisma.course.update({
      where: { id },
      data: {
        title: createCourseDto.title,
        description: createCourseDto.description,
      },
    });
    return updatedCourse;
  }
  async deleteCourse(id: string) {
    const deletedCourse = await this.prismaService.prisma.course.delete({
      where: { id },
    });
    return deletedCourse;
  }
}
