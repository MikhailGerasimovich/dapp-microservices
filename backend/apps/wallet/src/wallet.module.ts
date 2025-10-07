import { Module } from '@nestjs/common';
import { WalletController } from './wallet.controller';
import { WalletService } from './wallet.service';
import { MapperModule, BullMQClient } from '@lib/shared';
import { ClientsModule } from '@nestjs/microservices';

const getRedisConfig = () => {
  const redisUrl = new URL(process.env.REDIS_URL ?? 'redis://localhost:6379');
  return {
    host: redisUrl.hostname,
    port: parseInt(redisUrl.port) || 6379,
  };
};

@Module({
  imports: [
    MapperModule,
    ClientsModule.register([
      {
        name: 'USER_SERVICE',
        customClass: BullMQClient,
        options: {
          connection: getRedisConfig(),
          queueName: 'user',
        },
      },
    ]),
  ],
  controllers: [WalletController],
  providers: [WalletService],
})
export class WalletModule {}
