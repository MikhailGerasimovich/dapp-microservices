import { customAxios } from '@/shared';
import { useQuery } from '@tanstack/react-query';
import type { AuctionSchema } from 'src/entities/auction/schemas';

export function usePopularAuctionsQuery() {
  return useQuery<AuctionSchema[]>({
    queryKey: ['popular-auctions'],
    queryFn: async () => {
      const response = await customAxios.get('/auction/popular');
      return response.data;
    },
  });
}
