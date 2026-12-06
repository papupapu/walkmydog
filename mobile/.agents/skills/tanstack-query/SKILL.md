# Skill: tanstack-query

**Use when:** fetching/caching server state, mutations, optimistic updates, pagination, prefetching, infinite query, persistence.

## Quick reference
- `@tanstack/react-query` v5 + `@tanstack/react-query-persist-client` + `@tanstack/query-async-storage-persister`
- Provider in `src/components/providers.tsx`
- Query keys strutturate: `['walks', { dogId, page }]`
- `staleTime: 5min`, `gcTime: 24h`, `retry: 1`

## Query Keys (convention)
```ts
// src/features/walks/queries.ts
export const walkKeys = {
  all: ['walks'] as const,
  lists: () => [...walkKeys.all, 'list'] as const,
  list: (filters: WalkFilters) => [...walkKeys.lists(), filters] as const,
  details: () => [...walkKeys.all, 'detail'] as const,
  detail: (id: string) => [...walkKeys.details(), id] as const,
  stats: (dogId: string, period: Period) => ['walks', 'stats', dogId, period] as const,
};
```

## Fetching da SQLite (offline-first)
```tsx
import { useQuery } from '@tanstack/react-query';
import { getWalks } from '@/lib/db-operations';

export function useWalks(filters: WalkFilters) {
  return useQuery({
    queryKey: walkKeys.list(filters),
    queryFn: () => getWalks(filters),
    staleTime: 1000 * 60 * 5,
  });
}
```

## Mutations + Optimistic Updates
```tsx
import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useCreateWalk() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (walk: Omit<Walk, 'id'>) => saveWalk(walk),
    onMutate: async (newWalk) => {
      await qc.cancelQueries({ queryKey: walkKeys.lists() });
      const previous = qc.getQueryData(walkKeys.lists());
      qc.setQueryData(walkKeys.lists(), (old) => [...old, { ...newWalk, id: 'temp' }]);
      return { previous };
    },
    onError: (err, vars, ctx) => qc.setQueryData(walkKeys.lists(), ctx?.previous),
    onSettled: () => qc.invalidateQueries({ queryKey: walkKeys.lists() }),
  });
}
```

## Persistence (AsyncStorage)
```tsx
// In providers.tsx
const persister = createAsyncStoragePersister({ storage: AsyncStorage });
<PersistQueryClientProvider client={queryClient} persister={persister} maxAge={7 days} />
```

## References
- `references/sqlite-queries.md` — query keys, SQLite integration, invalidation patterns
- TanStack Query v5 docs: https://tanstack.com/query/v5