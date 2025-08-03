import {
  IsString,
  IsDateString,
  IsOptional,
  IsNumber,
  IsBoolean,
  MinLength,
  MaxLength,
  Min,
  IsNotEmpty,
  IsEnum,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { EventStatus } from '../../common/enums/event-status.enum';

export class CreateEventDto {
  @ApiProperty({ example: 'Blockchain Conference 2025' })
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(255)
  title: string;

  @ApiProperty({ example: 'An amazing tech conference with blcokchain developers' })
  @IsString()
  @IsNotEmpty()
  @MinLength(10)
  @MaxLength(2000)
  description: string;

  // @ApiProperty({ example: '2025-12-25T10:00:00Z' })
  // @IsDateString()
  // startDate: Date;

  // @ApiProperty({ example: '2025-12-25T18:00:00Z' })
  // @IsDateString()
  // endDate: Date;

  @ApiProperty({ example: '2025-12-25T10:00:00Z' })
  @IsDateString()
  startDate: string;

  @ApiProperty({ example: '2025-12-25T18:00:00Z' })
  @IsDateString()
  endDate: string;

  @ApiProperty({ example: 'Landmark Event Center, Lagos' })
  @IsString()
  @IsNotEmpty()
  @MinLength(5)
  @MaxLength(500)
  location: string;

  @ApiProperty({ example: 100, required: false })
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Type(() => Number)
  maxAttendees?: number;

  @ApiProperty({ example: EventStatus.UPCOMING, enum: EventStatus, required: false })
  @IsOptional()
  @IsEnum(EventStatus)
  status?: EventStatus;

  @ApiProperty({ example: false, required: false })
  @IsOptional()
  @IsBoolean()
  isPrivate?: boolean;
}