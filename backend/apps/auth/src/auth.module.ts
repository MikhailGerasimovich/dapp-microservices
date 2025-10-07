import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtModule } from '@nestjs/jwt';
import { ClientsModule } from '@nestjs/microservices';
import { MailerModule, BullMQClient } from '@lib/shared';

const getRedisConfig = () => {
  const redisUrl = new URL(process.env.REDIS_URL ?? 'redis://localhost:6379');
  return {
    host: redisUrl.hostname,
    port: parseInt(redisUrl.port) || 6379,
  };
};

@Module({
  imports: [
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET_KEY,
    }),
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
    MailerModule,
  ],
  controllers: [AuthController],
  providers: [AuthService],
  exports: [AuthService],
})
export class AuthModule {}
