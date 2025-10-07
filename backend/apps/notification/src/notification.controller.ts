import { Controller } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { NotificationsDTO } from '@lib/shared';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @MessagePattern('getNotifications')
  async getNotifications(@Payload() userId: number): Promise<NotificationsDTO> {
    return this.notificationService.getNotifications(userId);
  }

  @MessagePattern('readNotifications')
  async readNotifications(@Payload() userId: number) {
    return this.notificationService.readNotifications(userId);
  }

  @MessagePattern('sendNotification')
  async sendNotification(
    @Payload() { userId, message }: { userId: number; message: string },
  ) {
    return this.notificationService.sendNotification(userId, message);
  }
}
