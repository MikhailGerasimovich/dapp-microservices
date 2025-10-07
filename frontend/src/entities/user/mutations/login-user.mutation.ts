import { useMutation } from '@tanstack/react-query';
import type { LoginSchema } from '../schemas';
import { customAxios, useStorage } from '@/shared';

export function useLoginUserMutation({
  onSuccess,
  onError,
}: {
  onSuccess?: () => void;
  onError?: () => void;
}) {
  const { setItem } = useStorage();
  return useMutation({
    mutationFn: (data: LoginSchema) => {
      return customAxios.post('/auth/login', data);
    },
    onSuccess: (data) => {
      setItem('accessToken', data.data.accessToken);
      onSuccess?.();
    },
    onError: () => {
      onError?.();
    },
  });
}
