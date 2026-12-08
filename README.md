# WalkMyDog 🐕

App mobile per organizzare, registrare e ricordare le passeggiate con il proprio cane. MVP offline-first con tracking GPS, reminder locali e statistiche.

## 🎯 Visione

WalkMyDog è un'app mobile per iOS e Android che aiuta i proprietari di cani a:
- **Programmare** le uscite con reminder ricorrenti
- **Tracciare** il percorso GPS in tempo reale (anche in background)
- **Consultare** lo storico con mappe, distanze e durate
- **Visualizzare** statistiche giornaliere/settimanali/mensili

Priorità: esperienza quotidiana semplice, GPS affidabile, dati sempre disponibili offline.

## 🛠 Stack Tecnologico

| Area | Tecnologia |
|------|------------|
| **Framework** | React Native + **Expo SDK 58** |
| **Linguaggio** | TypeScript (strict mode) |
| **Styling** | **NativeWind 4** (Tailwind CSS 3.4) |
| **Navigazione** | **Expo Router** (file-based routing) |
| **Server State** | **TanStack Query v5** + AsyncStorage persistence |
| **Client State** | **Zustand v5** + Immer middleware |
| **Database** | **expo-sqlite** (SQLite sincrono, offline-first) |
| **GPS/Location** | **expo-location** + **expo-task-manager** (foreground service) |
| **Notifiche** | **expo-notifications** (locali, scheduling ricorrente) |
| **Mappe** | **react-native-open-maps** (OpenStreetMap, zero API key) |
| **Charts** | **react-native-svg** |
| **Build/Deploy** | **EAS Build / EAS Submit / EAS Update** |

> **Niente backend nell'MVP** — SQLite locale come source of truth. Sync cloud = **gate beta obbligatorio** (ADR-002).

## 📁 Struttura Progetto

```
walkmydog/
├── AGENTS.md                 # Regole operative per agenti
├── CODEMAP.md                # Indice spaziale del codice
├── PROJECT_LOG.md            # Diario sessioni, ADR, roadmap
├── ADR_TEMPLATE_WALKMYDOG.md # Template decisioni architetturali
├── brief.txt                 # Brief originale
└── mobile/                   # App Expo
    ├── app.json              # Config Expo (scheme, plugins, permissions)
    ├── package.json
    ├── tsconfig.json
    ├── babel.config.js
    ├── metro.config.js
    ├── tailwind.config.js    # Design tokens "natura/amichevole"
    ├── global.css            # CSS variables + Tailwind @import
    ├── .editorconfig / .gitignore
    ├── src/
    │   ├── app/              # Expo Router routes
    │   │   ├── _layout.tsx           # Root layout (providers, stack)
    │   │   ├── (tabs)/_layout.tsx    # Bottom tabs navigator
    │   │   ├── (tabs)/index.tsx      # Home
    │   │   ├── (tabs)/walk.tsx       # Passeggiata
    │   │   ├── (tabs)/schedule.tsx   # Programma
    │   │   ├── (tabs)/history.tsx    # Storico
    │   │   ├── (tabs)/stats.tsx      # Statistiche
    │   │   ├── dog.tsx               # Profilo cane (route /dog)
    │   │   └── walk/track.tsx        # Tracking attivo
    │   ├── components/
    │   │   ├── providers.tsx         # QueryClient + persistence
    │   │   ├── ui/                   # 15+ componenti riutilizzabili
    │   │   ├── map/                  # Map placeholder
    │   │   └── tracking/             # Metriche + controlli tracking
    │   ├── features/
    │   │   ├── tracking/             # useWalkTracking hook
    │   │   ├── walks/                # (da implementare M1)
    │   │   ├── schedule/             # (da implementare M5)
    │   │   ├── stats/                # (da implementare M6)
    │   │   └── dog/                  # (da implementare M1)
    │   ├── hooks/
    │   │   └── use-color-scheme.ts
    │   ├── lib/
    │   │   ├── db.ts                 # Schema SQLite + init
    │   │   ├── db-operations.ts      # CRUD walks/dogs/reminders
    │   │   ├── geo.ts                # Haversine, format, Douglas-Peucker
    │   │   └── index.ts
    ├── .agents/skills/               # 8 skills + 6 references
    │   ├── expo-router/
    │   ├── nativewind/
    │   ├── tanstack-query/
    │   ├── zustand/
    │   ├── eas-build/
    │   ├── expo-location-background/
    │   ├── expo-notifications/
    │   └── osm-maps/
    └── assets/                       # Icone, splash, foreground-icon
```

## 🚀 Quick Start

### Prerequisiti
- Node.js 20+
- pnpm (o npm/yarn)
- **Development build** obbligatoria per GPS background (Expo Go non supporta foreground service)

