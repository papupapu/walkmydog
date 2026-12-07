# CODEMAP — WalkMyDog

Paths relative to repo root. **Hint, not proof**: open the file before stating values or that something is missing. Rules and constraints: `AGENTS.md`. Feature folders are documented by their own `CLAUDE.md` (to be added when a feature grows).

---

## mobile/ — Expo 58 (React Native 0.88, React 19.3)

### Entry points

| Path | Role |
|------|------|
| `mobile/app.json` | Expo config (name, scheme, plugins, updates) |
| `mobile/babel.config.js` | Babel config: `babel-preset-expo` (jsxImportSource `nativewind`) + plugin `nativewind/babel` (className → styles) |
| `mobile/src/app/_layout.tsx` | Root layout (providers, stack, tabs) |
| `mobile/src/app/(tabs)/_layout.tsx` | Bottom tabs navigator |
| `mobile/src/app/(tabs)/index.tsx` | Home screen (route `/`) |
| `mobile/src/app/(tabs)/walk.tsx` | Walk tracking screen (route `/walk`) |
| `mobile/src/app/(tabs)/schedule.tsx` | Schedule/reminders screen (route `/schedule`) |
| `mobile/src/app/(tabs)/history.tsx` | History screen (route `/history`) |
| `mobile/src/app/(tabs)/stats.tsx` | Statistics screen (route `/stats`) |
| `mobile/src/app/(tabs)/dog.tsx` | Dog profile/settings screen (route `/dog`) |
| `mobile/src/app/walk/track.tsx` | Active tracking screen (route `/walk/track`) |

### UI primitives & theming

| Path | Role |
|------|------|
| `mobile/src/components/providers.tsx` | QueryClient + persistence provider (devtools TanStack Query rimosso del tutto) |
| `mobile/src/components/ui/` | Reusable UI components (cards, buttons, settings) |
| `mobile/src/components/map/` | Map components (placeholder, OSM integration) |
| `mobile/src/components/tracking/` | Tracking controls, metrics display |
| `mobile/global.css` | Global CSS (Tailwind directives, design tokens) — importato in `mobile/src/app/_layout.tsx` |
| `mobile/src/constants/theme.ts` | Legacy theme constants — **to deprecate** |
| `mobile/src/hooks/use-color-scheme.ts` | Color scheme hook (NativeWind compatible) |

### Key UI Components (new in M0)
| Path | Role |
|------|------|
| `mobile/src/components/ui/DogProfileCard.tsx` | Dog profile display/edit |
| `mobile/src/components/ui/NextWalkCard.tsx` | Next scheduled walk display |
| `mobile/src/components/ui/TodaySummaryCard.tsx` | Today's stats summary |
| `mobile/src/components/ui/LastActivityCard.tsx` | Last walk summary |
| `mobile/src/components/ui/StartWalkButton.tsx` | Primary CTA button |
| `mobile/src/components/ui/WalkMetrics.tsx` | Live tracking metrics |
| `mobile/src/components/ui/WalkControls.tsx` | Start/pause/end tracking controls |
| `mobile/src/components/ui/ScheduleItem.tsx` | Reminder list item |
| `mobile/src/components/ui/AddScheduleButton.tsx` | Add reminder button |
| `mobile/src/components/ui/HistoryItem.tsx` | History list item |
| `mobile/src/components/ui/StatCard.tsx` | Statistics card |
| `mobile/src/components/ui/PeriodSelector.tsx` | Day/week/month selector |
| `mobile/src/components/ui/WeeklyChart.tsx` | SVG chart (react-native-svg) |
| `mobile/src/components/ui/SettingsSection.tsx` | Settings group |
| `mobile/src/components/ui/SettingsItem.tsx` | Settings row |

### Features (domain logic)

| Path | Role |
|------|------|
| `mobile/src/features/tracking/` | GPS tracking hook, background location |
| `mobile/src/features/walks/` | Walk CRUD, history queries |
| `mobile/src/features/schedule/` | Reminder management |
| `mobile/src/features/stats/` | Statistics aggregation |
| `mobile/src/features/dog/` | Dog profile management |

### Library / utilities

| Path | Role |
|------|------|
| `mobile/src/lib/db.ts` | SQLite schema, initialization |
| `mobile/src/lib/db-operations.ts` | CRUD operations for walks, dogs, reminders |
| `mobile/src/lib/geo.ts` | Haversine distance, formatting utilities, Douglas-Peucker |
| `mobile/src/lib/index.ts` | Barrel export |

### Skills (read these before touching the area)

| Skill | Path | Trigger |
|-------|------|---------|
| expo-router | `mobile/.agents/skills/expo-router/` | Routes, navigation, typed routes, tabs/stack |
| nativewind | `mobile/.agents/skills/nativewind/` | Styling, theme, dark mode, CSS variables, migration |
| tanstack-query | `mobile/.agents/skills/tanstack-query/` | Server state, query keys, mutations, optimistic updates |
| zustand | `mobile/.agents/skills/zustand/` | Client state, store patterns, persistence, devtools |
| eas-build | `mobile/.agents/skills/eas-build/` | Build profiles, credentials, OTA, store submit |
| expo-location-background | `mobile/.agents/skills/expo-location-background/` | GPS tracking, foreground service, permissions, battery |
| expo-notifications | `mobile/.agents/skills/expo-notifications/` | Local notifications, scheduling, channels |
| osm-maps | `mobile/.agents/skills/osm-maps/` | OSM rendering, react-native-open-maps, MapLibre |
| testing | `mobile/.agents/skills/testing/` | Jest + RNTL, mocking native modules, colocation, gate |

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

## Shared / Root

| Path | Role |
|------|------|
| `AGENTS.md` | Root agent rules (this file auto-loaded) |
| `PROJECT_LOG.md` | Session diary, roadmap, ADR, risks |
| `CODEMAP.md` | This file — spatial index of the codebase |
| `ADR_TEMPLATE_WALKMYDOG.md` | ADR template for architectural decisions |
| `.editorconfig` | 2 spaces, LF, UTF-8 |
| `.gitignore` | Standard ignores (node_modules, dist, .env.local, etc.) |