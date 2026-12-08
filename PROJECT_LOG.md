# WalkMyDog — Diario di sviluppo

**Versione documento:** 0.12.0
**Ultimo aggiornamento:** 8 dicembre 2026
**Stato progetto:** M0 Scaffolding completato, M0.6 test/fix completati, verifica on-device (Expo Go) completata, setup NativeWind completato (plugin babel nativewind/babel + import global.css). Micro-task M1 eseguiti (DogScreen dati reali, route `/dog/edit`, NextWalkCard da reminders). NativeWind/Tailwind: scale mancanti aggiunte (success, error, tertiary, coral), classi bare e arbitrari sostituite, regole d'uso fissate nelle skill. Prossimi passi: M1.4 (image picker, richiede dev build con `npx expo run:ios --device`), M2 Tracking GPS foreground. Regole operative di sviluppo formalizzate (§10 Vertical Slicing, §11 Agent Loop Guard).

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

---

### 2026-12-07 — Sessione Debug Crash Expo Go + Cleanup Lint

**Versione:** 0.3.0
**Attività verificate:**
- Fix crash Expo Go: `StartWalkButton` riscritto senza `Animated`/ref (pulse + press scale rimossi — richiedevano Reanimated native driver, non disponibile in Expo Go)
- `DogProfileCard`: estratto componente `Content` in top-level (regola `react-hooks/static-components`)
- Pulizia warning lint pre-esistenti (~23 file): unused imports, `console.log` sostituiti da no-op/rimossi, `require()` → import, `Array<T>` → `T[]`
- Gate: `npx expo lint` (0 problemi), `npx tsc --noEmit` (clean), `npm test` (12/12 pass)

**File toccati:**
- `mobile/src/app/(tabs)/dog.tsx`, `mobile/src/app/(tabs)/history.tsx`, `mobile/src/app/(tabs)/index.tsx`, `mobile/src/app/(tabs)/schedule.tsx`, `mobile/src/app/(tabs)/walk.tsx`
- `mobile/src/app/_layout.tsx`, `mobile/src/app/walk/track.tsx`
- `mobile/src/components/map/WalkMapPlaceholder.tsx`, `mobile/src/components/providers.tsx`, `mobile/src/components/tracking/StartWalkButton.tsx`, `mobile/src/components/tracking/WalkControls.tsx`, `mobile/src/components/tracking/WalkMetrics.tsx`
- `mobile/src/components/ui/AddScheduleButton.tsx`, `mobile/src/components/ui/DogProfileCard.tsx`, `mobile/src/components/ui/HistoryItem.tsx`, `mobile/src/components/ui/LastActivityCard.tsx`, `mobile/src/components/ui/NextWalkCard.tsx`, `mobile/src/components/ui/PeriodSelector.tsx`, `mobile/src/components/ui/ScheduleItem.tsx`, `mobile/src/components/ui/SettingsItem.tsx`, `mobile/src/components/ui/SettingsSection.tsx`, `mobile/src/components/ui/StatCard.tsx`, `mobile/src/components/ui/TodaySummaryCard.tsx`, `mobile/src/components/ui/WeeklyChart.tsx`
- `mobile/src/lib/db-operations.ts`
- `PROJECT_LOG.md`

**Decisioni:**
- Animazioni decorative (pulse/press scale) rimosse da `StartWalkButton`: non recuperabili su Expo Go (richiedono Reanimated native driver); reintrodotte con dev build
- `onToggle={() => {}}` in `schedule.tsx` (no-op) al posto di `console.log`
- `import { it } from 'date-fns/locale/it'` al posto di `require('date-fns/locale/it')` in `history.tsx`
- `getWeeklyStats(): Array<...> => T[]` (regola `@typescript-eslint/array-type`)

**Prossimi passi:**
1. Verifica su dispositivo reale (Expo Go o dev build) — crash su Expo Go non ancora verificato su device
2. M1: Profilo cane + Home (edit dog, prossima passeggiata reale da reminders)
3. M2: Tracking GPS foreground (integrare `useWalkTracking` in `walk/track.tsx`, mappa OSM reale)


**Rischi aperti:** verifica on-device non ancora eseguita (serve Expo Go con dispositivo o dev build)

---

### 2026-12-07 — Sessione Lint Cleanup: Regole da rispettare (v0.4.0)

**Versione:** 0.4.0

**Errori lint sistemati (8 errori + 47 warning).** Riepilogo delle regole da rispettare per non ripeterli:

