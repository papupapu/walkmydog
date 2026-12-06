# WalkMyDog — Diario di sviluppo

**Versione documento:** 0.1.0
**Ultimo aggiornamento:** 6 dicembre 2026
**Stato progetto:** M0 Scaffolding completato — Expo 58 init, NativeWind 4, Expo Router 5 tab, expo-location, expo-notifications, expo-sqlite, react-native-open-maps configurati; AGENTS.md, CODEMAP.md, ADR_TEMPLATE creati; prossimi passi: M1 Profilo cane + Home, M2 Tracking GPS foreground.

## 1. Panoramica

WalkMyDog è un'app mobile per proprietari di cani per organizzare, registrare e ricordare le passeggiate. MVP: tracking GPS con foreground service, storico offline-first SQLite, reminder locali, statistiche settimanali/mensili, profilo cane (architettura multi-cane).

### Obiettivi iniziali
- Tracking GPS affidabile (foreground + background via foreground service)
- Salvataggio passeggiate offline-first (SQLite locale)
- Programmazione reminder ricorrenti con notifiche locali
- Statistiche aggregate (giorno/settimana/mese)
- Profilo cane base (estendibile a multi-cane)
- Mappe OSM gratis (no API key, no billing)

---

## 2. Stack tecnologico

| Area | Tecnologia |
|------|------------|
| App mobile | React Native + Expo SDK 58 |
| Linguaggio | TypeScript (strict) |
| Styling | NativeWind 4 (Tailwind 3.4) |
| Navigazione | Expo Router |
| Server state | TanStack Query v5 |
| Stato globale | Zustand v5 |
| GPS/Location | expo-location + expo-task-manager |
| Notifiche | expo-notifications |
| Database locale | expo-sqlite (SQLite sincrono) |
| Mappe | react-native-open-maps (OSM) |
| Build/Distribuzione | EAS Build / EAS Submit |

---

## 3. Roadmap & Milestone

| Milestone | Descrizione | Stato | Note |
|-----------|-------------|-------|------|
| **M0** | Scaffolding: repo, config, 5 tab, providers, deps | ✅ **Completato** | `expo lint` + `tsc --noEmit` passano |
| **M1** | Profilo cane + Home (dashboard, prossima passeggiata, riepilogo giorno) | 🔄 Prossimo | |
| **M2** | Tracking GPS foreground: avvio/pausa/fine, mappa, metriche, salvataggio | ⏳ In coda | ADR tracking policy |
| **M3** | Tracking background: foreground service, permessi, batteria, recupero | ⏳ In coda | **Rischio alto** |
| **M4** | Storico + dettaglio: lista, dettaglio mappa+metriche, note | ⏳ In coda | |
| **M5** | Reminder: programmazione ricorrente, notifiche locali, toggle/modifica | ⏳ In coda | |
| **M6** | Statistiche: aggregati giorno/settimana/mese, grafici | ⏳ In coda | |
| **🚩 GATE BETA** | **Sync cloud obbligatorio** (Supabase o NestJS+Prisma) | 🔒 Bloccante | **Release blocker** — ADR dedicato |
| **M8** | Hardening, privacy GDPR, build EAS store | ⏳ In coda | |

---

## 4. Decisioni architetturali (ADR)

| ADR | Titolo | Stato | Note |
|-----|--------|-------|------|
| ADR-001 | Offline-first: SQLite locale come source of truth | ✅ Accettato | Nessun DB online nell'MVP |
| ADR-002 | Sync cloud = gate uscita beta (release blocker) | ✅ Accettato | Da implementare prima beta pubblica |
| ADR-003 | Tracking: foreground service + "when in use" (niente "Always" MVP) | ✅ Accettato | "Always" solo se test mostrano interruzioni |
| ADR-004 | Mappe: OSM gratis via react-native-open-maps (no Google/Mapbox) | ✅ Accettato | Zero costi, no API key |
| ADR-005 | Stack: Expo 58 + NativeWind + Expo Router + TanStack Query + Zustand | ✅ Accettato | Allineato a fantascimmiapp |

