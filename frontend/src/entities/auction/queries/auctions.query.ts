import { useQuery } from '@tanstack/react-query';
import { type AuctionSchema } from '../schemas/auction.schema';
import { customAxios } from '@/shared';

export function useGetAuctionsQuery() {
  return useQuery<AuctionSchema[]>({
    queryKey: ['auctions'],
    queryFn: async () => {
      const { data } = await customAxios.get('/auction/all');
      return data;
    },
  });
}
