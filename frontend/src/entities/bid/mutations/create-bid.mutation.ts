import { customAxios } from '@/shared';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { CreateBidSchema } from '../schemas';
import type { AuctionSchema } from '../../auction/schemas';

export function useCreateBidMutation(
  auctionId: number,
  onSuccess?: () => void,
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateBidSchema): Promise<AuctionSchema> => {
      const response = await customAxios.post('bid', {
        auctionId,
        ...data,
      });
      return response.data;
    },
    onSuccess: (updatedAuction) => {
      queryClient.setQueryData(['auction', auctionId], updatedAuction);
      onSuccess?.();
    },
  });
}
