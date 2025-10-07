import { ApiProperty } from '@nestjs/swagger';

export class NotificationDTO {
  @ApiProperty({ description: 'Notification id' })
  id: number;

  @ApiProperty({ description: 'Notification message' })
  message: string;

  @ApiProperty({ description: 'Notification createdAt' })
  createdAt: Date;

  @ApiProperty({ description: 'Notification isRead' })
  isRead: boolean;
}
