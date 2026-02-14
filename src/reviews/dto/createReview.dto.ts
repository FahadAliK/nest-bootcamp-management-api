import { IsInt, IsString } from 'class-validator';

export class CreateReviewDto {
  @IsString()
  text: string;
  @IsInt()
  rating: number;
}
