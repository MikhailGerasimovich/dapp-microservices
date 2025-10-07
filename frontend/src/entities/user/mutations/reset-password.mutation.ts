import { customAxios } from '@/shared';
import { useMutation } from '@tanstack/react-query';
import type { ResetPasswordSchema } from '../schemas';

export function useResetPasswordMutation({
  onSuccess,
}: {
  onSuccess: (data: number, variables: ResetPasswordSchema) => void;
}) {
  return useMutation({
    mutationFn: async (data: ResetPasswordSchema) => {
      const response = await customAxios.post('/auth/reset-password', data);
      return response.data;
    },
    onSuccess,
  });
}
