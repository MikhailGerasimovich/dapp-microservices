import { Module } from '@nestjs/common';
import { AuthGuard } from './auth.guard';
import { WsAuthGuard } from './ws-auth.guard';
import { RefreshTokenGuard } from './refresh-token.guard';
import { MailerModule } from './mailer';
import { PrismaModule } from './prisma';
import { MapperModule } from './mapper';

@Module({
  imports: [MailerModule, PrismaModule, MapperModule],
  providers: [AuthGuard, WsAuthGuard, RefreshTokenGuard],
  exports: [
    AuthGuard,
    WsAuthGuard,
    RefreshTokenGuard,
    MailerModule,
    PrismaModule,
    MapperModule,
  ],
})
export class SharedModule {}