| Regola ESLint | Messaggio | Violazione tipica (esempio risolto) | Pattern corretto |
|---|---|---|---|
| `react-hooks/refs` | `Cannot access refs during render` | `const x = useRef(new V()).current` nel corpo del componente; uso di `ref.current` in stili/JSX calcolati durante il render | Accedere `ref.current` **solo** dentro event handler/effect; per valori animati usare `Animated.Value` gestiti da effetti |
| `react-hooks/static-components` | `Cannot create components during render` | `const Content = () => (...)` definito dentro un componente | Estrarre il componente in top-level con props (es. `DogProfileCardContent`) |
| `@typescript-eslint/no-unused-vars` | `'X' is defined but never used` | Import non usati (`View`, `Text`, `StyleSheet`, `Animated`, `Ionicons`, `useState`, `useEffect`, `Platform`, `DAYS`, `colorScheme`, `resumeTracking`…) | Rimuovere gli import non usati; per parametri opzionali usare `_` (pattern già configurato: `argsIgnorePattern: '^_'`) |
| `no-console` | `Unexpected console statement` | `console.log(...)` nei componenti di schermata | Sostituire con no-op (`() => {}`) o rimuovere il prop onPress inutilizzato |
| `@typescript-eslint/no-require-imports` | `A require() style import is forbidden` | `require('date-fns/locale/it')` | Usare import ES: `import { it } from 'date-fns/locale/it'` |
| `@typescript-eslint/array-type` | `Array<T> is forbidden. Use T[]` | `Array<{...}>` nei type | Usare `T[]` (es. `{ date: string; ... }[]`) |

**File toccati (cleanup lint):**
- `mobile/src/app/(tabs)/dog.tsx`, `history.tsx`, `index.tsx`, `schedule.tsx`, `walk.tsx`
- `mobile/src/app/_layout.tsx`, `mobile/src/app/walk/track.tsx`
- `mobile/src/components/map/WalkMapPlaceholder.tsx`, `providers.tsx`, `tracking/StartWalkButton.tsx`, `WalkControls.tsx`, `WalkMetrics.tsx`
- `mobile/src/components/ui/AddScheduleButton.tsx`, `DogProfileCard.tsx`, `HistoryItem.tsx`, `LastActivityCard.tsx`, `NextWalkCard.tsx`, `PeriodSelector.tsx`, `ScheduleItem.tsx`, `SettingsItem.tsx`, `SettingsSection.tsx`, `StatCard.tsx`, `TodaySummaryCard.tsx`, `WeeklyChart.tsx`
- `mobile/src/lib/db-operations.ts`

**Decisioni:**
- Animazioni decorative (pulse/press scale) rimosse da `StartWalkButton` (richiedevano Reanimated native driver, non disponibile in Expo Go)
- `onToggle={() => {}}` in `schedule.tsx` al posto di `console.log`
- `getWeeklyStats()` ora restituisce `{ date: string; ... }[]` invece di `Array<{...}>`

**Gate verificati:** `npx expo lint` ✅ (0 problemi), `npx tsc --noEmit` ✅, `npm test` ✅ (12/12 pass)

---


### 2026-12-07 — Sessione Devtools rimosso + Setup NativeWind completato (v0.6.0)

**Versione:** 0.6.0

