import { Module } from '@nestjs/common';
import { AuctionService } from './auction.service';
import { AuctionController } from './auction.controller';
import { MapperModule, PrismaModule, BullMQClient } from '@lib/shared';
import { ClientsModule } from '@nestjs/microservices';
import { ScheduleModule } from '@nestjs/schedule';

const getRedisConfig = () => {
  const redisUrl = new URL(process.env.REDIS_URL ?? 'redis://localhost:6379');
  return {
    host: redisUrl.hostname,
    port: parseInt(redisUrl.port) || 6379,
  };
};

@Module({
  providers: [AuctionService],
  controllers: [AuctionController],
  imports: [
    ScheduleModule.forRoot(),
    PrismaModule,
    ClientsModule.register([
      {
        name: 'NOTIFICATION_SERVICE',
        customClass: BullMQClient,
        options: {
          connection: getRedisConfig(),
          queueName: 'notification',
        },
      },
      {
        name: 'MINIO_SERVICE',
        customClass: BullMQClient,
        options: {
          connection: getRedisConfig(),
          queueName: 'minio',
        },
      },
    ]),
    MapperModule,
  ],
  exports: [AuctionService],
})
export class AuctionModule {}
