import { ClientProxy, ReadPacket, WritePacket } from '@nestjs/microservices';
import { Queue, QueueEvents } from 'bullmq';
import { Redis } from 'ioredis';

export interface BullMQClientOptions {
  connection: {
    host: string;
    port: number;
  };
  queueName: string;
}

export class BullMQClient extends ClientProxy {
  private queue: Queue;
  private queueEvents: QueueEvents;
  private redis: Redis;

  constructor(private readonly options: BullMQClientOptions) {
    super();
  }

  async connect(): Promise<any> {
    this.redis = new Redis({
      host: this.options.connection.host,
      port: this.options.connection.port,
      maxRetriesPerRequest: null,
    });

    this.queue = new Queue(this.options.queueName, {
      connection: this.redis,
    });

    this.queueEvents = new QueueEvents(this.options.queueName, {
      connection: {
        host: this.options.connection.host,
        port: this.options.connection.port,
      },
    });

    return Promise.resolve();
  }

  async close(): Promise<void> {
    await this.queueEvents?.close();
    await this.queue?.close();
    await this.redis?.quit();
  }

  unwrap(): any {
    return this.queue;
  }

  protected publish(
    packet: ReadPacket<any>,
    callback: (packet: WritePacket<any>) => void,
  ): () => void {
    const { pattern, data } = packet;
    const correlationId = this.generateId();

    this.queue
      .add(
        'message',
        {
          pattern,
          data,
          correlationId,
        },
        {
          removeOnComplete: true,
          removeOnFail: false,
        },
      )
      .then(async (job) => {
        try {
          const result = await job.waitUntilFinished(
            this.queueEvents,
            30000,
          );

          callback({
            response: result,
            isDisposed: true,
          });
        } catch (error) {
          callback({
            err: error,
            response: null,
            isDisposed: true,
          });
        }
      })
      .catch((error) => {
        callback({
          err: error,
          response: null,
          isDisposed: true,
        });
      });

    return () => {};
  }

  protected dispatchEvent(packet: ReadPacket<any>): Promise<any> {
    const { pattern, data } = packet;

    return this.queue.add(
      'event',
      {
        pattern,
        data,
      },
      {
        removeOnComplete: true,
        removeOnFail: false,
      },
    );
  }

  private generateId(): string {
    return (
      Date.now().toString(36) + Math.random().toString(36).substring(2, 15)
    );
  }
}
