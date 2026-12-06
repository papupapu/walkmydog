# Jest + Expo Setup Reference

## Config attuale (`jest.config.js`)

```js
module.exports = {
  preset: 'jest-expo',
  transformIgnorePatterns: [
    'node_modules/(?!(jest-|@react-native|react-native|@expo|expo|@testing-library)/)',
  ],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  setupFilesAfterSetup: ['<rootDir>/jest.setup.js'],
  testMatch: ['**/__tests__/**/*.test.[jt]s?(x)', '**/?(*.)+(spec|test).[jt]s?(x)'],
  testPathIgnorePatterns: ['<rootDir>/node_modules/', '<rootDir>/.expo/'],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/app/**', // routes sono testate via integration/e2e
  ],
  coverageThreshold: {
    global: { branches: 0, functions: 0, lines: 0, statements: 0 },
  },
};
```

## Punti chiave

- **Preset `jest-expo`**: gestisce babel, metro, react-native-web, polyfill globali.
- **`transformIgnorePatterns`**: assicura che i moduli ESM in `node_modules` (es. `@expo/*`, `react-native*`) siano transpilati.
- **`moduleNameMapper`**: risolve alias `@/` → `src/` (coerente con `tsconfig.json` paths).
- **`setupFilesAfterSetup`**: carica `jest.setup.js` per jest-native, mock router, silencing.
- **Coverage**: esclusi `src/app/**` (route) e file `.d.ts`. Soglie a 0 per ora — si alzano quando la suite matura.

## Scripts `package.json`
```json
"test": "jest",
"test:watch": "jest --watch",
"test:coverage": "jest --coverage"
```

## Aggiungere un nuovo mock globale
1. Aggiungi in `jest.setup.js` (es. `jest.mock('expo-foo', ...)`).
2. Se è un modulo nativo complesso, crea un file in `references/mocking-native.md` e importalo nel setup.

## Troubleshooting comune
| Sintomo | Causa | Fix |
|---------|-------|-----|
| `SyntaxError: import` in node_modules | `transformIgnorePatterns` mancante | Aggiungi il pacchetto alla regex |
| `moduleNameMapper` non risolve `@/` | `jest.config.js` non letto | Verifica `jest --showConfig` |
| `act()` warnings | State updates non wrappati | `waitFor` / `findBy*` o silencing in setup |
| Mock non applicato | `jest.mock` dopo import | `jest.mock` **prima** di `import` nel test file |