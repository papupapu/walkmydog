# CODEMAP — WalkMyDog

Paths relative to `mobile/`. **Hint, not proof**: open the file before stating values or that something is missing. Rules and constraints: `AGENTS.md`. Feature folders are documented by their own `CLAUDE.md` (to be added when a feature grows).

---

## mobile — Expo 58 (React Native 0.88, React 19.3)

### Entry points

| Path | Role |
|------|------|
| `app.json` | Expo config (name, scheme, plugins, updates) |
| `babel.config.js` | Babel config: `babel-preset-expo` (jsxImportSource `nativewind`) + plugin `nativewind/babel` (className → styles) |
| `src/app/_layout.tsx` | Root layout (providers, SafeLayout, stack, tabs) |
| `src/app/(tabs)/_layout.tsx` | Bottom tabs navigator |
| `src/app/(tabs)/index.tsx` | Home screen (route `/`) |
| `src/app/(tabs)/walk.tsx` | Walk tracking screen (route `/walk`) |
| `src/app/(tabs)/schedule.tsx` | Schedule/reminders screen (route `/schedule`) |
| `src/app/(tabs)/history.tsx` | History screen (route `/history`) |
| `src/app/(tabs)/stats.tsx` | Statistics screen (route `/stats`) |
| `src/app/dog.tsx` | Dog profile/settings screen (route `/dog`) |
| `src/app/dog/edit.tsx` | Dog edit screen (route `/dog/edit`) |
| `src/app/walk/track.tsx` | Active tracking screen (route `/walk/track`) |

### UI primitives & theming

| Path | Role |
|------|------|
| `src/components/providers.tsx` | QueryClient + persistence provider (devtools TanStack Query rimosso del tutto) |
| `src/components/ui/` | Reusable UI components (cards, buttons, settings) |
| `src/components/map/` | Map components (placeholder, OSM integration) |
| `src/components/tracking/` | Tracking controls, metrics display |
| `global.css` | Global CSS (Tailwind directives, design tokens) — importato in `src/app/_layout.tsx` |
| `src/constants/theme.ts` | Legacy theme constants — **to deprecate** |
| `src/hooks/use-color-scheme.ts` | Color scheme hook (NativeWind compatible) |

### Key UI Components (new in M0)
| Path | Role |
|------|------|
| `src/components/ui/DogProfileCard.tsx` | Dog profile display/edit |
| `src/components/ui/NextWalkCard.tsx` | Next scheduled walk display |
| `src/components/ui/TodaySummaryCard.tsx` | Today's stats summary |
| `src/components/ui/LastActivityCard.tsx` | Last walk summary |
| `src/components/ui/StartWalkButton.tsx` | Primary CTA button |
| `src/components/ui/WalkMetrics.tsx` | Live tracking metrics |
| `src/components/ui/WalkControls.tsx` | Start/pause/end tracking controls |
| `src/components/ui/ScheduleItem.tsx` | Reminder list item |
| `src/components/ui/AddScheduleButton.tsx` | Add reminder button |
| `src/components/ui/HistoryItem.tsx` | History list item |
| `src/components/ui/StatCard.tsx` | Statistics card |
| `src/components/ui/PeriodSelector.tsx` | Day/week/month selector |
| `src/components/ui/WeeklyChart.tsx` | SVG chart (react-native-svg) |
| `src/components/ui/SettingsSection.tsx` | Settings group |
| `src/components/ui/SettingsItem.tsx` | Settings row |
| `src/components/ui/SafeLayout.tsx` | Safe area layout wrapper (SafeAreaView, top edge) — usato nel root layout |

### Features (domain logic)

| Path | Role |
|------|------|
| `src/features/tracking/` | GPS tracking hook, background location |
| `src/features/walks/` | Walk CRUD, history queries |
| `src/features/schedule/` | Reminder management |
| `src/features/schedule/hooks/useReminders.ts` | Query hook for reminders (`getReminders`) |
| `src/features/schedule/hooks/useNextWalk.ts` | Computes next upcoming walk from enabled reminders |
| `src/features/stats/` | Statistics aggregation |
| `src/features/dog/` | Dog profile management |

### Library / utilities

| Path | Role |
|------|------|
| `src/lib/db.ts` | SQLite schema, initialization (seed default dog) |
| `src/lib/db-operations.ts` | CRUD operations for walks, dogs, reminders |
| `src/lib/geo.ts` | Haversine distance, formatting utilities, Douglas-Peucker |
| `src/lib/schedule.ts` | `nextWalkFromReminders` (next walk from enabled reminders; day convention 1=Lun … 7=Dom) |
| `src/lib/index.ts` | Barrel export |

### Tests (colocated, jest via babel-jest; no jest-expo preset)

| Path | Scope |
|------|------|
| `src/lib/geo.test.ts` | geo utilities (haversine, formatDuration, formatPace) |
| `src/lib/schedule.test.ts` | nextWalkFromReminders logic |
| `src/lib/db-operations.test.ts` | dog CRUD ops (expo-sqlite/expo-crypto mocks) |

### Skills (read these before touching the area)

| Skill | Path | Trigger |
|-------|------|---------|
| expo-router | `.agents/skills/expo-router/` | Routes, navigation, typed routes, tabs/stack |
| nativewind | `.agents/skills/nativewind/` | Styling, theme, dark mode, CSS variables, migration |
| tanstack-query | `.agents/skills/tanstack-query/` | Server state, query keys, mutations, optimistic updates |
| zustand | `.agents/skills/zustand/` | Client state, store patterns, persistence, devtools |
| eas-build | `.agents/skills/eas-build/` | Build profiles, credentials, OTA, store submit |
| expo-location-background | `.agents/skills/expo-location-background/` | GPS tracking, foreground service, permissions, battery |
| expo-notifications | `.agents/skills/expo-notifications/` | Local notifications, scheduling, channels |
| osm-maps | `.agents/skills/osm-maps/` | OSM rendering, react-native-open-maps, MapLibre |
| testing | `.agents/skills/testing/` | Jest + RNTL, mocking native modules, colocation, gate |

### Skill References (new in M0.5)
| Skill | Reference | Purpose |
|-------|-----------|---------|
| expo-router | `references/typed-routes.md` | Typed routes, params, layouts |
| nativewind | `references/tokens-and-dark-mode.md` | Design tokens, dark mode, **style prop rules** |
| tanstack-query | `references/sqlite-queries.md` | Query keys, SQLite integration, invalidation |
| expo-location-background | `references/foreground-service.md` | Foreground service, permissions, battery, recovery |
| expo-notifications | `references/recurring-scheduling.md` | WEEKLY trigger, ID management, channels |
| osm-maps | `references/polyline-and-performance.md` | Polyline, fit bounds, Douglas-Peucker, MapLibre |
| testing | `references/jest-expo-setup.md` | Jest config, preset, transform, moduleNameMapper |
| testing | `references/mocking-native.md` | Mock riusabili per expo-sqlite, expo-location, expo-notifications |

---
