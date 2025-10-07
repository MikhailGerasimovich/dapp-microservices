import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';

export class CreateBidDTO {
  @ApiProperty({
    description: 'The amount of the bid',
    example: 100,
  })
  @IsNumber()
  amount: number;

  @ApiProperty({
    description: 'The auction ID',
    example: 1,
  })
  @IsNumber()
  auctionId: number;
}
