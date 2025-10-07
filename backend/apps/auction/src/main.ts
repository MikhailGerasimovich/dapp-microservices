import { NestFactory } from '@nestjs/core';
import { AuctionModule } from './auction.module';
import { BullMQServer } from '@lib/shared';

async function bootstrap() {
  const app = await NestFactory.create(AuctionModule);

  const redisUrl = new URL(process.env.REDIS_URL ?? 'redis://localhost:6379');

  app.connectMicroservice({
    strategy: new BullMQServer({
      connection: {
        host: redisUrl.hostname,
        port: parseInt(redisUrl.port) || 6379,
      },
      queueName: 'auction',
    }),
  });

  await app.startAllMicroservices();
  await app.listen(3001, '127.0.0.1');
}
void bootstrap();