### Installazione
```bash
cd mobile
pnpm install          # o npm install
```

### Development Build (richiesto per GPS)
```bash
# iOS
pnpm expo run:ios

# Android
pnpm expo run:android
```

> ⚠️ **Expo Go non funziona** per il tracking GPS in background (serve foreground service Android + background modes iOS).

### Dev Server
```bash
pnpm expo start
```

### Comandi Utili
```bash
pnpm expo lint        # ESLint
pnpm tsc --noEmit     # Type check
pnpm expo-doctor      # Diagnostica dipendenze
```

## 🎨 Design System

**Colori** (da `tailwind.config.js` + `global.css`):
- **Primary**: Verde bosco `#7CB330` (natura)
- **Secondary**: Ambra `#FFC107` (calore, collare)
- **Light/Dark mode**: Automatico via `prefers-color-scheme` + toggle manuale

**Regola NativeWind**: `var(--color-...)` funziona **solo in `className`**, **NON** in `style={{...}}` né `StyleSheet.create()`. Usa `className="bg-primary text-white"` o palette JS per `style` prop.

## 🗺 Architettura Decisioni (ADR)

| ADR | Titolo | Stato |
|-----|--------|-------|
| ADR-001 | Offline-first: SQLite locale come source of truth | ✅ Accettato |
| ADR-002 | Sync cloud = gate uscita beta (release blocker) | ✅ Accettato |
| ADR-003 | Tracking: foreground service + "when in use" | ✅ Accettato |
| ADR-004 | Mappe: OSM gratis via react-native-open-maps | ✅ Accettato |
| ADR-005 | Stack: Expo 58 + NativeWind + TanStack Query + Zustand | ✅ Accettato |

Vedi `ADR_TEMPLATE_WALKMYDOG.md` per template completo.

## 🛣 Roadmap

| Milestone | Descrizione | Stato |
|-----------|-------------|-------|
| **M0** | Scaffolding, config, skills | ✅ Done |
| **M0.5** | 8 skills + 6 references + fix NativeWind | ✅ Done |
| **M1** | Profilo cane + Home (dati reali SQLite) | 🔄 Next |
| **M2** | Tracking GPS foreground (mappa OSM + metriche) | ⏳ |
| **M3** | Tracking background (foreground service, permessi, batteria) | ⏳ **Rischio alto** |
| **M4** | Storico + dettaglio | ⏳ |
| **M5** | Reminder locali (scheduling ricorrente) | ⏳ |
| **M6** | Statistiche aggregate + grafici | ⏳ |
| **🚩 Gate Beta** | **Sync cloud obbligatorio** (Supabase vs NestJS) | 🔒 **Blocker** |

## 🛠 Skills Disponibili

In `mobile/.agents/skills/` — leggi **prima** di toccare l'area:

| Skill | Trigger | Reference |
|-------|---------|-----------|
| `expo-router` | Route, navigation, typed routes | `references/typed-routes.md` |
| `nativewind` | Styling, theme, dark mode | `references/tokens-and-dark-mode.md` |
| `tanstack-query` | Server state, SQLite queries | `references/sqlite-queries.md` |
| `zustand` | Client state, persist | — |
| `expo-location-background` | GPS, foreground service | `references/foreground-service.md` |
| `expo-notifications` | Local notifications, WEEKLY trigger | `references/recurring-scheduling.md` |
| `osm-maps` | OSM, polyline, MapLibre | `references/polyline-and-performance.md` |
| `eas-build` | Build, credentials, OTA | — |

## 🔧 Comandi Verificati (Gate Obbligatori)

```bash
cd mobile
pnpm expo lint        # ESLint (expo-config)
pnpm tsc --noEmit     # TypeScript strict
# Entrambi devono passare prima di chiudere un task
```

## 📖 Documentazione Chiave

- `AGENTS.md` — Regole operative complete
- `CODEMAP.md` — Indice spaziale (entry point, export, skill ref)
- `PROJECT_LOG.md` — Diario sessioni, ADR, rischi
- `mobile/AGENTS.md` — Expo/RN specifico
- `mobile/.agents/skills/<skill>/SKILL.md` — Quick reference per skill
- `mobile/.agents/skills/<skill>/references/*.md` — Dettagli tecnici

## 🤝 Contribuire

1. Leggi `AGENTS.md` + `mobile/AGENTS.md`
2. Controlla skill rilevante in `mobile/.agents/skills/`
3. Scrivi codice → `pnpm expo lint && pnpm tsc --noEmit`
4. Aggiorna `PROJECT_LOG.md` + `CODEMAP.md` se nuovi file

## 📄 Licenza

MIT License — vedi `mobile/LICENSE`

---

**WalkMyDog** — Sviluppato con ❤️ per i nostri amici a quattro zampe 🐾