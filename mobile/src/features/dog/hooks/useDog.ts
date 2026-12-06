import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getDogById, getDogs, upsertDog } from '@/lib/db-operations';
import type { Dog } from '@/lib/db-operations';

export const dogKeys = {
  all: ['dogs'] as const,
  detail: (id: string) => ['dogs', id] as const,
};

export function useDog(id: string = 'default') {
  return useQuery({
    queryKey: dogKeys.detail(id),
    queryFn: () => getDogById(id),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useDogs() {
  return useQuery({
    queryKey: dogKeys.all,
    queryFn: getDogs,
    staleTime: 1000 * 60 * 5,
  });
}

export function useUpsertDog() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dog: Omit<Dog, 'createdAt'> & { createdAt?: string }) => Promise.resolve(upsertDog(dog)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: dogKeys.all });
    },
  });
}