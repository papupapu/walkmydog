# AGENTS.md — WalkMyDog

> **Leggi questo file per primo.** Contiene le regole operative per lavorare su questo repo in modo veloce, corretto ed economico.

---

## 1. Contesto rapido
- **Progetto**: app mobile per passeggiate col cane — React Native (Expo 58) + SQLite locale (offline-first)
- **Stato aggiornato**: `PROJECT_LOG.md` (fonte di verità per roadmap, decisioni, sessioni)
- **Stack versionato** (non fidarti della memoria — vedi §2):
  - Expo SDK 58 · React Native 0.88 · React 19.3
  - NativeWind 4 (Tailwind 3.4) · Expo Router · TanStack Query · Zustand
  - expo-location + expo-task-manager (tracking GPS background)
  - expo-notifications (reminder locali)
  - expo-sqlite (persistenza locale)
  - react-native-open-maps (mappe OSM gratis, no API key)

---

## 2. Regola #1 — Non allucinare: usa skill e docs versionati
Lo stack è **giovane e in rapida evoluzione**. Le API che ricordi sono probabilmente obsolete.

| Area | Cosa fare |
|------|-----------|
| **Expo / RN** | Leggi `mobile/AGENTS.md` e le skill `mobile/.agents/skills/` (expo-router, nativewind, tanstack-query, zustand, eas-build, **expo-location-background**, **expo-notifications**, **osm-maps**, **testing**). Prima di toccare un'API Expo: `npx expo install <pkg>` (risolve versioni compatibili), consulta `https://docs.expo.dev/versions/v58.0.0/` o `https://docs.expo.dev/llms.txt`. |
| **SQLite / DB** | Usa `expo-sqlite` con API sincrone (`execSync`, `runSync`, `getAllSync`). Niente ORM pesanti per l'MVP. |
| **Generale** | Se non sei sicuro, **cerca nel codice esistente** o **chiedi** — non inventare. |

---

## 2-bis. Come usare le skill (protocollo)

Le skill sono file Markdown in `.agents/skills/<skill>/SKILL.md` + `references/`. Non sono plugin: vanno **lette** con i tool file.

**Ordine di lettura obbligatorio**
1. `AGENTS.md` (root) → `mobile/AGENTS.md`
2. `SKILL.md` della skill dell'area (il campo `description` è il trigger)
3. Solo i `references/*.md` citati dal `SKILL.md` che servono al task (progressive disclosure)

**Chi le apre**
- **Automatico**: l'agente le apre da solo quando il task rientra nel trigger `Use when…` della `description`.
- **Esplicito**: su richiesta dell'utente ("usa la skill X") l'agente le apre sempre.

**Regole**
- Se il task tocca un'area con skill, la skill si legge **prima** di scrivere codice.
- Se la skill manca: non inventare — cerca nel codice esistente o chiedi, e proponi di crearla.
- Ogni nuova skill va aggiunta alla tabella §2 e ai riferimenti §8.
- `SKILL.md` breve (≤ ~150 righe); i dettagli in `references/`.

---

## 2-ter. CODEMAP — Indice spaziale del codice

`CODEMAP.md` (root) è l'**indice**; il lookup per-progetto è in `mobile/CODEMAP.md` (per "dove sta X": entry point, export principali, skill di riferimento). Percorsi relativi alla root del repo.

**Regola**: per qualsiasi domanda "dove si tocca per…" / "dove è definito…", leggi **prima** `mobile/CODEMAP.md` (e i `AGENTS.md` dei sotto-progetti). È un hint, non una prova: apri il file prima di affermare valori o che qualcosa manca.

**Manutenzione**: aggiorna `CODEMAP.md` **a fine task** (incluso nel DoD §5) **solo se** hai aggiunto, rinominato o cancellato file. Non serve aggiornarlo per modifiche interne a file esistenti.

---

## 2-quater. Growth Gates — Soglie automatiche per far evolvere la documentazione

Non devi ricordarle: le controllo io a inizio sessione (comandi `find`/`wc` banali). Se scattano, eseguo l'azione e la annoto in `PROJECT_LOG.md`.

