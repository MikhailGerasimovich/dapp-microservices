import { Module } from '@nestjs/common';
import { BidController } from './bid.controller';
import { BidService } from './bid.service';
import { ClientsModule } from '@nestjs/microservices';
import { MapperModule, PrismaModule, BullMQClient } from '@lib/shared';

const getRedisConfig = () => {
  const redisUrl = new URL(process.env.REDIS_URL ?? 'redis://localhost:6379');
  return {
    host: redisUrl.hostname,
    port: parseInt(redisUrl.port) || 6379,
  };
};

@Module({
  controllers: [BidController],
  providers: [BidService],
  imports: [
    PrismaModule,
    MapperModule,
    ClientsModule.register([
      {
        name: 'MAPPER_SERVICE',
        customClass: BullMQClient,
        options: {
          connection: getRedisConfig(),
          queueName: 'mapper',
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
  ],
  exports: [BidService],
})
export class BidModule {}