---

## 5. Rischi aperti

| Rischio | Livello | Mitigazione |
|---------|---------|-------------|
| Background GPS killing su Android (Doze/OEM) | 🔴 Alto | Foreground service + notifica persistente; test su device reali Xiaomi/Samsung |
| iOS background location review rejection | 🟠 Medio | Giustificazione chiara "registrazione passeggiata in tasca"; fallback a foreground-only |
| GPS jitter in parchi/città (distanza gonfiata) | 🟠 Medio | Filtro accuracy < 30m, soglia minima 2m, haversine |
| Battery drain tracking continuo | 🟠 Medio | Configurabile `distanceInterval` (5-10m), `accuracy` Balanced/High |
| Sync cloud complexity (conflitti, offline queue) | 🟠 Medio | ADR dedicato prima del gate beta; valutare Supabase vs NestJS |
| react-native-open-maps performance su percorsi lunghi | 🟡 Basso | Virtualizzazione polyline, semplificazione Douglas-Peucker |

---

## 6. Sessioni

### 2026-12-06 — Sessione M0 Scaffolding
**Versione:** 0.1.0
**Attività verificate:**
- Init Expo SDK 58 (blank-typescript) in `mobile/`
- `npx expo install` di tutte le dipendenze: expo-router, nativewind, tanstack-query, zustand, expo-location, expo-task-manager, expo-notifications, expo-sqlite, react-native-open-maps, react-native-svg, async-storage, immer
- Config `app.json`: scheme `walkmydog`, plugin expo-location (foreground service), expo-notifications, expo-sqlite, expo-splash-screen; permessi iOS/Android location + notifications
- Config NativeWind 4: `tailwind.config.js` con design token "natura/amichevole", `global.css` con CSS variables per light/dark, `babel.config.js`, `metro.config.js`
- Expo Router: 5 tab (Home, Passeggiata, Programma, Storico, Statistiche) + Dog + tracking screen
- Providers: TanStack Query + AsyncStorage persistence
- UI components: DogProfileCard, NextWalkCard, TodaySummaryCard, LastActivityCard, StartWalkButton, WalkMapPlaceholder, WalkMetrics, WalkControls, ScheduleItem, AddScheduleButton, HistoryItem, StatCard, PeriodSelector, WeeklyChart, SettingsSection, SettingsItem
- Tracking hook: `useWalkTracking` con watchPositionAsync, haversine, filtro accuracy/jitter
- Database: `expo-sqlite` schema (dogs, walks, reminders, settings) + CRUD operations
- Documentazione: `AGENTS.md` (root + mobile), `CODEMAP.md`, `PROJECT_LOG.md`, `ADR_TEMPLATE_WALKMYDOG.md`
- Skill stubs create in `mobile/.agents/skills/` (8 skill)

**File toccati:**
- `mobile/package.json`, `mobile/app.json`, `mobile/tsconfig.json`, `mobile/babel.config.js`, `mobile/metro.config.js`, `mobile/tailwind.config.js`, `mobile/global.css`, `mobile/eslint.config.js`, `mobile/.editorconfig`, `mobile/.gitignore`
- `mobile/src/app/_layout.tsx`, `mobile/src/app/(tabs)/_layout.tsx`, `mobile/src/app/(tabs)/index.tsx`, `mobile/src/app/(tabs)/walk.tsx`, `mobile/src/app/(tabs)/schedule.tsx`, `mobile/src/app/(tabs)/history.tsx`, `mobile/src/app/(tabs)/stats.tsx`, `mobile/src/app/(tabs)/dog.tsx`, `mobile/src/app/walk/track.tsx`
- `mobile/src/components/providers.tsx`, `mobile/src/components/ui/*.tsx`, `mobile/src/components/map/*.tsx`, `mobile/src/components/tracking/*.tsx`
- `mobile/src/hooks/use-color-scheme.ts`
- `mobile/src/features/tracking/hooks/useWalkTracking.ts`
- `mobile/src/lib/db.ts`, `mobile/src/lib/db-operations.ts`, `mobile/src/lib/geo.ts`, `mobile/src/lib/index.ts`
- Root: `AGENTS.md`, `CODEMAP.md`, `PROJECT_LOG.md`, `ADR_TEMPLATE_WALKMYDOG.md`