| Gate | Trigger (misurabile) | Azione automatica |
|------|----------------------|-------------------|
| **G1** | `mobile/src` > **40 file** | Split in `mobile/CODEMAP.md` (root diventa indice) |
| **G2** | `CODEMAP.md` > **150 righe / 8 KB** | Split per sotto-progetto + indice in root |
| **G3** | Un singolo modulo/feature > **10 file** | Aggiungi `CLAUDE.md` di feature (pattern casa.it) |
| **G4** | In una sessione faccio **> 3 ricerche "dove sta X"** sullo stesso tema | Il CODEMAP ha un buco → lo aggiorno (segno nel log) |
| **G5** | Un path citato nel CODEMAP **non esiste** (staleness) → **2 volte** | Introduco checker deterministico `check-docs.mjs` (zero token, zero dep) |

Le soglie G1–G3 le verifico con comandi a inizio task se il task tocca codice. G4–G5 emergono mentre lavoro. Il checker (G5) si aggiunge **solo quando serve davvero**.

---

## 3. Comandi verificati (gate obbligatori)

### Mobile (`mobile/`)
```bash
npx expo install <pkg>   # SEMPRE invece di npm/yarn/pnpm/bun add
npx expo lint            # eslint (expo-config)
npx tsc --noEmit         # typecheck
npm test                 # jest (unit/integration)
npx expo start           # dev bundler
npx expo-doctor          # diagnostica dipendenze e config
```
**Gate**: `npx expo lint && npx tsc --noEmit && npm test` **devono essere puliti** prima di dichiarare un task completato.

> ⚠️ Se usi bun (`bun.lock` presente), sostituisci `npx` con `bunx`.

---

## 4. Convenzioni di codice (reali, estratte dal repo)

| Regola | Dettaglio |
|--------|-----------|
| **TypeScript** | `strict: true`, no `any` esplicito, `no-floating-promises: error` |
| **Formatting** | 2 spazi, LF, UTF-8 (`.editorconfig` root), ESLint Expo config |
| **Naming** | `camelCase` variabili/funzioni, `PascalCase` componenti/tipi, `kebab-case` file (es. `league-service.ts`, `PlayerCard.tsx`) |
| **Struttura mobile** | Route in `mobile/src/app/` (Expo Router), componenti/hooks/utils **fuori** da `app/` |
| **Dipendenze** | `npx expo install <pkg>` per mobile; valuta prima librerie Expo/React Native first-party |

---

## 5. Definition of Done (DoD)
Un task è **completato** solo se:
- [ ] Build/typecheck/lint verdi (comandi §3)
- [ ] Test coprono il comportamento **cambiato** (non serve e2e broad)
- [ ] `PROJECT_LOG.md` aggiornato (§9 del log: sessione, file toccati, decisioni, roadmap, rischi)
- [ ] CODEMAP aggiornato se file aggiunti/rinominati/cancellati (§2-ter; il lookup è in `mobile/CODEMAP.md`, root è indice)
- [ ] Growth Gates G1–G3 verificati se il task tocca codice (§2-quater)
- [ ] Nessun `console.log` / codice commentato / TODO lasciati nel diff

---

## 6. RCT — Cosa NON fare (Red Flag)

| ❌ Non fare | ✅ Invece |
|-------------|-----------|
| Modificare `ios/` o `android/` (generate da CNG) | Configura in `app.json` / config plugins |
| `npm add <pkg>` in mobile | `npx expo install <pkg>` |
| Aggiungere librerie senza controllare skill/modules first-party | `mobile/AGENTS.md` elenco moduli Expo raccomandati |
| Inventare API / parametri / nomi campi | Leggi codice esistente / schema / chiedi |
| Dichiarare "fatto" senza gate §3 | Esegui i comandi, allega output se serve |
| Lasciare `PROJECT_LOG.md` stale | Aggiorna a fine sessione (protocollo §9) |

---

## 7. Come lavorare con me (agente)
1. **Leggi questo file** + `PROJECT_LOG.md` all'inizio.
2. **Pianifica** se il task è >1 passo (usa `plan_mode`).
3. **Esegui** in Act mode: comandi veri, file veri, verifica gate.
4. **A fine sessione**: aggiorna `PROJECT_LOG.md` (data, attività verificate, file, decisioni, rischi).

