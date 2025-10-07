import { customAxios } from '@/shared';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useReadNotifications() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      await customAxios.patch('/notifications/read');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
}