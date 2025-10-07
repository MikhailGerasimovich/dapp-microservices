import { Inject, Injectable } from '@nestjs/common';
import {
  AuctionDTO,
  CategoryDTO,
  CreateAuctionDTO,
  MapperService,
  PrismaService,
} from '@lib/shared';
import { Cron, CronExpression } from '@nestjs/schedule';
import { Auction, Bid, User } from '@prisma/client';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AuctionService {
  constructor(
    private prisma: PrismaService,
    private mapperService: MapperService,
    @Inject('MINIO_SERVICE') private readonly minioService: ClientProxy,
    @Inject('NOTIFICATION_SERVICE')
    private readonly notificationService: ClientProxy,
  ) {}

  async createAuction(
    data: CreateAuctionDTO,
    authorId: number,
  ): Promise<AuctionDTO> {
    if (data.endDate < new Date()) {
      throw new RpcException({
        message: 'End date must be in the future',
        statusCode: 400,
      });
    }

    const { image, ...rest } = data;

    const imageUrl = await firstValueFrom(
      this.minioService.send('uploadFile', image),
    );

    const auctionData = {
      ...rest,
      imageUrl,
      authorId,
    };
    const auction = await this.prisma.auction.create({
      data: auctionData,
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
    return this.mapperService.toAuctionDTO(auction);
  }

  async getAllAuctions(): Promise<AuctionDTO[]> {
    const auctions = await this.prisma.auction.findMany({
      include: {
        category: true,
        author: true,
        winner: true,
        bids: {
          orderBy: {
            createdAt: 'desc',
          },
        },
      },
    });
    return auctions.map((auction) => this.mapperService.toAuctionDTO(auction));
  }

  async getAuction(id: number): Promise<AuctionDTO> {
    const auction = await this.prisma.auction.findUnique({
      where: { id },
      include: {
        category: true,
        author: true,
        bids: {
          where: {
            isDeleted: false,
          },
          orderBy: {
            createdAt: 'desc',
          },
        },
        winner: true,
      },
    });
    if (!auction) {
      throw new RpcException({
        message: 'Auction not found',
        statusCode: 404,
      });
    }
    return this.mapperService.toAuctionDTO(auction);
  }

  async getPopularAuctions(): Promise<AuctionDTO[]> {
    const auctions = await this.prisma.auction.findMany({
      where: {
        isActive: true,
      },
      include: {
        category: true,
        author: true,
        bids: {
          where: {
            isDeleted: false,
          },
          orderBy: {
            createdAt: 'desc',
          },
        },
      },
      orderBy: {
        bids: {
          _count: 'desc',
        },
      },
    });

    const auctionsWithLatestBid = auctions
      .map((auction) => ({
        ...auction,
        latestBidTime: auction.bids[0]?.createdAt || new Date(0),
      }))
      .sort((a, b) => b.latestBidTime.getTime() - a.latestBidTime.getTime())
      .slice(0, 3)
      .map(({ latestBidTime: _, ...auction }) => auction);

    return auctionsWithLatestBid.map((auction) =>
      this.mapperService.toAuctionDTO(auction),
    );
  }

  async getAuctionCategories(): Promise<CategoryDTO[]> {
    const categories = await this.prisma.auctionCategory.findMany();
    return categories.map((category) =>
      this.mapperService.toAuctionCategoryDTO(category),
    );
  }

  @Cron(CronExpression.EVERY_MINUTE)
  async handleExpiredAuctions() {
    const now = new Date();

    const expiredAuctions = await this.prisma.auction.findMany({
      where: {
        isActive: true,
        endDate: {
          lte: now,
        },
      },
      include: {
        author: true,
        bids: {
          where: {
            isDeleted: false,
          },
          orderBy: {
            createdAt: 'desc',
          },
          include: {
            user: true,
          },
        },
      },
    });

    for (const auction of expiredAuctions) {
      await this.endAuction(auction);
    }
  }

  private async endAuction(
    auction: Auction & { bids: (Bid & { user: User })[] },
  ) {
    const winningBid = auction.bids[0];

    await this.prisma.auction.update({
      where: { id: auction.id },
      data: { isActive: false, winnerId: winningBid.userId },
    });

    await firstValueFrom(
      this.notificationService.send('sendNotification', {
        userId: auction.authorId,
        message: `Your auction "${auction.name}" has ended. ${winningBid ? `Winning bid: $${winningBid.amount} by ${winningBid.user.firstName} ${winningBid.user.lastName || ''}` : 'No bids were placed.'}`,
      }),
    );
    await firstValueFrom(
      this.notificationService.send('sendNotification', {
        userId: auction.authorId,
        message: `Your auction "${auction.name}" has ended. ${winningBid ? `Winning bid: $${winningBid.amount} by ${winningBid.user.firstName} ${winningBid.user.lastName || ''}` : 'No bids were placed.'}`,
      }),
    );

    if (winningBid) {
      await firstValueFrom(
        this.notificationService.send('sendNotification', {
          userId: winningBid.userId,
          message: `Congratulations! You won the auction "${auction.name}" with a bid of $${winningBid.amount}. Please complete the payment to finalize your purchase.`,
        }),
      );
    }
  }

  async redeemAuction(auctionId: number) {
    await this.prisma.auction.update({
      where: { id: auctionId },
      data: { isRedeemed: true },
    });
  }
}
