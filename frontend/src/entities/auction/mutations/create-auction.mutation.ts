import { customAxios } from '@/shared';
import { type CreateAuctionSchema } from '../schemas';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useCreateAuctionMutation({
  onSuccess,
}: {
  onSuccess?: () => void;
}) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateAuctionSchema) => {
      const formData = new FormData();
      
      if (data.image && data.image[0]) {
        formData.append('image', data.image[0]);
      }
      
      formData.append('name', data.name);
      formData.append('description', data.description ?? '');
      formData.append('categoryId', data.categoryId.toString());
      formData.append('step', data.step.toString());
      formData.append('startPrice', data.startPrice?.toString() ?? '0');
      formData.append('endDate', data.endDate.toISOString());

      return customAxios.post('/auction', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['auctions'] });
      onSuccess?.();
    },
  });
}
