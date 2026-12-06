# TanStack Query — SQLite Queries Reference

## Query Key Factory

```ts
// src/features/walks/queries.ts
export const walkKeys = {
  all: ['walks'] as const,
  lists: () => [...walkKeys.all, 'list'] as const,
  list: (filters: WalkFilters) => [...walkKeys.lists(), filters] as const,
  details: () => [...walkKeys.all, 'detail'] as const,
  detail: (id: string) => [...walkKeys.details(), id] as const,
  stats: (dogId: string, period: Period) => ['walks', 'stats', dogId, period] as const,
  reminders: () => ['reminders'] as const,
  dogs: () => ['dogs'] as const,
} as const;
```

## Fetching Walks (SQLite sincrono)

```tsx
import { useQuery } from '@tanstack/react-query';
import { getWalks, getWalkById, getWalksByDogId } from '@/lib/db-operations';
import { walkKeys } from './queries';

export function useWalks(filters: WalkFilters = {}) {
  return useQuery({
    queryKey: walkKeys.list(filters),
    queryFn: () => getWalks(filters.limit, filters.offset),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 60 * 24,
  });
}

export function useWalk(id: string) {
  return useQuery({
    queryKey: walkKeys.detail(id),
    queryFn: () => getWalkById(id),
    enabled: !!id,
  });
}

export function useDogWalks(dogId: string) {
  return useQuery({
    queryKey: walkKeys.list({ dogId }),
    queryFn: () => getWalksByDogId(dogId),
    enabled: !!dogId,
  });
}
```

## Stats Aggregation

```tsx
import { getTotalStats, getWeeklyStats } from '@/lib/db-operations';

export function useTotalStats() {
  return useQuery({
    queryKey: ['walks', 'stats', 'total'],
    queryFn: getTotalStats,
    staleTime: 1000 * 60 * 10,
  });
}

export function useWeeklyStats() {
  return useQuery({
    queryKey: ['walks', 'stats', 'weekly'],
    queryFn: getWeeklyStats,
  });
}
```

---

## Mutations

### Create Walk
```tsx
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { saveWalk } from '@/lib/db-operations';
import { walkKeys } from './queries';

export function useCreateWalk() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (walk: Omit<Walk, 'id'>) => saveWalk(walk),
    onMutate: async (newWalk) => {
      await qc.cancelQueries({ queryKey: walkKeys.lists() });
      const previous = qc.getQueryData(walkKeys.lists());
      qc.setQueryData(walkKeys.lists(), (old: Walk[] = []) => [
        { ...newWalk, id: `temp-${Date.now()}` },
        ...old,
      ]);
      return { previous };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.previous) qc.setQueryData(walkKeys.lists(), ctx.previous);
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: walkKeys.lists() });
      qc.invalidateQueries({ queryKey: ['walks', 'stats'] });
    },
  });
}
```

### Update Walk
```tsx
export function useUpdateWalk() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Walk> }) => 
      updateWalk(id, data),
    onMutate: async ({ id, data }) => {
      await qc.cancelQueries({ queryKey: walkKeys.detail(id) });
      const previous = qc.getQueryData(walkKeys.detail(id));
      qc.setQueryData(walkKeys.detail(id), (old: Walk) => ({ ...old, ...data }));
      return { previous };
    },
    onError: (_err, { id }, ctx) => {
      if (ctx?.previous) qc.setQueryData(walkKeys.detail(id), ctx.previous);
    },
    onSettled: (_err, { id }) => {
      qc.invalidateQueries({ queryKey: walkKeys.detail(id) });
      qc.invalidateQueries({ queryKey: walkKeys.lists() });
    },
  });
}
```

### Delete Walk
```tsx
export function useDeleteWalk() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteWalk(id),
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: walkKeys.lists() });
      const previous = qc.getQueryData(walkKeys.lists());
      qc.setQueryData(walkKeys.lists(), (old: Walk[] = []) => 
        old.filter(w => w.id !== id)
      );
      return { previous };
    },
    onError: (_err, _id, ctx) => {
      if (ctx?.previous) qc.setQueryData(walkKeys.lists(), ctx.previous);
    },
    onSettled: () => qc.invalidateQueries({ queryKey: walkKeys.lists() }),
  });
}
```

---

## Reminders Queries

```tsx
import { getReminders, saveReminder, deleteReminder } from '@/lib/db-operations';

export function useReminders() {
  return useQuery({
    queryKey: ['reminders'],
    queryFn: getReminders,
  });
}

export function useCreateReminder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (r: Omit<Reminder, 'id'>) => saveReminder(r),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['reminders'] }),
  });
}
```

---

## Dogs Queries

```tsx
import { getDogs, getDogById, upsertDog } from '@/lib/db-operations';

export function useDogs() {
  return useQuery({
    queryKey: ['dogs'],
    queryFn: getDogs,
  });
}

export function useDog(id: string) {
  return useQuery({
    queryKey: ['dogs', id],
    queryFn: () => getDogById(id),
    enabled: !!id,
  });
}

export function useUpdateDog() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (dog: Dog) => upsertDog(dog),
    onSuccess: (_, dog) => {
      qc.setQueryData(['dogs', dog.id], dog);
      qc.invalidateQueries({ queryKey: ['dogs'] });
    },
  });
}
```

---

## Invalidation Patterns

```tsx
// Invalidate all walks queries
qc.invalidateQueries({ queryKey: ['walks'] });

// Invalidate specific list
qc.invalidateQueries({ queryKey: walkKeys.list({ limit: 50 }) });

// Invalidate stats
qc.invalidateQueries({ queryKey: ['walks', 'stats'] });

// Invalidate everything (logout, sync)
qc.clear();
```

---

## Persistence Config (già in providers.tsx)

```tsx
const persister = createAsyncStoragePersister({
  storage: AsyncStorage,
  maxAge: 1000 * 60 * 60 * 24 * 7, // 7 giorni
});

<PersistQueryClientProvider
  client={queryClient}
  persister={persister}
  maxAge={1000 * 60 * 60 * 24 * 7}
/>
```

---

## Common Pitfalls

| Problema | Soluzione |
|----------|-----------|
| Query non si aggiorna dopo mutazione | `invalidateQueries` corretto + `onMutate`/`onSettled` |
| Dati stale dopo sync | `maxAge` nel persister + `staleTime` appropriato |
| Troppi re-render | `select` per estrarre solo campi necessari |
| Race condition su mutazioni concorrenti | `cancelQueries` in `onMutate` |