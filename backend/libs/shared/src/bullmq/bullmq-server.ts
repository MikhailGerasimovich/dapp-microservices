import { CustomTransportStrategy, Server } from '@nestjs/microservices';
import { Queue, Worker, Job } from 'bullmq';
import { Redis } from 'ioredis';

export interface BullMQOptions {
  connection: {
    host: string;
    port: number;
  };
  queueName: string;
}

export class BullMQServer extends Server implements CustomTransportStrategy {
  private queue: Queue;
  private worker: Worker;
  private redis: Redis;

  constructor(private readonly options: BullMQOptions) {
    super();
  }

  async listen(callback: () => void): Promise<void> {
    this.redis = new Redis({
      host: this.options.connection.host,
      port: this.options.connection.port,
      maxRetriesPerRequest: null,
    });

    this.queue = new Queue(this.options.queueName, {
      connection: this.redis,
    });

    this.worker = new Worker(
      this.options.queueName,
      async (job: Job) => {
        return await this.handleMessage(job);
      },
      {
        connection: {
          host: this.options.connection.host,
          port: this.options.connection.port,
        },
      },
    );

    this.worker.on('ready', () => {
      callback();
    });

    this.worker.on('error', (error) => {
      this.logger.error('BullMQ Worker Error:', error);
    });
  }

  async close(): Promise<void> {
    await this.worker?.close();
    await this.queue?.close();
    await this.redis?.quit();
  }

  on<EventKey extends string = string, EventCallback extends Function = Function>(
    event: EventKey,
    callback: EventCallback,
  ): any {
    return this;
  }

  unwrap(): any {
    return null;
  }

  private async handleMessage(job: Job): Promise<any> {
    const { pattern, data } = job.data;

    const handler = this.getHandlerByPattern(pattern);
    if (handler) {
      try {
        const result = await handler(data);
        return result;
      } catch (error) {
        this.logger.error(`Error handling pattern "${pattern}":`, error);
        throw error;
      }
    }

    const eventHandler = this.getHandlers().get(pattern);
    if (eventHandler) {
      try {
        await eventHandler(data);
        return { success: true };
      } catch (error) {
        this.logger.error(`Error handling event "${pattern}":`, error);
        throw error;
      }
    }

    this.logger.warn(`No handler found for pattern: ${pattern}`);
    return { error: `No handler found for pattern: ${pattern}` };
  }
}
