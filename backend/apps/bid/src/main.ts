import { NestFactory } from '@nestjs/core';
import { BidModule } from './bid.module';
import { BullMQServer } from '@lib/shared';

async function bootstrap() {
  const redisUrl = new URL(process.env.REDIS_URL ?? 'redis://localhost:6379');

  const app = await NestFactory.createMicroservice(BidModule, {
    strategy: new BullMQServer({
      connection: {
        host: redisUrl.hostname,
        port: parseInt(redisUrl.port) || 6379,
      },
      queueName: 'bid',
    }),
  });

  await app.listen();
}
void bootstrap();
