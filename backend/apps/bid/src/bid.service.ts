import { PrismaService } from '@lib/shared';
import {
  BadRequestException,
  HttpStatus,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateBidDTO, MapperService } from '@lib/shared';
import { Bid } from '@prisma/client';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class BidService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: MapperService,
    @Inject('NOTIFICATION_SERVICE')
    private readonly notificationService: ClientProxy,
  ) {}

  async findOne(id: number): Promise<Bid | null> {
    return this.prisma.bid.findUnique({
      where: { id },
      include: {
        auction: true,
      },
    });
  }

  async createBid(data: CreateBidDTO, userId: number) {
    const auction = await this.prisma.auction.findUnique({
      where: { id: data.auctionId },
      include: {
        bids: {
          orderBy: {
            createdAt: 'desc',
          },
        },
      },
    });

    if (!auction) {
      throw new NotFoundException('Auction not found');
    }

    const { step, bids, endDate, startPrice, isActive, authorId } = auction;

    if (!isActive) {
      throw new RpcException({
        statusCode: HttpStatus.BAD_REQUEST,
        message: 'Auction has ended',
      });
    }

    const currentBidAmount = bids.at(0)?.amount ?? startPrice;
    const currentMinBid = step + currentBidAmount;

    const rules: [boolean, string][] = [
      [endDate < new Date(), 'Auction has ended'],
      [
        data.amount < currentMinBid,
        `Bid must be greater or equal to ${currentMinBid}`,
      ],
    ];

    for (const [condition, message] of rules) {
      if (condition) throw new BadRequestException(message);
    }

    await this.prisma.bid.create({
      data: {
        ...data,
        userId,
      },
    });

    const updatedAuction = await this.prisma.auction.findUnique({
      where: { id: data.auctionId },
      include: {
        category: true,
        author: true,
        bids: {
          orderBy: {
            createdAt: 'desc',
          },
        },
      },
    });

    await firstValueFrom(
      this.notificationService.emit('sendNotification', {
        userId: authorId,
        message: `Your auction has a new bid`,
      }),
    );

    if (!updatedAuction) {
      throw new NotFoundException('Auction not found after bid creation');
    }

    return this.mapper.toAuctionDTO(updatedAuction);
  }

  async deleteBid(id: number, userId: number) {
    const bid = await this.prisma.bid.findUnique({
      where: { id },
    });

    if (!bid) {
      throw new RpcException({
        statusCode: HttpStatus.NOT_FOUND,
        message: 'Bid not found',
      });
    }

    if (bid.userId !== userId) {
      throw new RpcException({
        statusCode: HttpStatus.FORBIDDEN,
        message: 'You are not allowed to delete this bid',
      });
    }

    await this.prisma.bid.update({
      where: { id },
      data: {
        isDeleted: true,
      },
    });
  }
}
