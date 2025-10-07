import { NestFactory } from '@nestjs/core';
import { UserModule } from './user.module';
import { BullMQServer } from '@lib/shared';

async function bootstrap() {
  const redisUrl = new URL(process.env.REDIS_URL ?? 'redis://localhost:6379');

  const app = await NestFactory.createMicroservice(UserModule, {
    strategy: new BullMQServer({
      connection: {
        host: redisUrl.hostname,
        port: parseInt(redisUrl.port) || 6379,
      },
      queueName: 'user',
    }),
  });

  await app.listen();
}
void bootstrap();