**Decisioni:**
- Offline-first SQLite (no backend MVP)
- Sync cloud = gate beta obbligatorio
- Foreground service only per tracking (niente "Always" MVP)
- Mappe OSM gratis (react-native-open-maps)
- Stack allineato a fantascimmiapp (Expo 58, NativeWind, TanStack Query, Zustand)

**Prossimi passi:**
1. M1: Profilo cane + Home (completare UI, collegare dati reali da SQLite)
2. M2: Tracking GPS foreground (integrare `useWalkTracking` in `walk/track.tsx`, mappa reale OSM)
3. ADR dettagliato per tracking background policy

**Gate verificati:** `npx expo lint` ✅, `npx tsc --noEmit` ✅

---

### 2026-12-06 — Sessione M0.6 Fondamenta (Test + Fix Hook + Vertical Slice Home)
**Versione:** 0.2.0
**Attività verificate:**
- Test runner: `jest-expo` + `@testing-library/react-native` + `@types/jest` via `npx expo install`
- Config `jest.config.js` (preset-free, babel-jest diretto, `moduleNameMapper @/`, `setupFilesAfterEnv`), `jest.setup.js` (jest-native, mock expo-router, `__DEV__` global)
- Skill **`testing`** creata in `mobile/.agents/skills/testing/` con `SKILL.md`, `references/jest-expo-setup.md`, `references/mocking-native.md`
- Primo test smoke: `src/lib/geo.test.ts` (12 test, haversine, formatDuration, formatPace) → **PASS**
- Fix `useWalkTracking`: hoisting `handleLocationUpdate` (useCallback), `subscription.remove()` invece di cast string, pausa/resume logica corretta, `dogId` non hardcoded
- Polyfill crypto: `expo-crypto` per `randomUUID()` in `db-operations.ts`
- Vertical slice Home → SQLite → TanStack Query: nuovi hook `useDog`, `useTotalStats`, `useLastWalk` in `features/dog/hooks/useDog.ts` e `features/walks/hooks/useWalks.ts`; `getLastWalk` in `db-operations.ts`; Home screen ora usa dati reali (fallback a default se vuoto)
- Pulizia route fantasma in `_layout.tsx` (rimossi `walk/detail/[id]`, `schedule/edit`, `dog/edit`)
- Aggiornati `AGENTS.md` (root + mobile): gate ora include `npm test`, skill `testing` in tabella
- Aggiornato `CODEMAP.md`: skill `testing` + reference files

**File toccati:**
- `mobile/package.json` (deps: jest-expo, @testing-library/react-native, @types/jest, jest, babel-jest, @react-native/jest-preset, expo-crypto; scripts: test, test:watch, test:coverage)
- `mobile/jest.config.js`, `mobile/jest.setup.js`, `mobile/babel.config.js`, `mobile/tsconfig.json`
- `mobile/.agents/skills/testing/SKILL.md`, `mobile/.agents/skills/testing/references/jest-expo-setup.md`, `mobile/.agents/skills/testing/references/mocking-native.md`
- `mobile/src/lib/geo.test.ts`
- `mobile/src/features/tracking/hooks/useWalkTracking.ts`
- `mobile/src/lib/db-operations.ts` (expo-crypto, getLastWalk)
- `mobile/src/features/dog/hooks/useDog.ts`, `mobile/src/features/walks/hooks/useWalks.ts`
- `mobile/src/app/(tabs)/index.tsx` (Home: dati reali via useQuery)
- `mobile/src/app/_layout.tsx` (route fantasma rimosse)
- Root: `AGENTS.md`, `mobile/AGENTS.md`, `CODEMAP.md`

