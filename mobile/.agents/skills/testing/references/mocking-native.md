# Mocking Native Modules Reference

Mock riusabili per moduli Expo nativi. **Importa/estendi** questi nei test invece di riscriverli.

---

## expo-sqlite (API sincrone)

```ts
// __mocks__/expo-sqlite.ts
const mockDb = {
  execSync: jest.fn(),
  runSync: jest.fn(),
  getAllSync: jest.fn(() => []),
  getFirstSync: jest.fn(() => null),
  closeSync: jest.fn(),
};

export const openDatabaseSync = jest.fn(() => mockDb);
export const SQLiteDatabase = jest.fn();
```

**Uso nel test:**
```ts
import { openDatabaseSync } from 'expo-sqlite';

jest.mock('expo-sqlite', () => require('__mocks__/expo-sqlite'));

test('saveWalk inserts row', () => {
  const { saveWalk } = require('@/lib/db-operations');
  saveWalk({ ... });
  expect(openDatabaseSync).toHaveBeenCalledWith('walkmydog.db');
  expect(mockDb.runSync).toHaveBeenCalled();
});
```

---

## expo-location (watchPositionAsync)

```ts
// __mocks__/expo-location.ts
export const Accuracy = { Low: 1, Balanced: 2, High: 3, Best: 4, BestForNavigation: 5 };

export const requestForegroundPermissionsAsync = jest.fn().mockResolvedValue({ status: 'granted' });
export const requestBackgroundPermissionsAsync = jest.fn().mockResolvedValue({ status: 'granted' });
export const getForegroundPermissionsAsync = jest.fn().mockResolvedValue({ status: 'granted' });
export const getBackgroundPermissionsAsync = jest.fn().mockResolvedValue({ status: 'granted' });

export const watchPositionAsync = jest.fn(
  (_options: any, callback: (loc: LocationObject) => void) => {
    // Simula callback immediato con posizione fittizia
    const mockLocation = {
      coords: { latitude: 45.0, longitude: 9.0, accuracy: 5, altitude: 100, speed: 1.5 },
      timestamp: Date.now(),
    };
    setTimeout(() => callback(mockLocation), 0);
    return { remove: jest.fn() }; // subscription object
  }
);

export const stopLocationUpdatesAsync = jest.fn();
export const getCurrentPositionAsync = jest.fn().mockResolvedValue({
  coords: { latitude: 45.0, longitude: 9.0, accuracy: 5 },
  timestamp: Date.now(),
});

export type LocationObject = {
  coords: { latitude: number; longitude: number; accuracy: number; altitude: number; speed: number };
  timestamp: number;
};
```

**Uso nel test (hook tracking):**
```ts
jest.mock('expo-location', () => require('__mocks__/expo-location'));

import { renderHook, act, waitFor } from '@testing-library/react-native';
import { useWalkTracking } from '@/features/tracking/hooks/useWalkTracking';

test('startTracking calls watchPositionAsync', async () => {
  const { result } = renderHook(() => useWalkTracking());
  await act(async () => { await result.current.startTracking(); });
  expect(require('expo-location').watchPositionAsync).toHaveBeenCalled();
});
```

---

## expo-notifications

```ts
// __mocks__/expo-notifications.ts
export const scheduleNotificationAsync = jest.fn().mockResolvedValue('mock-notification-id');
export const cancelScheduledNotificationAsync = jest.fn();
export const cancelAllScheduledNotificationsAsync = jest.fn();
export const getPermissionsAsync = jest.fn().mockResolvedValue({ status: 'granted' });
export const requestPermissionsAsync = jest.fn().mockResolvedValue({ status: 'granted' });
export const setNotificationHandler = jest.fn();
export const AndroidNotificationChannel = jest.fn();
```

---

## expo-task-manager

```ts
// __mocks__/expo-task-manager.ts
export const defineTask = jest.fn();
export const isTaskRegisteredAsync = jest.fn().mockResolvedValue(false);
export const unregisterTaskAsync = jest.fn();
export const registerTaskAsync = jest.fn();
```

---

## expo-router (già in jest.setup.js)

```js
// In jest.setup.js
jest.mock('expo-router', () => ({
  useRouter: () => ({ push: jest.fn(), replace: jest.fn(), back: jest.fn() }),
  useLocalSearchParams: () => ({}),
  Link: ({ children, ...props }) => <TouchableOpacity {...props} testID="expo-router-link">{children}</TouchableOpacity>,
  Stack: ({ children }) => children,
  Tabs: ({ children }) => children,
}));
```

---

## Pattern: mock per test singolo vs globale

| Quando | Come |
|--------|------|
| Mock **sempre uguale** per tutta la suite | `jest.mock('modulo', ...)` in `jest.setup.js` o `__mocks__/` |
| Mock **diverso per test** (es. permission denied vs granted) | `jest.mock('modulo', ...)` **dentro** il file di test, prima degli `import` |

> ⚠️ `jest.mock` viene hoisted: mettilo **prima** di qualsiasi `import` che usa il modulo mockato.

---

## Creare `__mocks__/` (opzionale)

Per mock complessi usati in molti test, crea `mobile/src/__mocks__/expo-sqlite.ts` etc. e `jest.mock('expo-sqlite', () => require('@/__mocks__/expo-sqlite'))` in `jest.setup.js`.

Al momento i mock inline in `jest.setup.js` bastano; se la suite cresce, sposta in `__mocks__/` e aggiorna questo file.