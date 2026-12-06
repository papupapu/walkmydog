# Skill: Testing (Jest + React Native Testing Library)

**Use when:** writing or modifying tests, setting up test config, mocking native modules, adding test utilities.

---

## Stack
- **Jest** (via `jest-expo` preset)
- **React Native Testing Library** (`@testing-library/react-native`)
- **jest-native** matchers (`toBeOnScreen`, `toHaveTextContent`, etc.)

---

## Conventions (binding)

| Regola | Dettaglio |
|--------|-----------|
| **Colocation** | `foo.ts` → `foo.test.ts` accanto; `Component.tsx` → `Component.test.tsx` accanto. Niente cartella `__tests__` separata. |
| **Scope** | Testano **il comportamento cambiato**, non e2e ampi. Nuova feature/logica ⇒ almeno 1 test per la logica di dominio (utils, hooks, DB ops, reducers). |
| **Naming** | `*.test.ts` / `*.test.tsx` (Jest default `testMatch`). |
| **Gate** | `npx expo lint && npx tsc --noEmit && npm test` verdi prima di chiudere un task. |
| **Mock nativi** | Riusare i mock in `references/mocking-native.md`. Non reinventare mock per `expo-sqlite`, `expo-location`, `expo-notifications`, `expo-task-manager`. |
| **Async** | `async/await` + `waitFor` / `findBy*` per asserzioni async. No `act()` manuale salvo casi edge. |
| **Snapshot** | Solo per UI stabili (design system). Non per logica o dati. |

---

## Struttura file
```
mobile/.agents/skills/testing/
├── SKILL.md                    # questo file
├── references/
│   ├── jest-expo-setup.md      # config Jest, preset, transform, moduleNameMapper
│   └── mocking-native.md       # mock riusabili per moduli Expo nativi
```

---

## Riferimenti veloci
- `jest.config.js` (root mobile) → preset `jest-expo`, `moduleNameMapper: { '^@/(.*)$': '<rootDir>/src/$1' }`
- `jest.setup.js` → `@testing-library/jest-native`, mock `expo-router`, silencing act warnings
- `package.json` scripts: `test`, `test:watch`, `test:coverage`