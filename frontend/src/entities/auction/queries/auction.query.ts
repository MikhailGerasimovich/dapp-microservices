import { customAxios } from '@/shared';
import { useQuery } from '@tanstack/react-query';
import {
  auctionResponseSchema,
  type AuctionSchema,
} from '@/entities';

export function useAuctionQuery(id: number) {
  return useQuery<AuctionSchema>({
    queryKey: ['auction', id],
    queryFn: async () => {
      const response = await customAxios.get(`/auction/${id}`);
      return auctionResponseSchema.parse(response.data);
    },
  });
}
