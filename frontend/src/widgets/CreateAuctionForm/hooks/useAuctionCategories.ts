import { useAuctionCategoriesQuery } from '@/entities';
import { categoryToOption } from '../utils';

export function useAuctionCategories() {
  const { data } = useAuctionCategoriesQuery();
  return data?.map(categoryToOption) ?? [];
}
