import {
  AuctionDTO,
  BidDTO,
  CategoryDTO,
  NotificationDTO,
  UserDTO,
} from '../dto';
import {
  Auction,
  AuctionCategory,
  Bid,
  Notification,
  User,
} from '@prisma/client';
import { Injectable } from '@nestjs/common';

@Injectable()
export class MapperService {
  constructor() {}

  toAuctionDTO(
    auction: Auction & {
      category: AuctionCategory;
      author: User;
      bids: Bid[];
      winner?: User | null;
    },
  ): AuctionDTO {
    return {
      id: auction.id,
      name: auction.name,
      description: auction.description,
      category: auction.category,
      currentBid:
        auction.bids.length > 0 ? this.toBidDTO(auction.bids.at(0)!) : null,
      startPrice: auction.startPrice,
      author: this.toUserDTO(auction.author),
      endDate: auction.endDate,
      step: auction.step,
      imageUrl: auction.imageUrl,
      isActive: auction.isActive,
      winner: auction.winner ? this.toUserDTO(auction.winner) : null,
      isRedeemed: auction.isRedeemed,
    };
  }

  toUserDTO(user: User): UserDTO {
    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      dateOfBirth: user.dateOfBirth,
      country: user.country,
      gender: user.gender,
      walletAddress: user.walletAddress,
    };
  }

  toBidDTO(bid: Bid): BidDTO {
    return {
      id: bid.id,
      amount: bid.amount,
      userId: bid.userId,
    };
  }

  toAuctionCategoryDTO(category: AuctionCategory): CategoryDTO {
    const { id, name } = category;
    return {
      id,
      name,
    };
  }

  toNotificationDTO(notification: Notification): NotificationDTO {
    return {
      id: notification.id,
      message: notification.message,
      createdAt: notification.createdAt,
      isRead: notification.isRead,
    };
  }
}
