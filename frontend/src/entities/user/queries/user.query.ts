import { customAxios } from '@/shared';
import { useQuery } from '@tanstack/react-query';
import { type UserSchema } from '../schemas';

export function useUser() {
  return useQuery<UserSchema>({
    queryKey: ['user'],
    queryFn: async () => (await customAxios.get('/user/me')).data,
  });
}
