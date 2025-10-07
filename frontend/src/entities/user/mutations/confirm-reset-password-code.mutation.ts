import { customAxios } from '@/shared';
import { useMutation } from '@tanstack/react-query';
import type { ConfirmResetPasswordCodeSchema } from '../schemas';

export function useConfirmResetPasswordCodeMutation({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  return useMutation({
    mutationFn: async (data: ConfirmResetPasswordCodeSchema) => {
      const response = await customAxios.post('/auth/confirm-reset-code', data);
      return response.data;
    },
    onSuccess,
  });
}
