import { NestFactory } from '@nestjs/core';
import { NotificationModule } from './notification.module';
import { BullMQServer } from '@lib/shared';

async function bootstrap() {
  const app = await NestFactory.create(NotificationModule);

  app.enableCors({
    origin: [
      'http://localhost:5173',
      'http://127.0.0.1:5173',
      'http://localhost:3000',
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  const redisUrl = new URL(process.env.REDIS_URL ?? 'redis://localhost:6379');

  app.connectMicroservice({
    strategy: new BullMQServer({
      connection: {
        host: redisUrl.hostname,
        port: parseInt(redisUrl.port) || 6379,
      },
      queueName: 'notification',
    }),
  });

  await app.startAllMicroservices();
  await app.listen(process.env.NOTIFICATION_PORT ?? 3002);
}
void bootstrap();
