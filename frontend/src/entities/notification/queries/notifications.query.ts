import { customAxios } from '@/shared';
import { useQuery } from '@tanstack/react-query';
import { notificationsResponseSchema, type NotificationsResponseSchema } from '../schemas';

export function useNotifications() {
  return useQuery({
    queryKey: ['notifications'],
    queryFn: async () => {
      const response = await customAxios.get<NotificationsResponseSchema>(
        '/notifications',
      );
      return notificationsResponseSchema.parse(response.data);
    },
  });
}
