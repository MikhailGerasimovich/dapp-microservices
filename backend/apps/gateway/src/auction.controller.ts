import { CategoryDTO, CreateAuctionDTO } from '@lib/shared';
import { ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Req,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  Inject,
} from '@nestjs/common';
import { AuthGuard } from '@lib/shared';
import { AuctionDTO } from '@lib/shared';
import { AuthenticatedRequest } from '@lib/shared';
import { FileInterceptor } from '@nestjs/platform-express';
import { NumberTransformPipe } from '@lib/shared';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@ApiBearerAuth('Bearer')
@UseGuards(AuthGuard)
@Controller('auction')
export class AuctionController {
  constructor(
    @Inject('AUCTION_SERVICE') private readonly auctionService: ClientProxy,
  ) {}

  @Post()
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('image'))
  async createAuction(
    @Req() req: AuthenticatedRequest,
    @Body(NumberTransformPipe) data: CreateAuctionDTO,
    @UploadedFile() image: Express.Multer.File,
  ): Promise<AuctionDTO> {
    const {
      user: { id },
    } = req;

    return await firstValueFrom(
      this.auctionService.send('createAuction', { data, image, userId: id }),
    );
  }

  @Get('all')
  async getAllAuctions(): Promise<AuctionDTO[]> {
    return await firstValueFrom(this.auctionService.send('getAllAuctions', {}));
  }

  @Get('popular')
  async getPopularAuctions(): Promise<AuctionDTO[]> {
    return await firstValueFrom(
      this.auctionService.send('getPopularAuctions', {}),
    );
  }

  @Get('categories')
  async getAuctionCategories(): Promise<CategoryDTO[]> {
    return await firstValueFrom(
      this.auctionService.send('getAuctionCategories', {}),
    );
  }

  @Get(':id')
  async getAuction(@Param('id', ParseIntPipe) id: number): Promise<AuctionDTO> {
    return await firstValueFrom(this.auctionService.send('getAuction', id));
  }

  @Post(':id/redeem')
  async redeemAuction(@Param('id', ParseIntPipe) id: number) {
    return await firstValueFrom(
      this.auctionService.emit('redeemAuction', { id }),
    );
  }
}
