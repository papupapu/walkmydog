import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getWalks,
  getWalkById,
  getWalksByDogId,
  getTotalStats,
  getWeeklyStats,
  getLastWalk,
  saveWalk,
} from '@/lib/db-operations';
import type { Walk } from '@/lib/db-operations';

export const walkKeys = {
  all: ['walks'] as const,
  list: (limit?: number, offset?: number) => ['walks', 'list', limit, offset] as const,
  detail: (id: string) => ['walks', id] as const,
  byDog: (dogId: string) => ['walks', 'dog', dogId] as const,
  stats: ['walks', 'stats'] as const,
  weeklyStats: ['walks', 'weeklyStats'] as const,
  lastWalk: ['walks', 'last'] as const,
};

export function useWalks(limit = 50, offset = 0) {
  return useQuery({
    queryKey: walkKeys.list(limit, offset),
    queryFn: () => getWalks(limit, offset),
    staleTime: 1000 * 60 * 5,
  });
}

export function useWalk(id: string) {
  return useQuery({
    queryKey: walkKeys.detail(id),
    queryFn: () => getWalkById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });
}

export function useWalksByDog(dogId: string) {
  return useQuery({
    queryKey: walkKeys.byDog(dogId),
    queryFn: () => getWalksByDogId(dogId),
    enabled: !!dogId,
    staleTime: 1000 * 60 * 5,
  });
}

export function useTotalStats() {
  return useQuery({
    queryKey: walkKeys.stats,
    queryFn: getTotalStats,
    staleTime: 1000 * 60 * 5,
  });
}

export function useWeeklyStats() {
  return useQuery({
    queryKey: walkKeys.weeklyStats,
    queryFn: getWeeklyStats,
    staleTime: 1000 * 60 * 5,
  });
}

export function useLastWalk() {
  return useQuery({
    queryKey: walkKeys.lastWalk,
    queryFn: getLastWalk,
    staleTime: 1000 * 60 * 5,
  });
}

export function useSaveWalk() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (walk: Omit<Walk, 'id' | 'createdAt'>) => Promise.resolve(saveWalk(walk)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: walkKeys.all });
      queryClient.invalidateQueries({ queryKey: walkKeys.stats });
      queryClient.invalidateQueries({ queryKey: walkKeys.weeklyStats });
      queryClient.invalidateQueries({ queryKey: walkKeys.lastWalk });
    },
  });
}