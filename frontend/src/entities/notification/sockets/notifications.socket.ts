import { useSocket } from '@/shared';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useNotifications } from '../queries';
import { type NotificationsSchema } from '../schemas';

export function useNotificationsSocket() {
  const queryClient = useQueryClient();
  const { socket } = useSocket({
    namespace: 'notifications',
    service: 'notification',
  });
  const { data } = useNotifications();

  const { notifications, unreadCount } = data || {
    notifications: [],
    unreadCount: 0,
  };

  useEffect(() => {
    if (!socket) return;
    socket.connect();

    socket.emit('subscribeToNotifications');
    socket.on('notification', (data) => {
      queryClient.setQueryData(
        ['notifications'],
        (prev: NotificationsSchema) => ({
          notifications: [data, ...prev.notifications],
          unreadCount: prev.unreadCount + 1,
        }),
      );
    });

    return () => {
      socket.off('notification');
    };
  }, [socket, queryClient]);

  return { notifications, unreadCount };
}
