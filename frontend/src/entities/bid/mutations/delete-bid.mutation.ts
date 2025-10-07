import { customAxios } from '@/shared';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useDeleteBid({ auctionId }: { auctionId: number }) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      const response = await customAxios.delete(`bid/${id}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['auction', auctionId] });
    },
  });
}
