import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  ArrayNotEmpty,
  IsArray,
  IsEnum,
  IsNotEmptyObject,
  IsNumber,
  IsString,
  ValidateNested,
} from 'class-validator';
import { Careers, GeoType } from 'generated/prisma/client';

class GeoPointDto {
  @IsEnum(GeoType)
  type: GeoType;
  @IsArray()
  @ArrayMinSize(2)
  @IsNumber({}, { each: true })
  coordinates: number[];
}

export class CreateBootcampDto {
  @IsString()
  name: string;
  @IsString()
  description: string;
  @IsNotEmptyObject()
  @ValidateNested()
  @Type(() => GeoPointDto)
  location: GeoPointDto;
  @IsArray()
  @ArrayNotEmpty()
  @IsEnum(Careers, { each: true })
  careers: Careers[];
}
