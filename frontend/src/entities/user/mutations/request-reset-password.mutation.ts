import { customAxios } from '@/shared';
import { useMutation } from '@tanstack/react-query';
import type { RequestResetPasswordSchema } from '../schemas';

export function useRequestResetPasswordMutation({
  onSuccess,
}: {
  onSuccess: (data: number, variables: RequestResetPasswordSchema) => void;
}) {
  return useMutation({
    mutationFn: async ({ email }: RequestResetPasswordSchema) => {
      const response = await customAxios.post('/auth/request-reset-password', {
        email,
      });
      return response.status;
    },
    onSuccess,
  });
}
