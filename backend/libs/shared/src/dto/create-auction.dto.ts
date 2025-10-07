import { ApiProperty } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateAuctionDTO {
  @ApiProperty({ description: 'Auction name' })
  @IsString()
  name: string;

  @ApiProperty({ description: 'Auction description' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({
    description: 'Auction category ID (must be a valid AuctionCategory id)',
  })
  @Transform(({ value }) => Number(value))
  @IsNumber()
  categoryId: number;

  @ApiProperty({ description: 'Auction step' })
  @Transform(({ value }) => Number(value))
  @IsNumber()
  step: number;

  @ApiProperty({ description: 'Auction start price' })
  @Transform(({ value }) => Number(value))
  @IsOptional()
  @IsNumber()
  startPrice?: number;

  @ApiProperty({ description: 'Auction end date' })
  @Type(() => Date)
  endDate: Date;

  @ApiProperty({ description: 'Auction image' })
  @ApiProperty({
    description: 'Auction image file',
    type: 'string',
    format: 'binary',
  })
  image: Express.Multer.File;
}
