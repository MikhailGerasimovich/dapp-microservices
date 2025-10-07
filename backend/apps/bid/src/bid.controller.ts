import { Controller } from '@nestjs/common';
import { BidService } from './bid.service';
import { CreateBidDTO } from '@lib/shared';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { Bid } from '@prisma/client';

@Controller()
export class BidController {
  constructor(private readonly bidService: BidService) {}

  @MessagePattern('createBid')
  async createBid(
    @Payload() { data, userId }: { data: CreateBidDTO; userId: number },
  ) {
    return this.bidService.createBid(data, userId);
  }

  @MessagePattern('findOne')
  async findOne(@Payload() id: number): Promise<Bid | null> {
    return this.bidService.findOne(id);
  }

  @MessagePattern('deleteBid')
  async deleteBid(@Payload() { id, userId }: { id: number; userId: number }) {
    return this.bidService.deleteBid(id, userId);
  }
}