---

## 8. Riferimenti veloci
- `PROJECT_LOG.md` — diario, roadmap, ADR, rischi
- `mobile/CODEMAP.md` — indice spaziale del codice mobile (entry point, export, skill ref)
- `mobile/AGENTS.md` — Expo/Router/EAS specifico
- `mobile/.agents/skills/` — 9 skill mobile (`expo-router`, `nativewind`, `tanstack-query`, `zustand`, `eas-build`, `expo-location-background`, `expo-notifications`, `osm-maps`, `testing`)
- `mobile/eslint.config.js`, `tailwind.config.js` — config lint/style
- §2-bis — protocollo invocazione skill
- §2-ter — CODEMAP (consultazione e manutenzione)
- §2-quater — Growth Gates (soglie automatiche)
- §10 — Vertical Slicing (feature verticale per schermata)
- §11 — Agent Loop Guard (circuit breaker per loop agenti)

---

## 9. Protocollo aggiornamento PROJECT_LOG.md (fine sessione)
A ogni fine sessione, aggiungi una sezione datata in `PROJECT_LOG.md` con:
1. **Data** e **versione documento** (semver)
2. **Attività verificate** (cosa è stato fatto, comandi eseguiti, gate passati)
3. **File toccati** (elenco)
4. **Decisioni architetturali** (nuovi ADR, modifiche a decisioni esistenti)
5. **Roadmap aggiornata** (milestone completate, prossime, rischi)
6. **Rischi aperti** (bloccanti, unknown, debiti tecnici)

---

## 10. Vertical Slicing — Sviluppo per schermata (feature verticale)

Ogni task tocca **una schermata/feature alla volta**: UI + logica + test + tipi insieme.

| Regola | Dettaglio |
|--------|-----------|
| **Scope limitato** | Max **5–7 file** per task (route, componenti, hook, service, test, tipi). Se superi → splitti in sottotask. |
| **Isolamento** | Nessun "rifattoraggio laterale" mentre sviluppi la feature. Technical debt → task separato. |
| **Layout-first** | La schermata si costruisce **insieme** al layout (NativeWind/Tailwind). Niente "logica prima, UI dopo". |
| **Verifica** | A fine task, il gate §3 deve restare verde, concentrato sui file toccati. |

**Perché**: riduce contesto cognitivo, evita bachi da interazione tra feature, rende i task PR reviewabili in <10 min.

---

## 11. Agent Loop Guard — Circuit breaker per dubbi ricorrenti

**Problema**: l'agente gira in loop su un dubbio (stesso file, stessa API, stesso pattern) → tempo perso, fix peggiorativi.

### Regola operativa

| Soglia | Azione |
|--------|--------|
| **3 tentativi** sullo **stesso dubbio** (stesso file / stessa API / stesso pattern) | **STOP immediato**. Non riprovare. |

### Cosa conta come "stesso dubbio"
- Stesso file letto/modificato 3+ volte per la stessa incertezza
- Stessa chiamata API / stesso parametro incerto 3+ volte
- Stesso pattern di ricerca (`grep`, `search_codebase`, `read_files`) 3+ volte

### Output obbligatorio allo stop
L'agente **deve** produrre un messaggio strutturato:

```markdown
## 🛑 Loop Guard attivato (3 tentativi)
**Dubbio**: <cosa non è chiaro in 1 riga>
**Tentativi**: <cosa hai provato: letture, ricerche, ipotesi>
**Opzioni**:
1. <opzione A con pro/contro>
2. <opzione B con pro/contro>
3. <opzione C con pro/contro>
**Richiesta**: <scelta numerica o direzione alternativa>
```

### Eccezioni (reset del contatore)
- Cambi **area** del codice (diverso modulo/feature)
- Il dubbio era "file non nel CODEMAP" → aggiorna CODEMAP (G5) e riprovi **1 volta sola**
- Hai **letto la skill/doc pertinente** e ora sai la risposta

### Nota per l'umano
Quando vedi il messaggio 🛑, rispondi solo con il numero dell'opzione (1/2/3) o una direzione breve. L'agente riprende subito.