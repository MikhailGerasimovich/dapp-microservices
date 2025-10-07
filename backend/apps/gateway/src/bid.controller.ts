import { AuthenticatedRequest, CreateBidDTO } from '@lib/shared';
import {
  Body,
  Controller,
  Delete,
  Inject,
  Param,
  ParseIntPipe,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '@lib/shared';

@ApiBearerAuth('Bearer')
@UseGuards(AuthGuard)
@Controller('bid')
export class BidController {
  constructor(
    @Inject('BID_SERVICE') private readonly bidService: ClientProxy,
  ) {}

  @Post()
  async createBid(
    @Body() data: CreateBidDTO,
    @Req() req: AuthenticatedRequest,
  ) {
    const { user } = req;
    return this.bidService.send('createBid', { data, userId: user.id });
  }

  @Delete(':id')
  async deleteBid(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: AuthenticatedRequest,
  ) {
    const { user } = req;
    return this.bidService.emit('deleteBid', { id, userId: user.id });
  }
}
