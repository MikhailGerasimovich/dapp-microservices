import { UserDTO } from './user.dto';
import { ApiProperty } from '@nestjs/swagger';
import { AuctionCategory } from '@prisma/client';
import { BidDTO } from './bid.dto';

export class AuctionDTO {
  @ApiProperty({ description: 'Auction ID' })
  id: number;

  @ApiProperty({ description: 'Auction name' })
  name: string;

  @ApiProperty({ description: 'Auction description' })
  description?: string | null;

  @ApiProperty({ description: 'Auction category ID' })
  category: AuctionCategory;

  @ApiProperty({ description: 'Auction start price' })
  startPrice: number;

  @ApiProperty({ description: 'Auction end date' })
  endDate: Date;

  @ApiProperty({ description: 'Auction current bid' })
  currentBid: BidDTO | null;

  @ApiProperty({ description: 'Auction author' })
  author: UserDTO;

  @ApiProperty({ description: 'Auction step' })
  step: number;

  @ApiProperty({ description: 'Auction image URL' })
  imageUrl: string;

  @ApiProperty({ description: 'Auction is active' })
  isActive: boolean;

  @ApiProperty({ description: 'Auction winner' })
  winner: UserDTO | null;

  @ApiProperty({ description: 'Auction is redeemed' })
  isRedeemed: boolean;
}
