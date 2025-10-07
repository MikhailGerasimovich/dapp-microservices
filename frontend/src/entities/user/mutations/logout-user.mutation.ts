import { customAxios } from '@/shared';
import { useMutation } from '@tanstack/react-query';

export function useLogoutUserMutation({
  onSuccess,
}: {
  onSuccess?: () => void;
}) {
  return useMutation({
    mutationFn: () => customAxios.post('/auth/logout'),
    onSuccess: () => {
      onSuccess?.();
    },
  });
}
