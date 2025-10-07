import { ApiProperty } from '@nestjs/swagger';
import { NotificationDTO } from './notification.dto';

export class NotificationsDTO {
  @ApiProperty({ description: 'Notifications' })
  notifications: NotificationDTO[];

  @ApiProperty({ description: 'Unread count' })
  unreadCount: number;
}
