import { Module } from '@nestjs/common';
import { ClientsModule } from '@nestjs/microservices';
import { GatewayController } from './gateway.controller';
import { GatewayService } from './gateway.service';
import { AuthController } from './auth.controller';
import { RefreshTokenGuard, BullMQClient } from '@lib/shared';
import { JwtModule } from '@nestjs/jwt';
import { UserController } from './user.controller';
import { AuctionController } from './auction.controller';
import { BidController } from './bid.controller';
import { WalletController } from './wallet.controller';
import { NotificationController } from './notification.controller';

const getRedisConfig = () => {
  const redisUrl = new URL(process.env.REDIS_URL ?? 'redis://localhost:6379');
  return {
    host: redisUrl.hostname,
    port: parseInt(redisUrl.port) || 6379,
  };
};

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'AUTH_SERVICE',
        customClass: BullMQClient,
        options: {
          connection: getRedisConfig(),
          queueName: 'auth',
        },
      },
      {
        name: 'BID_SERVICE',
        customClass: BullMQClient,
        options: {
          connection: getRedisConfig(),
          queueName: 'bid',
        },
      },
      {
        name: 'USER_SERVICE',
        customClass: BullMQClient,
        options: {
          connection: getRedisConfig(),
          queueName: 'user',
        },
      },
      {
        name: 'AUCTION_SERVICE',
        customClass: BullMQClient,
        options: {
          connection: getRedisConfig(),
          queueName: 'auction',
        },
      },
      {
        name: 'WALLET_SERVICE',
        customClass: BullMQClient,
        options: {
          connection: getRedisConfig(),
          queueName: 'wallet',
        },
      },
      {
        name: 'NOTIFICATION_SERVICE',
        customClass: BullMQClient,
        options: {
          connection: getRedisConfig(),
          queueName: 'notification',
        },
      },
    ]),
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET_KEY,
    }),
  ],
  controllers: [
    GatewayController,
    AuthController,
    UserController,
    AuctionController,
    BidController,
    WalletController,
    NotificationController,
  ],
  providers: [GatewayService, RefreshTokenGuard],
})
export class GatewayModule {}