**Attività verificate:**
- Decisione revisionata: il devtools TanStack Query non serve (target mobile-first, Expo Go; il web build è solo un'opzione opzionale). Rimosso del tutto: nessun import/rendering di `@tanstack/react-query-devtools` in `mobile/src/components/providers.tsx`, dipendenza rimossa da `package.json` e `package-lock.json`.
- Fix crash Expo Go (causa radice): `@tanstack/react-query-devtools` v5 emette JSX `div` (elemento DOM); su React Native il renderer RN non ha view config per `div` → crash `View config getter callback for component 'div' must be a function`. Il devtools non è progettato per React Native.
- Fix setup NativeWind (stile assente): `babel.config.js` mancava del plugin `'nativewind/babel'` e dell'opzione `jsxImportSource: 'nativewind'` sul preset `babel-preset-expo`; senza questi, `className` non viene compilato in stili RN.
- `global.css` non era mai importato nel bundle → aggiunto `import '../../global.css';` nel root layout (`mobile/src/app/_layout.tsx`).
- Rimossi `mobile/src/components/providers.test.tsx` (obsoleto: nessun gating devtools rimasto) e la dichiarazione ambientale `'react-dom/server'` da `mobile/global.d.ts` (era solo per il test).
- Rimossi `console.log` residuo in `babel.config.js` (DoD).
- Sostituiti tutti i `var(--color-*)` in `style` prop, `color` prop (Ionicons), `trackColor`/`thumbColor`, SVG `stroke`/`fill` e nelle tab options (17 file) con i valori esatti dei token (light theme): NativeWind non risolve le variabili fuori da `className` (regola "var(--…) solo in `className`").
- Nessun `ImageBackground` nel codice (grep su tutto repo: nessun match; il warning proviene da una dipendenza — non fixato in questa sessione).

**File toccati:**
- `mobile/src/components/providers.tsx` (rimossi import devtools, `Platform`, logica gating)
- `mobile/src/app/_layout.tsx` (import `../../global.css`)
- `mobile/babel.config.js` (plugin `nativewind/babel`, `jsxImportSource: 'nativewind'`, niente console.log)
- `mobile/global.d.ts` (rimossa dichiarazione `'react-dom/server'`)
- `mobile/package.json`, `mobile/package-lock.json` (rimossa `@tanstack/react-query-devtools`)
- Rimosso: `mobile/src/components/providers.test.tsx`
- `mobile/src/app/(tabs)/{schedule,stats,history}.tsx`, `mobile/src/app/(tabs)/_layout.tsx`, `mobile/src/app/_layout.tsx`, `mobile/src/components/ui/{ScheduleItem,NextWalkCard,SettingsItem,LastActivityCard,HistoryItem,TodaySummaryCard,AddScheduleButton,WeeklyChart}.tsx`, `mobile/src/components/map/WalkMapPlaceholder.tsx`, `mobile/src/components/tracking/{StartWalkButton,WalkControls,WalkMetrics}.tsx` (valori token `var(--color-*)` → hex)

**Errori e fix (elenco completo, per non ripeterli):**
- Già documentati in `## 🚨 BLOCCANTE ATTUALE` (M0.6): Jest preset rotto, syntax Tailwind v3 in `global.css`, preset mancante in `tailwind.config.js`, duplicate reanimated plugin, babel cache cross-contamination, `crypto.randomUUID()`, ghost routes.
- **#1 Crash Expo Go: devtools TanStack Query v5 renderizza JSX `div` (DOM)** → devtools rimosso del tutto; dipendenza `@tanstack/react-query-devtools` rimossa.
- **#2 Stili assenti: plugin `nativewind/babel` mancante in `babel.config.js`** → aggiunto plugin `'nativewind/babel'` + `jsxImportSource: 'nativewind'` (opzione del preset `babel-preset-expo`).
- **#3 Stili assenti: `global.css` non importato nel bundle** → aggiunto `import '../../global.css';` nel root layout.
- **#4 `console.log` residuo in `babel.config.js`** → rimosso.
- **#5 Test di gating devtools con `renderToString` (react-dom 19 non shippa tipi)** → test rimosso con il devtools; dichiarazione `'react-dom/server'` rimossa da `mobile/global.d.ts`.
- **#6 Nessuno stile colore: `var(--color-…)` in `style` prop, `color` prop (Ionicons), `trackColor`/`thumbColor`, SVG `stroke`/`fill` e tab options (17 file)** → sostituiti con i valori esatti dei token (light theme statici); NativeWind non risolve le variabili fuori da `className`.
- **#7 WARN `ImageBackground` deprecated** → nessun uso di `ImageBackground` nel codice (grep su tutto repo: nessun match); il warning proviene da una dipendenza — non fixato in questa sessione.

**Decisioni:**
- ADR: devtools TanStack Query rimosso del tutto (il progetto è mobile-first con Expo Go; il web build resta disponibile via `npx expo start --web` ma senza devtools)
- ADR: setup NativeWind richiede (a) plugin babel `'nativewind/babel'` + `jsxImportSource: 'nativewind'`, (b) import di `global.css` nel root layout; verificare entrambi dopo ogni modifica di styling
- ADR: nessun test dedicato per `providers.tsx` dopo la rimozione del devtools (nessuna modifica di comportamento residua)

**Prossimi passi:**
1. Verifica su dispositivo reale (Expo Go) — confermare che l'app parte senza crash e con gli stili
2. Verifica stili via `npx expo start --web` (se il web serve)
3. M1: Profilo cane + Home
4. M2: Tracking GPS foreground

**Gate verificati:** `npx expo lint` ✅ (0 problemi), `npx tsc --noEmit` ✅, `npm test` ✅ (12/12 pass)

**Rischi aperti:** verifica su-device non eseguita; i valori sostituiti per `style`/`color` sono light-theme statici (il dark mode non si applica a quei punti; per il dark mode servirà un TOKEN_MAP dinamico).

---

### 2026-12-07 — Sessione Verifica On-Device + Micro-task M1 (v0.7.0)

**Versione:** 0.7.0

**Attività verificate:**
- ✅ **Verifica su dispositivo reale (Expo Go) completata con successo**: app parte senza crash, stili NativeWind applicati, 5 tab navigabili, Home mostra dati (fallback default), Dog screen funzionale
- Crash Expo Go causato da `@tanstack/react-query-devtools` (JSX `div`) **risolto e verificato** (rimozione del tutto, v0.6)
- Setup NativeWind v4 (plugin babel `nativewind/babel` + `jsxImportSource: 'nativewind'` + import `global.css` in root layout) **confermato su device**
- Micro-task M1 eseguiti (ognuno verificabile singolarmente):
  - **M1.1** — seed default dog già presente in `db.ts` (`initDatabase`), nessuna modifica necessaria
  - **M1.2** — DogScreen ora usa dati reali da `useDog('default')` (valori hardcoded sostituiti da dati DB con fallback)
  - **M1.3** — Route `/dog/edit` creata (`mobile/src/app/dog/edit.tsx`, registrazione in root `_layout.tsx` con `presentation: 'modal'`); form nome/razza/età; salvataggio via `useUpsertDog` → `upsertDog`; `DogEditForm` estratto come top-level component (regola `react-hooks/static-components`); nessun `useEffect` per popolare lo stato (regola `react-hooks/set-state-in-effect`)
  - **M1.4** — **RIMANDATO** (richiede dev build per `expo-image-picker`, decisione utente)
  - **M1.5** — Logica "prossima passeggiata" da reminder: `nextWalkFromReminders` in `mobile/src/lib/schedule.ts` (convenzione giorni 1=Lun … 7=Dom, da skill `expo-notifications`); hook `useReminders` + `useNextWalk` in `mobile/src/features/schedule/hooks/`; Home `NextWalkCard` ora renderizzato solo se c'è una prossima passeggiata
  - **M1.6** — Home TodaySummary/LastActivity già collegati a `useTotalStats`/`useLastWalk` (verificato, invariato)
  - **M1.7** — Test aggiunti: `src/lib/schedule.test.ts` (8 test: giorni passati/rivali, disabilitati, giorni multipli, proroma), `src/lib/db-operations.test.ts` (3 test: upsertDog insert, getDogs rows, getDogById null) con mock `expo-sqlite` + `expo-crypto`; total **23/23 pass** (12 geo + 8 schedule + 3 db-operations)
- **G1 scattato** (`mobile/src` = 41 file > 40): CODEMAP split in `mobile/CODEMAP.md`, root `CODEMAP.md` diventa indice

**File toccati:**
- `mobile/src/app/(tabs)/dog.tsx` (useDog, dati reali)
- `mobile/src/app/(tabs)/index.tsx` (useNextWalk, NextWalkCard reale)
- `mobile/src/app/dog/edit.tsx` (nuovo, route `/dog/edit`)
- `mobile/src/app/_layout.tsx` (registrazione route `dog/edit`)
- `mobile/src/lib/schedule.ts` (nuovo), `mobile/src/lib/schedule.test.ts` (nuovo)
- `mobile/src/lib/db-operations.test.ts` (nuovo)
- `mobile/src/features/schedule/hooks/useReminders.ts` (nuovo), `useNextWalk.ts` (nuovo)
- `mobile/src/lib/index.ts` (export `./schedule`)
- Root: `PROJECT_LOG.md`, `CODEMAP.md` (split G1), `AGENTS.md` (riferimenti CODEMAP)

**Decisioni:**
- Form edit profilo: nessun `useEffect` per popolare lo stato (regola `react-hooks/set-state-in-effect`); il form è un top-level component montato solo quando `dog` è disponibile
- Convenzione giorni dei reminder: 1=Lun … 7=Dom (da skill `expo-notifications`, `dayOfWeek: 1=Lun ... 7=Dom`)
- Hook test `useDog`/`useUpsertDog` non eseguiti: `react-test-renderer@19.3.0` non installabile (peer conflict npm) — limitazione residua, documentata
- Image picker (M1.4) rinviato a dev build

**Prossimi passi:**
1. M1.4 — image picker (richiede dev build: `npx expo run:ios` / EAS)
2. M2 — Tracking GPS foreground (integrare `useWalkTracking` in `walk/track.tsx`, mappa OSM reale)
3. Dark mode completo (TOKEN_MAP dinamico per i punti con valori statici)

**Gate verificati:** `npx expo lint` ✅ (0 problemi), `npx tsc --noEmit` ✅, `npm test` ✅ (23/23 pass)

---

### 2026-12-07 — Risolto accesso schermata Dog dal Home (v0.7.0)

**Versione:** 0.7.0

**Attività verificate:**
- Il card `DogProfileCard` in Home non era cliccabile (senza `onPress`); la schermata Dog (route `/dog`, con sezione "Profilo" → "Modifica profilo" e card cliccabile verso la modale `/dog/edit`) era irraggiungibile da nessuna navigazione
- Fix: in `mobile/src/app/(tabs)/index.tsx` aggiunto `handleOpenDogScreen` → `router.push('/dog')` e passato `onPress` al `DogProfileCard` in Home
- Flusso risultante: Home → tap sul card del cane → schermata Dog → tap sul card o "Modifica profilo" → modale `/dog/edit` (modifica nome/razza/età, salvataggio via `upsertDog`)

**File toccati:**
- `mobile/src/app/(tabs)/index.tsx` (onPress al DogProfileCard)

**Decisioni:** nessuna (comportamento coerente con le altre card della Home che hanno `onPress`)

**Prossimi passi:**
1. M1.4 — image picker (richiede dev build: `npx expo run:ios` / EAS)
2. M2 — Tracking GPS foreground
3. Dark mode completo (TOKEN_MAP dinamico)

**Gate verificati:** `npx expo lint` ✅ (0 problemi), `npx tsc --noEmit` ✅, `npm test` ✅ (23/23 pass)

---

### 2026-12-07 — Route `/dog` spostata fuori dai Tabs (v0.7.0)

**Versione:** 0.7.0

**Attività verificate:**
- La route `/dog` era un tab nascosto dentro il Tabs navigator (file `mobile/src/app/(tabs)/dog.tsx` + `<Tabs.Screen name="dog" options={{ href: null }} />`); da un altro tab non si può `router.push()` a un tab (tabs sono sibling, non stack)
- Fix definitivo: spostato `mobile/src/app/(tabs)/dog.tsx` → `mobile/src/app/dog.tsx`; rimosso `<Tabs.Screen name="dog" ... />` da `mobile/src/app/(tabs)/_layout.tsx`; registrata la route `dog` nel root `_layout.tsx` Stack (`<Stack.Screen name="dog" options={{ presentation: 'card' }} />`)
- Ora `/dog` è una screen dello Stack root e `router.push('/dog')` da Home funziona; la schermata Dog mostra la sezione "Profilo" con "Modifica profilo" (→ modale `/dog/edit`)

**Prossimi passi:**
1. M1.4 — image picker (richiede dev build: `npx expo run:ios` / EAS)
2. M2 — Tracking GPS foreground
3. Dark mode completo (TOKEN_MAP dinamico)

**Gate verificati:** `npx expo lint` ✅ (0 problemi), `npx tsc --noEmit` ✅, `npm test` ✅ (23/23 pass)

---

### 2026-12-07 — Pulsante "Salva" nel form modifica cane spostato dentro il card (v0.7.0)

**Versione:** 0.7.0

**Attività verificate:**
- Nella schermata di modifica profilo (`/dog/edit`, `mobile/src/app/dog/edit.tsx`) il pulsante "Salva" era posizionato come sibling del card (fuori dal `View` del card), rischiando di non essere visibile nel layout del modal
- Fix: il `TouchableOpacity` "Salva" è stato spostato **dentro** il card, subito dopo l'input "Età", così è garantito visibile come parte del form (nome, razza, età, Salva)

**File toccati:**
- `mobile/src/app/dog/edit.tsx` (spostamento del pulsante Salva dentro il card del form)

**Decisioni:** nessuna (restringendo solo la posizione del pulsante, stessa logica di salvataggio invariata: `useUpsertDog` → `upsertDog` + `router.back()`)

**Prossimi passi:**
1. M1.4 — image picker (richiede dev build: `npx expo run:ios` / EAS)
2. M2 — Tracking GPS foreground
3. Dark mode completo (TOKEN_MAP dinamico)

**Gate verificati:** `npx expo lint` ✅ (0 problemi), `npx tsc --noEmit` ✅, `npm test` ✅ (23/23 pass)

---

### 2026-12-07 — Form modifica cane: gestione loading + Salva visibile nel card (v0.7.0)

**Versione:** 0.7.0

**Attività verificate:**
- Il form di modifica profilo (`/dog/edit`) non veniva renderizzato durante il caricamento di `useDog` (nessun loading state): `data` era `undefined` mentre la query era pending, quindi né i campi né il pulsante "Salva" apparivano (solo titolo "Modifica profilo" e "Annulla")
- Fix in `mobile/src/app/dog/edit.tsx`:
  - Destructuring di `isPending` da `useDog`
  - Loading state con `ActivityIndicator` + testo "Caricamento..." mentre `isPending`
  - Messaggio "Cane non trovato" se la query risolve con `dog === null`
  - Il pulsante "Salva" è stato mantenuto dentro il card (dopo l'input "Età")
  - Outer `View` del form aggiunto `className="w-full"` per il layout

**File toccati:**
- `mobile/src/app/dog/edit.tsx` (loading state, messaggio not-found, `w-full`)

**Decisioni:** nessuna (logica di salvataggio invariata)

**Prossimi passi:**
1. M1.4 — image picker (richiede dev build: `npx expo run:ios` / EAS)
2. M2 — Tracking GPS foreground
3. Dark mode completo (TOKEN_MAP dinamico)

**Gate verificati:** `npx expo lint` ✅ (0 problemi), `npx tsc --noEmit` ✅, `npm test` ✅ (23/23 pass)

---

### 2026-12-07 — Correzione classi Tailwind senza shade (bg-primary → bg-primary-500) (v0.7.0)

**Versione:** 0.7.0

**Attività verificate:**
- Le classi Tailwind senza shade (es. `bg-primary`) non generano utility: il config definisce `primary` come scala (50-950) senza chiave `DEFAULT`, quindi `bg-primary` non esiste come utility e il colore non viene applicato
- Corretto in: `mobile/src/app/dog/edit.tsx` (pulsante Salva), `mobile/src/components/ui/AddScheduleButton.tsx`, `mobile/src/components/tracking/WalkControls.tsx` (2 occorrenze), `mobile/src/components/ui/PeriodSelector.tsx`, `mobile/src/components/ui/ScheduleItem.tsx` (1 occorrenza di testo)
- Sostituiti con `bg-primary-500` (verde bosco principale, valore di `--color-primary` in `global.css`)

**File toccati:**
- `mobile/src/app/dog/edit.tsx` (Salva button)
- `mobile/src/components/ui/AddScheduleButton.tsx`
- `mobile/src/components/tracking/WalkControls.tsx`
- `mobile/src/components/ui/PeriodSelector.tsx`
- `mobile/src/components/ui/ScheduleItem.tsx`

**Decisioni:** nessuna (le scale Tailwind esistenti sono la fonte di verità)

**Prossimi passi:**
1. M1.4 — image picker (richiede dev build: `npx expo run:ios` / EAS)
2. M2 — Tracking GPS foreground
3. Dark mode completo (TOKEN_MAP dinamico)

**Gate verificati:** `npx expo lint` ✅ (0 problemi), `npx tsc --noEmit` ✅, `npm test` ✅ (23/23 pass)

---

### 2026-12-07 - Sostituzione sistemica classi Tailwind bare con shade esistenti (v0.7.1)

**Versione:** 0.7.1

**Attivita verificate:**
- Analisi completa: NativeWind v4 usa Tailwind v3 sotto il cofano; le utility class vengono generate solo da tailwind.config.js
- Il blocco @theme in global.css NON genera utility class (feature Tailwind v4)
- Sostituzioni applicate (tutte usando scale esistenti 50-950 di primary/secondary/neutral):
  - bg-primary-light → bg-primary-50 (8 occorrenze)
  - bg-secondary-light → bg-secondary-50 (1 occorrenza)
  - bg-primary/10 → bg-primary-500/10 (5 occorrenze)
  - bg-secondary/10 → bg-secondary-500/10 (5 occorrenze)
  - colorClass text-primary → colorClass text-primary-500 (2 occorrenze)
  - colorClass text-secondary → colorClass text-secondary-500 (2 occorrenze)
- Regole usate: mai classi bare (bg-primary, text-primary) quando la scala esiste; usare sempre bg-<token>-<shade> o text-<token>-<shade>

**File toccati:**
- mobile/src/app/(tabs)/schedule.tsx
- mobile/src/app/(tabs)/stats.tsx
- mobile/src/app/(tabs)/history.tsx
- mobile/src/components/ui/NextWalkCard.tsx
- mobile/src/components/ui/ScheduleItem.tsx
- mobile/src/components/ui/DogProfileCard.tsx
- mobile/src/components/ui/AddScheduleButton.tsx
- mobile/src/components/map/WalkMapPlaceholder.tsx
- mobile/src/components/tracking/WalkMetrics.tsx
- mobile/src/components/ui/StatCard.tsx (commenti aggiornati)
- mobile/src/components/ui/TodaySummaryCard.tsx

**Decisioni:** nessuna (le scale Tailwind esistenti sono la fonte di verità)

**Bug residui (da risolvere con guidelines NativeWind, non blocca il task):**
- Classi bare senza scale per: bg-surface, bg-background, bg-success, bg-success-light, bg-error, bg-error-light, text-error, text-success
- text-[#6C63FF] e bg-[#6C63FF]/10 (valori arbitrari in WalkMetrics.tsx e TodaySummaryCard.tsx)
- Il blocco @theme in global.css non genera utility (feature Tailwind v4)

**Prossimi passi:**
1. Creare guidelines precise su come utilizzare NativeWind v4 + Tailwind v3: solo scale esplicite (50-950) o light/dark keys esplicite
2. Aggiungere scale per success/error (e testare bg-surface/bg-background con le keys light/dark esistenti)
3. M1.4 - image picker (richiede dev build: npx expo run:ios / EAS)
4. M2 - Tracking GPS foreground
5. Dark mode completo (TOKEN_MAP dinamico)

**Gate verificati:** npx expo lint (0 problemi), npx tsc --noEmit, npm test (23/23 pass)

---

### 2026-12-08 — Sessione NativeWind/Tailwind: scale mancanti, classi bare e arbitrari risolti + regole skill (v0.8.0)

**Versione:** 0.8.0

**Attività verificate:**
- **Scale aggiunte in `tailwind.config.js`** (NativeWind v4 usa Tailwind v3 sotto il cofano; le utility si generano solo da `tailwind.config.js`): `success` (50–950), `error` (50–950), `tertiary` (50–950), `coral` (50–950). `surface`/`background` già avevano keys `light`/`dark`.
- **Sostituzioni di classi bare** (verificate con Tailwind CLI: tutte le utility nuove generano CSS):
  - `bg-surface` → `bg-surface-light`
  - `bg-background` → `bg-background-light`
  - `bg-success-light` → `bg-success-50` (`#E8F5E9`)
  - `bg-error-light` → `bg-error-50` (`#FDEDEC`)
  - `text-success` → `text-success-600` (`#388E3C`)
  - `text-error` → `text-error-600` (`#D32F2F`)
- **Valori arbitrari sostituiti** (nuove scale `tertiary`, `coral`):
  - `text-[#6C63FF]` → `text-tertiary-400`, `bg-[#6C63FF]/10` → `bg-tertiary-400/10`
  - `text-[#FF6B6B]` → `text-coral-400`, `bg-[#FF6B6B]/10` → `bg-coral-400/10`
- **Token semantici non generati** (erano usati nel codice ma assenti in `tailwind.config.js`), mappati sulle scale esistenti:
  - `text-text-primary` → `text-neutral-900` (`#171717`)
  - `text-text-secondary` → `text-neutral-600` (`#525252`)
  - `text-text-muted` → `text-neutral-500` (`#737373`)
  - `border-border` → `border-neutral-200` (`#E5E5E5`)
- **Skill `nativewind` aggiornato** (regole fissate, non solo best practice):
  - `SKILL.md`: setup corretto (babel senza reanimated plugin, `global.css` con sintassi Tailwind v3 `@tailwind`, nota che `@theme` non genera utility), tabella scale disponibili, tabella di mapping semantici, regole anti-bare e anti-arbitrary estese.
  - `references/tokens-and-dark-mode.md`: riscritto (prima documentava il vecchio `@theme` in `global.css`).
- Verificato con script che nessun token di classe usato nel codice resta senza utility generata (falsi positivi: nomi icona, import).

**File toccati:**
- `mobile/tailwind.config.js` (scale `success`, `error`, `tertiary`, `coral`)
- `mobile/.agents/skills/nativewind/SKILL.md` (setup, scale table, mapping table, regole estese)
- `mobile/.agents/skills/nativewind/references/tokens-and-dark-mode.md` (riscritto)
- `mobile/src/app/walk/track.tsx`, `mobile/src/app/dog.tsx`, `mobile/src/app/dog/edit.tsx`
- `mobile/src/app/(tabs)/index.tsx`, `mobile/src/app/(tabs)/schedule.tsx`, `mobile/src/app/(tabs)/stats.tsx`, `mobile/src/app/(tabs)/history.tsx`, `mobile/src/app/(tabs)/walk.tsx`
- `mobile/src/components/ui/{SettingsSection,PeriodSelector,ScheduleItem,NextWalkCard,StatCard,DogProfileCard,LastActivityCard,HistoryItem,TodaySummaryCard,WeeklyChart,SettingsItem}.tsx`
- `mobile/src/components/map/WalkMapPlaceholder.tsx`, `mobile/src/components/tracking/WalkControls.tsx`, `mobile/src/components/tracking/WalkMetrics.tsx`
- `PROJECT_LOG.md`

**Decisioni architetturali:**
- Le scale Tailwind (50–950) e le keys `light`/`dark` di `surface`/`background` sono la fonte di verità; il blocco `@theme` in `global.css` resta ma è documentato come inerte (feature Tailwind v4)
- Mappatura semantiche fissa e documentata nella skill (nessun nuovo token "magico" tipo `text-text-primary`)
- Valori hardcoded residui in `style` prop / prop `color` (es. `'#E5E5E5'`, `'#737373'`, `'#D32F2F'`) restano light-theme statici (limitation nota, per il dark mode servirà TOKEN_MAP dinamico)

**Prossimi passi:**
1. M1.4 — image picker (richiede dev build: `npx expo run:ios` / EAS)
2. M2 — Tracking GPS foreground
3. Dark mode completo (TOKEN_MAP dinamico per i punti con valori hardcoded)

**Gate verificati:** `npx expo lint` ✅ (0 problemi), `npx tsc --noEmit` ✅, `npm test` ✅ (23/23 pass)
**Rischi aperti:** valori hardcoded residui in `style` prop / prop `color` (light-theme statici, dark mode non applicato a quei punti); verifica visiva dark mode su device non ancora eseguita.

---

### 2026-12-12 — Sessione Regole operative: Vertical Slicing e Agent Loop Guard formalizzate (v0.9.0)

**Versione:** 0.9.0

**Attività verificate:**
- Formalizzate le due proposte in `AGENTS.md` (regole operative versionate):
  - **§10 Vertical Slicing**: ogni task = una schermata/feature alla volta (UI + logica + test + tipi insieme), max 5–7 file per task, nessun refactoring laterale durante la feature, layout-first (layout e logica insieme), verifica mirata sui file toccati
  - **§11 Agent Loop Guard**: circuit breaker — dopo **3 tentativi** sullo stesso dubbio (stesso file / stessa API / stesso pattern di ricerca) l'agente si ferma e produce output strutturato (dubbio, tentativi, 3 opzioni pro/contro, richiesta); eccezioni: cambio area, file assente da CODEMAP (max 1 retry) e skill/doc letto
- Aggiornato l'indice dei riferimenti (§8 di `AGENTS.md`)

**File toccati:**
- `AGENTS.md` (§10, §11, indice §8)
- `PROJECT_LOG.md`

**Decisioni architetturali:**
- Le regole di sviluppo (scope limitato, vertical slicing, loop guard) sono parte del contratto AGENTS.md, non convenzione informale, per rendere la policy verificabile e ripetibile
- Soglia del loop guard = 3 (coerente con G4: >3 ricerche sullo stesso tema = segno di buco nel CODEMAP)
- Il messaggio di stop del loop guard è uno template standard (dubbio + tentativi + 3 opzioni + richiesta) così l'umano risponde in 1 click

**Prossimi passi:** nessuno (task di documentazione; le regole non bloccano M1.4 e M2)

**Gate verificati:** task documentale (solo `AGENTS.md` e `PROJECT_LOG.md` modificati); nessun codice toccato, gate §3 non applicabili
**Rischi aperti:** nessuno nuovo introdotto (le regole sono documentali; eventuali violazioni si verificano per revisione dei task)

---

### 2026-12-08 — Sessione SafeLayout: layout safe per tutte le schermate (v0.10.0)

**Versione:** 0.10.0
**Attività verificate:**
- Aggiunto componente `SafeLayout` (`mobile/src/components/ui/SafeLayout.tsx`): wrapper su `SafeAreaView` di `react-native-safe-area-context`, con `edges={['top']}` e `mode="padding"` (la parte superiore viene spostata sotto gli indicatori della status bar: ora, batteria, notch); props opzionali `edges` e `style`; default `flex: 1` sul container
- Applicato in `mobile/src/app/_layout.tsx`: `<SafeLayout>` avvolge l'intero `<Stack>`, così tutte le schermate (tabs, dog, walk/track, dog/edit) hanno il top al di sotto degli indicatori
- Verificato che `react-native-safe-area-context@5.11.1` è già una dipendenza (modulo Expo gestito, incluso in Expo Go); nessun nuovo package da installare; expo-router fornisce già il SafeAreaProvider (SafeAreaProviderCompat nei view dello Stack)
- Gate: `npx expo lint` ✅, `npx tsc --noEmit` ✅, `npm test` ✅ (23/23 pass)

**File toccati:**
- `mobile/src/components/ui/SafeLayout.tsx` (nuovo)
- `mobile/src/app/_layout.tsx`
- `mobile/CODEMAP.md`

**Decisioni architetturali:**
- Il wrapper è applicato a livello di root layout (avvolge l'intero `<Stack>`) per coprire tutte le schermate con un unico punto, in linea con il vincolo Vertical Slicing (max 5–7 file per task)
- Default del componente: solo edge top, mode padding, container `flex: 1`; i paddingTop già presenti nelle singole schermate (es. 16, py-4) restano invariati

**Prossimi passi:**
1. Verifica su dispositivo reale (Expo Go) con notch/status bar per confermare che il top di ogni schermata è sotto gli indicatori

**Gate verificati:** `npx expo lint` ✅ (0 problemi), `npx tsc --noEmit` ✅, `npm test` ✅ (23/23 pass)
**Rischi aperti:** test di rendering del componente SafeLayout non eseguiti (react-test-renderer@19.3.0 non installabile — limitazione già documentata nelle sessioni precedenti)

---

### 2026-12-08 — Sessione Guida Testing con Account Apple Gratuito (v0.11.0)

**Versione:** 0.11.0

**Attività verificate:**
- Creata guida `TESTING_GUIDE_FREE_APPLE.md` (root): prerequisiti, due modalità di test (simulatore iOS vs device fisico), limiti del account gratuito (firma 7 giorni, niente TestFlight/APNs), comandi utili, tabella "cosa funziona" per simulatore e per device, permessi da concedere, estratti `app.json`/`eas.json`, test Jest, flusso di lavoro consigliato, checklist pre-commit, troubleshooting, riferimenti
- Verificato il contenuto (strutture markdown, tabelle, code block) e la formattazione delle sezioni
- Passi da eseguire sul Mac/iPhone (prima volta, da verificare): 1) `open -a Xcode` + aggiungi Apple ID (Settings → Accounts, "Personal Team"); 2) `xcrun devicectl list devices` (iPhone collegato via USB, "Trust this computer" accettato); 3) `cd /Users/giancarlo.gerbaz/dev/walkmydog/mobile && npx expo run:ios --device` (prima volta 5-15 min, successive ~2-3 min); rinnovo firma ogni 7 giorni con lo stesso comando; simulatore: `npx expo start --ios`

**File toccati:**
- `TESTING_GUIDE_FREE_APPLE.md` (nuovo)
- `CODEMAP.md` (entry nuova per la guida)

**Decisioni architetturali:**
- Documentazione separata per account gratuito: il workflow gratuito copre 100% dell'MVP
- Il passaggio a $99/anno resta obbligatorio solo per TestFlight, push APNs, firme annuali

**Roadmap aggiornata:** invariata; M1.4 e M2 restano prossimi (con account gratuito si usano `npx expo run:ios --device` per le feature native)

**Rischi aperti:** firma scade in 7 giorni (renovo con `npx expo run:ios --device`); niente TestFlight/APNs con account gratuito

---

### 2026-12-08 — Sessione Pianificazione M1.4 (image picker) (v0.12.0)

**Versione:** 0.12.0

**Attività verificate:**
- Pianificazione del task M1.4 (image picker per la foto del profilo cane) dopo la creazione della guida di testing con account Apple gratuito
- Verificato che con account gratuito il dev build è possibile via `npx expo run:ios --device` (firma 7 giorni, rinnovo con lo stesso comando); quindi M1.4 non è più bloccato in modo permanente
- File previsti per M1.4 (Vertical Slicing, max 5-7): `mobile/src/app/dog/edit.tsx`, nuovo componente per il picker (es. `ImagePickerButton` in `mobile/src/components/ui/`), mock `expo-image-picker` nei test (pattern in `mobile/.agents/skills/testing/references/mocking-native.md`), test associati

**File toccati:**
- `PROJECT_LOG.md`

**Decisioni architetturali:**
- M1.4 può procedere una volta disponibile un dev build (`npx expo run:ios --device` o `eas build --profile development`)
- L'apertura della galleria/fotocamera resta manuale su device; nei test Jest si mocka `expo-image-picker`

**Roadmap aggiornata:** M1.4 spostato in "In coda" (prossimo task operativo, dipende da dev build)

**Rischi aperti:** firma scade in 7 giorni (renovo con `npx expo run:ios --device`); dev build locale richiede Xcode in locale; niente TestFlight/APNs con account gratuito
