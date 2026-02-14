import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  UseGuards,
  Request,
  Put,
  Delete,
} from '@nestjs/common';
import { CreateReviewDto } from './dto/createReview.dto';
import { ReviewsService } from './reviews.service';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import type { AuthRequest } from 'src/bootcamp/interfaces/interface';

@Controller({ path: '', version: '1' })
export class ReviewsController {
  constructor(private readonly reviewService: ReviewsService) {}

  @Get('reviews')
  async getReviews() {
    const reviews = await this.reviewService.getReviews();
    return { success: true, count: reviews.length, data: reviews };
  }

  @Get('reviews/:id')
  async getReviewById(@Param() params: { id: string }) {
    const reviewId = params.id;
    const review = await this.reviewService.getReviewById(reviewId);
    return { success: true, data: review };
  }

  @Get('courses/:id/reviews')
  async getReviewsForCourse(@Param() params: { id: string }) {
    const courseId = params.id;
    const reviewsByCourse =
      await this.reviewService.getReviewByCourseId(courseId);
    return {
      success: true,
      count: reviewsByCourse.length,
      data: reviewsByCourse,
    };
  }

  @Post('courses/:id/reviews')
  @UseGuards(AuthGuard)
  async createReview(
    @Param() params: { id: string },
    @Body() createReviewDto: CreateReviewDto,
    @Request() req: AuthRequest,
  ) {
    const courseId = params.id;
    const userId = req.user.id;
    const createdReview = await this.reviewService.createReview(
      createReviewDto,
      courseId,
      userId,
    );
    return { success: true, data: createdReview };
  }

  @Put('reviews/:id')
  async updateReview(
    @Param() params: { id: string },
    @Body() createReviewDto: CreateReviewDto,
  ) {
    const reviewId = params.id;
    const updatedReview = await this.reviewService.updateReview(
      createReviewDto,
      reviewId,
    );
    return { success: true, data: updatedReview };
  }

  @Delete('reviews/:id')
  async deleteReview(@Param() params: { id: string }) {
    const reviewId = params.id;
    const deletedReview = await this.reviewService.deleteReview(reviewId);
    return { success: true, data: deletedReview };
  }
}
