import { useMutation, useQueryClient } from '@tanstack/react-query';
import { customAxios } from '@/shared';
import { useSendTransaction, useWaitForTransactionReceipt } from 'wagmi';
import { useEffect } from 'react';

export function useRedeemAuctionMutation(id: number) {
  const { sendTransaction, data: hash } = useSendTransaction();
  const { isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const queryClient = useQueryClient();

  const { mutate: redeem } = useMutation({
    mutationFn: (id: number) =>
      customAxios.post(`/auction/${id}/redeem`).then((res) => res.data),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['auction', id] });
    },
  });

  useEffect(() => {
    if (isSuccess && hash) {
      redeem(id);
    }
  }, [isSuccess, hash, redeem, id]);

  return {
    sendTransaction,
  };
}
