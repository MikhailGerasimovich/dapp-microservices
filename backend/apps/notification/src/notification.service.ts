import { Injectable } from '@nestjs/common';
import { NotificationGateway } from './notification.gateway';
import { PrismaService, NotificationsDTO, MapperService } from '@lib/shared';

@Injectable()
export class NotificationService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notificationGateway: NotificationGateway,
    private readonly mapper: MapperService,
  ) {}

  async createNotification(userId: number, message: string) {
    return this.prisma.notification.create({
      data: {
        userId,
        message,
      },
    });
  }

  async sendNotification(userId: number, message: string) {
    const notification = await this.createNotification(userId, message);
    await this.notificationGateway.sendNotification(
      userId,
      this.mapper.toNotificationDTO(notification),
    );
  }

  async readNotifications(userId: number) {
    await this.prisma.notification.updateMany({
      where: { userId, isRead: false },
      data: { isRead: true },
    });
  }

  async getNotifications(userId: number): Promise<NotificationsDTO> {
    const notifications = await this.prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
    return {
      notifications: notifications.map((notification) =>
        this.mapper.toNotificationDTO(notification),
      ),
      unreadCount: notifications.filter((notification) => !notification.isRead)
        .length,
    };
  }
}
