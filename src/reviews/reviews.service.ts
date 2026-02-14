import { Injectable } from '@nestjs/common';
import { CreateReviewDto } from './dto/createReview.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ReviewsService {
  constructor(private readonly prismaService: PrismaService) {}
  async getReviews() {
    const reviews = await this.prismaService.prisma.review.findMany();
    return reviews;
  }
  async getReviewById(id: string) {
    const review = await this.prismaService.prisma.review.findUnique({
      where: { id },
    });
    return review;
  }
  async getReviewByCourseId(id: string) {
    const reviewsByCourseId = await this.prismaService.prisma.review.findMany({
      where: { courseId: id },
    });
    return reviewsByCourseId;
  }
  async createReview(
    createReviewDto: CreateReviewDto,
    courseId: string,
    userId: string,
  ) {
    const createdReview = await this.prismaService.prisma.review.create({
      data: {
        text: createReviewDto.text,
        rating: createReviewDto.rating,
        courseId,
        authorId: userId,
      },
    });
    return createdReview;
  }
  async updateReview(createReviewDto: CreateReviewDto, id: string) {
    const updatedReview = await this.prismaService.prisma.review.update({
      where: { id },
      data: {
        text: createReviewDto.text,
        rating: createReviewDto.rating,
      },
    });
    return updatedReview;
  }
  async deleteReview(id: string) {
    const deletedReview = await this.prismaService.prisma.review.delete({
      where: { id },
    });
    return deletedReview;
  }
}
