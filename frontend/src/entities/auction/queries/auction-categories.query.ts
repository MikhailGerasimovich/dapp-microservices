import { customAxios } from '@/shared';
import { useQuery } from '@tanstack/react-query';

export function useAuctionCategoriesQuery() {
  return useQuery({
    queryKey: ['auction-categories'],
    queryFn: async () => {
      const {data} = await customAxios.get('/auction/categories');
      return data;
    },
  });
};
