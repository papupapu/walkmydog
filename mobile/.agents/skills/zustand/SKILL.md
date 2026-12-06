# Skill: zustand

**Use when:** stato client globale, store persistito, slice per feature, devtools, scoped store per feature.

## Quick reference
- `zustand` v5 + `immer` middleware per updates immutabili
- Store in `src/features/<feature>/store.ts` (scoped per feature)
- Persistenza via `persist` middleware + AsyncStorage
- Devtools in development

## Store pattern per feature
```ts
// src/features/tracking/store.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { immer } from 'zustand/middleware/immer';

interface TrackingState {
  isTracking: boolean;
  isPaused: boolean;
  startTime: number | null;
  pausedDuration: number;
  setTracking: (v: boolean) => void;
  setPaused: (v: boolean) => void;
  setStartTime: (t: number | null) => void;
  addPausedDuration: (ms: number) => void;
  reset: () => void;
}

export const useTrackingStore = create<TrackingState>()(
  persist(
    immer((set) => ({
      isTracking: false,
      isPaused: false,
      startTime: null,
      pausedDuration: 0,
      setTracking: (v) => set({ isTracking: v }),
      setPaused: (v) => set({ isPaused: v }),
      setStartTime: (t) => set({ startTime: t }),
      addPausedDuration: (ms) => set((s) => { s.pausedDuration += ms; }),
      reset: () => set({ isTracking: false, isPaused: false, startTime: null, pausedDuration: 0 }),
    })),
    {
      name: 'tracking-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ 
        // non persistiamo stato transitorio
        // se serve persistere pausedDuration per recupero kill app:
        pausedDuration: state.pausedDuration,
        startTime: state.startTime,
      }),
    }
  )
);
```

## Usage in component
```tsx
import { useTrackingStore } from '@/features/tracking/store';

export function WalkScreen() {
  const { isTracking, isPaused, startTracking, pauseTracking, resumeTracking } = useTrackingStore();
  
  // ...
}
```

## Devtools (development)
```ts
import { devtools } from 'zustand/middleware';

create(
  devtools(
    persist(immer(...), { name: 'store' }),
    { name: 'TrackingStore', enabled: __DEV__ }
  )
);
```

## Multiple stores (scoped per feature)
- `src/features/tracking/store.ts` — sessione tracking attiva
- `src/features/walks/store.ts` — filtri storico, cache locale
- `src/features/schedule/store.ts` — reminder attivi
- `src/features/dog/store.ts` — profilo cane corrente

## References
- Zustand v5 docs: https://github.com/pmndrs/zustand
- Immer middleware: https://github.com/pmndrs/zustand/tree/main/packages/middleware/immer