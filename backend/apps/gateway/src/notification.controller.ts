import { Controller, Inject, Patch, Req } from '@nestjs/common';
import { Get, UseGuards } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AuthenticatedRequest, NotificationsDTO, AuthGuard } from '@lib/shared';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@ApiBearerAuth('Bearer')
@UseGuards(AuthGuard)
@Controller('notifications')
export class NotificationController {
  constructor(
    @Inject('NOTIFICATION_SERVICE')
    private readonly notificationService: ClientProxy,
  ) {}

  @Get()
  async getNotifications(
    @Req() req: AuthenticatedRequest,
  ): Promise<NotificationsDTO> {
    return firstValueFrom(
      this.notificationService.send('getNotifications', req.user.id),
    );
  }

  @Patch('read')
  async readNotifications(@Req() req: AuthenticatedRequest) {
    return firstValueFrom(
      this.notificationService.emit('readNotifications', req.user.id),
    );
  }
}
