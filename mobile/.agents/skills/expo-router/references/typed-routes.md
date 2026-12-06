# Expo Router — Typed Routes Reference

## Route Definition Patterns

### Static routes
```
src/app/index.tsx          → "/"
src/app/walk.tsx           → "/walk"
src/app/schedule.tsx       → "/schedule"
```

### Dynamic segments
```
src/app/walk/detail/[id].tsx     → "/walk/detail/:id"
src/app/dog/[dogId]/edit.tsx     → "/dog/:dogId/edit"
```

### Optional segments
```
src/app/walk/detail/[id]?.tsx    → "/walk/detail" or "/walk/detail/:id"
```

### Catch-all / rest
```
src/app/[...slug].tsx            → matches anything under prefix
```

### Groups (layout-only, not in URL)
```
src/app/(tabs)/_layout.tsx       → "(tabs)" not in URL
src/app/(auth)/login.tsx         → "/login"
```

---

## TypeScript Typing

### Enable typed routes
```json
// tsconfig.json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

### useLocalSearchParams (auto-typed in v4+)
```tsx
import { useLocalSearchParams } from 'expo-router';

export default function WalkDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  // id: string
}
```

### Typed router.push
```tsx
import { router } from 'expo-router';

// With expo-router v4+, this is typed if routes match src/app/
router.push('/walk/detail/abc-123');

// Or use Href type
import { Href } from 'expo-router';
const href: Href = '/walk/detail/abc-123';
router.push(href);
```

### Typed Link
```tsx
import { Link } from 'expo-router';

<Link href="/walk/detail/abc-123">Open</Link>
```

---

## Layout Nesting

### Root layout (Stack)
```tsx
// src/app/_layout.tsx
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen 
        name="walk/track" 
        options={{ presentation: 'fullScreenModal' }} 
      />
      <Stack.Screen name="walk/detail/[id]" />
    </Stack>
  );
}
```

### Tab layout
```tsx
// src/app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="walk" options={{ title: 'Passeggiata' }} />
    </Tabs>
  );
}
```

### Modal / Sheet presentations
```tsx
<Stack.Screen 
  name="schedule/edit" 
  options={{ presentation: 'pageSheet' }} 
/>
<Stack.Screen 
  name="walk/track" 
  options={{ presentation: 'fullScreenModal' }} 
/>
```

---

## Navigation Methods

```tsx
import { router, useRouter } from 'expo-router';

const router = useRouter();

// Push (adds to history)
router.push('/walk/track');

// Replace (replaces current)
router.replace('/(tabs)');

// Back
router.back();

// Dismiss modal
router.dismiss();

// Dismiss all modals
router.dismissAll();

// Push with params
router.push('/walk/detail/abc-123');

// Push with query params
router.push({ pathname: '/schedule', params: { day: 'monday' } });
```

---

## Common Patterns

### Redirect guard
```tsx
import { redirect } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';

export default function ProtectedLayout() {
  const { user } = useAuth();
  if (!user) {
    redirect('/login');
  }
  return <Stack>{/* children */}</Stack>;
}
```

### Deep linking
```json
// app.json
{
  "expo": {
    "scheme": "walkmydog",
    "plugins": ["expo-router"]
  }
}
```
Handles `walkmydog://walk/detail/abc-123` automatically.

### Dynamic tab bar visibility
```tsx
// In screen
import { useTabs } from 'expo-router';

export default function WalkTrackScreen() {
  const tabs = useTabs();
  useEffect(() => {
    tabs.setOptions({ tabBarVisible: false });
    return () => tabs.setOptions({ tabBarVisible: true });
  }, []);
}
```

---

## Exported Types (expo-router v4+)

```ts
import type { Href, TabsScreenOptions } from 'expo-router';

// Href = typed route string
const myLink: Href = '/walk/detail/abc-123';

// For component props
interface Props {
  href: Href;
}
```

---

## Migration from React Navigation
| React Navigation | Expo Router |
|-----------------|-------------|
| `navigation.navigate('WalkDetail', { id })` | `router.push('/walk/detail/abc')` |
| `route.params.id` | `useLocalSearchParams<{id: string}>()` |
| `Stack.Navigator` | `<Stack>` in `_layout.tsx` |
| `Tab.Navigator` | `<Tabs>` in `(tabs)/_layout.tsx` |
| `linking` config | Automatic via `scheme` in `app.json` |