import { ApiProperty } from '@nestjs/swagger';

export class BidDTO {
  @ApiProperty({ description: 'Bid ID' })
  id: number;

  @ApiProperty({ description: 'Bid amount' })
  amount: number;

  @ApiProperty({ description: 'Bid user ID' })
  userId: number;
}
