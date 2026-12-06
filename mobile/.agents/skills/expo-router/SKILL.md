# Skill: expo-router

**Use when:** tocchi routing, navigation, route params, typed routes, tabs/stack layout, deep linking, redirect.

## Quick reference
- Routes in `src/app/` — every file = screen, `_layout.tsx` = navigator
- Import `router`, `Link`, `useLocalSearchParams`, `useSegments` from `expo-router`
- `expo-router/entry` as `main` in `package.json`

## Typed routes (recommended)
```ts
// src/app/_layout.tsx
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="walk/track" options={{ presentation: 'fullScreenModal' }} />
      <Stack.Screen name="walk/detail/[id]" />
    </Stack>
  );
}
```

```ts
// Usage with typed routes
import { router } from 'expo-router';
router.push('/walk/detail/abc-123'); // typed if using expo-router v3+
```

## Tabs
```tsx
// src/app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ... }} />
      <Tabs.Screen name="walk" options={{ ... }} />
    </Tabs>
  );
}
```

## Params
```tsx
// src/app/walk/detail/[id].tsx
import { useLocalSearchParams } from 'expo-router';

export default function WalkDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  // id is typed as string
}
```

## Redirect / Guards
```tsx
// In _layout.tsx
import { redirect } from 'expo-router';

if (!authenticated) {
  redirect('/login');
}
```

## Common pitfalls
- Don't put non-route code (components, hooks, lib) inside `src/app/`
- Use `href` on `<Link>`, not `to`
- `router.push()` vs `router.replace()` — replace for auth flows
- Dynamic routes: `[param]` folder or `[param].tsx` file
- Catch-all: `[...slug]`

## References
- `references/typed-routes.md` — typed routes, params, layouts
- Expo Router docs: https://docs.expo.dev/router/introduction/