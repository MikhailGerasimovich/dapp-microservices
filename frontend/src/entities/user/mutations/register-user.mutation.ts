import { useMutation } from '@tanstack/react-query';
import type { RegistrationSchema } from '../schemas';
import { customAxios, useStorage } from '@/shared';

export function useRegisterUserMutation({ onSuccess }: { onSuccess?: () => void }) {
  const { setItem } = useStorage()
  return useMutation({
    mutationFn: (data: RegistrationSchema) => {
      return customAxios.post('/auth/register', data);
    },
    onSuccess: (data) => {
      setItem('accessToken', data.data.accessToken)
      onSuccess?.()
    }
  });
}