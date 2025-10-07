import { useMutation } from '@tanstack/react-query';
import { customAxios } from '@/shared';

export function useDisconnectWalletMutation() {
  return useMutation({
    mutationFn: async () => {
      customAxios.patch('/wallet/disconnect');
    },
  });
}
