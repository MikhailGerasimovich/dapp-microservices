import { customAxios } from '@/shared';
import { useMutation } from '@tanstack/react-query';

export function useConnectWalletMutation() {
  return useMutation({
    mutationFn: async (walletAddress: string) => {
      customAxios.patch('/wallet/connect', { walletAddress });
    },
  });
}
