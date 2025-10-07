import { ClientProxyFactory } from '@nestjs/microservices';
import { BullMQClient } from './bullmq-client';

export function createBullMQClient(queueName: string) {
  const redisUrl = new URL(process.env.REDIS_URL ?? 'redis://localhost:6379');

  return ClientProxyFactory.create({
    customClass: BullMQClient,
    options: {
      connection: {
        host: redisUrl.hostname,
        port: parseInt(redisUrl.port) || 6379,
      },
      queueName,
    },
  });
}


