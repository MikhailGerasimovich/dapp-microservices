import { Controller, ParseIntPipe } from '@nestjs/common';
import { AuctionDTO, CategoryDTO, CreateAuctionDTO } from '@lib/shared';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { AuctionService } from './auction.service';

@Controller()
export class AuctionController {
  constructor(private readonly auctionService: AuctionService) {}

  @MessagePattern('createAuction')
  async createAuction(
    @Payload()
    {
      data,
      image,
      userId,
    }: {
      data: CreateAuctionDTO;
      image: Express.Multer.File;
      userId: number;
    },
  ): Promise<AuctionDTO> {
    return this.auctionService.createAuction({ ...data, image }, userId);
  }

  @MessagePattern('getAllAuctions')
  async getAllAuctions(): Promise<AuctionDTO[]> {
    return this.auctionService.getAllAuctions();
  }

  @MessagePattern('getPopularAuctions')
  async getPopularAuctions(): Promise<AuctionDTO[]> {
    return this.auctionService.getPopularAuctions();
  }

  @MessagePattern('getAuctionCategories')
  async getAuctionCategories(): Promise<CategoryDTO[]> {
    return this.auctionService.getAuctionCategories();
  }

  @MessagePattern('getAuction')
  async getAuction(@Payload() id: number): Promise<AuctionDTO> {
    return this.auctionService.getAuction(id);
  }

  @MessagePattern('redeemAuction')
  async redeemAuction(@Payload('id', ParseIntPipe) id: number) {
    console.log(id, 'redeemAuction');
    return this.auctionService.redeemAuction(id);
  }
}