**Decisioni:**
- Test runner senza preset `jest-expo` (evita bug babel-plugin in `@react-native/jest-preset`); babel-jest diretto con `BABEL_ENV=test`
- Skill `testing` come progressive disclosure (colocation, mocking-native, gate)
- Vertical slice end-to-end Home valida architettura DB→Query→UI prima di replicare su altre tab
- `expo-crypto` per `randomUUID` (no polyfill globale, API nativa Expo)

**Prossimi passi:**
1. **Checkpoint UI 👁️** — `npx expo start` su Expo Go per allineare look&feel Home con dati reali
2. M1: Profilo cane + Home (edit dog, prossima passeggiata reale da reminders)
3. M2: Tracking GPS foreground (integrare `useWalkTracking` in `walk/track.tsx`, mappa reale OSM)
4. ADR dettagliato per tracking background policy

**Gate verificati:** `npx expo lint` ✅, `npx tsc --noEmit` ✅, `npm test` ✅ (12/12 pass)
**Rischi aperti:** invariati

---

## 🚨 BLOCCANTE ATTUALE — Errore runtime su Expo Go (post-checkpoint UI)

**Sintomo:** App parte su Metro (`Web Bundled 3256ms node_modules/expo-router/entry.js (1421 modules)`) ma **crasha su Expo Go** prima di mostrare la Home.

**Probabile causa:** Config Metro/Babel + NativeWind v4 + reanimated. L'errore non appare nei log Metro (solo warning reanimated `useNativeDriver` fallback JS).

### Config errori FIXATI in questa sessione (M0.6):

| # | Problema | Fix applicato | File |
|---|----------|---------------|------|
| 1 | **Jest preset `jest-expo` rotto** (babel plugin `@react-native/jest-preset` invalido) | Rimosso preset; creato `babel.config.test.js` (solo `babel-preset-expo`, no plugins); `jest.config.js` usa `babel-jest` con configFile separato | `babel.config.test.js`, `jest.config.js`, `package.json` scripts |
| 2 | **Tailwind v3 syntax in `global.css`** (`@import "tailwindcss;"` è v4) | Cambiato a `@tailwind base; @tailwind components; @tailwind utilities;` | `global.css` |
| 3 | **NativeWind v4 richiede preset nel `tailwind.config.js`** | Aggiunto `presets: [require('nativewind/preset')]` | `tailwind.config.js` |
| 4 | **Duplicate `react-native-reanimated/plugin`** (NativeWind v4 lo include internamente via `react-native-css-interop`) | Rimosso da `babel.config.js` (ora `plugins: []`) | `babel.config.js` |
| 5 | **Babel cache cross-contamination** (test config leakava in dev) | Config separate: `babel.config.js` (dev/prod) + `babel.config.test.js` (test) | `babel.config.js`, `babel.config.test.js` |
| 6 | **`crypto.randomUUID()` non disponibile in Hermes** | Aggiunto `expo-crypto`, cambiato `crypto.randomUUID()` → `Crypto.randomUUID()` | `db-operations.ts`, `package.json` |
| 7 | **Ghost routes in `_layout.tsx`** | Rimosse `walk/detail/[id]`, `schedule/edit`, `dog/edit` | `app/_layout.tsx` |

### Da investigare PRIMA prossima sessione:

1. **Errore Expo Go reale** — serve log device (`adb logcat` o Xcode console) o `npx expo start --dev-client` con dev build
2. **Reanimated warning** — `useNativeDriver` fallback JS (manca modulo nativo `RCTAnimation` → richiede dev build)
3. **expo-sqlite WASM su web** — errore `wa-sqlite.wasm` (solo web, non blocca Expo Go)

### Comandi per debug prossima sessione:

```bash
# 1. Log device (se Android connesso via USB)
adb logcat *:S ReactNative:V ReactNativeJS:V

# 2. Oppure dev build locale (richiede Xcode/Android Studio o EAS)
npx expo run:ios   # o :android

# 3. Verificare che reanimated funzioni (serve dev build per native driver)
```