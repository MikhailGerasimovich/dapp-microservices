import {
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { UseGuards } from '@nestjs/common';
import { NotificationDTO, WsAuthGuard } from '@lib/shared';

@WebSocketGateway({
  namespace: 'notifications',
  cors: {
    origin: '*',
    credentials: true,
  },
})
@UseGuards(WsAuthGuard)
export class NotificationGateway {
  @WebSocketServer()
  server: Server;

  @SubscribeMessage('subscribeToNotifications')
  async handleSubscribeToNotifications(client: Socket) {
    const userId = await this.getUserId(client);
    void client.join(`user-${userId}`);
  }

  async sendNotification(userId: number, notification: NotificationDTO) {
    this.server.to(`user-${userId}`).emit('notification', notification);
  }

  private async getUserId(client: Socket) {
    if (client.data.user) {
      return client.data.user.id;
    }
  }
}
