# Skill: nativewind

**Use when:** scrivi UI, styling, theming, dark mode, responsive, CSS variables, migration da StyleSheet, interop librerie terze.

## Quick reference
- `className` su componenti RN (View, Text, Pressable, ScrollView, ecc.)
- NativeWind v4 usa **Tailwind v3** sotto il cofano: le utility si generano da `tailwind.config.js`
- `nativewind/babel` plugin + `withNativeWind` in `metro.config.js`
- **REGOLA D'ORO:** `var(--color-...)` funziona **SOLO in `className`**, **NON** in `style={{...}}` né `StyleSheet.create()`

## Setup (già fatto in M0)

```js
// metro.config.js
const { withNativeWind } = require('nativewind/metro');
module.exports = withNativeWind(config, { input: './global.css' });
```

```js
// babel.config.js
module.exports = function (api) {
  api.cache(true);
  return {
    presets: [['babel-preset-expo', { jsxImportSource: 'nativewind' }], 'nativewind/babel'],
    plugins: [],
  };
};
```

```css
/* global.css — Tailwind v3 syntax (NativeWind v4 usa Tailwind v3 sotto il cofano) */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

**Attenzione:** il blocco `@theme` in `global.css` è una feature Tailwind v4 e **non genera utility class**. Le utility vanno definite in `tailwind.config.js` (scale), non in `global.css`.

## Scale disponibili (fonte di verità: `tailwind.config.js`)

| Token | Struttura | Utility di esempio |
|---|---|---|
| `primary` | scala 50–950 | `bg-primary-500`, `text-primary-500` |
| `secondary` | scala 50–950 | `bg-secondary-500`, `text-secondary-500` |
| `neutral` | scala 50–950 | `bg-neutral-200`, `text-neutral-500` |
| `surface` | keys `light`/`dark` | `bg-surface-light`, `bg-surface-dark` |
| `background` | keys `light`/`dark` | `bg-background-light`, `bg-background-dark` |
| `success` | scala 50–950 | `bg-success-50`, `text-success-600` |
| `error` | scala 50–950 | `bg-error-50`, `text-error-600` |
| `tertiary` | scala 50–950 | `text-tertiary-400`, `bg-tertiary-400/10` |
| `coral` | scala 50–950 | `text-coral-400`, `bg-coral-400/10` |

## Mapping semantici (classi bare → classi scale)

| Classe da sostituire | Nuova classe | Valore |
|---|---|---|
| `bg-surface` | `bg-surface-light` | `#FFFFFF` |
| `bg-background` | `bg-background-light` | `#F9FAF7` |
| `bg-success-light` | `bg-success-50` | `#E8F5E9` |
| `bg-error-light` | `bg-error-50` | `#FDEDEC` |
| `text-success` | `text-success-600` | `#388E3C` |
| `text-error` | `text-error-600` | `#D32F2F` |
| `text-[#6C63FF]` | `text-tertiary-400` | `#6C63FF` |
| `bg-[#6C63FF]/10` | `bg-tertiary-400/10` | `#6C63FF` a 10% |
| `text-[#FF6B6B]` | `text-coral-400` | `#FF6B6B` |
| `bg-[#FF6B6B]/10` | `bg-coral-400/10` | `#FF6B6B` a 10% |
| `text-text-primary` | `text-neutral-900` | `#171717` |
| `text-text-secondary` | `text-neutral-600` | `#525252` |
| `text-text-muted` | `text-neutral-500` | `#737373` |
| `border-border` | `border-neutral-200` | `#E5E5E5` |

**Regola:** mai classi bare (senza shade) e mai colori arbitrari (`[#...]`) quando una scala esiste.

## Usage patterns

### Basic
```tsx
<View className="flex-1 bg-background-light p-4">
  <Text className="text-heading-md text-neutral-900">Ciao</Text>
</View>
```

### Dark mode
```tsx
// Automatic via prefers-color-scheme (CSS in global.css)
// Or manual toggle:
document.documentElement.classList.toggle('dark');
```

### Responsive
```tsx
<View className="w-full md:w-1/2 lg:w-1/3" />
```

### Conditional / state-based
```tsx
<View className={isActive ? 'bg-primary-500' : 'bg-surface-light'} />
```

## ⚠️ REGOLE CRITICHE (anti-allucinazione)

| ❌ NON fare | ✅ Invece |
|-------------|-----------|
| `style={{ backgroundColor: 'var(--color-primary)' }}` | `className="bg-primary-500"` |
| `StyleSheet.create({ box: { backgroundColor: 'var(--color-primary)' }})` | `className="bg-primary-500"` + `StyleSheet` solo per valori statici non-Tailwind |
| `color: 'var(--color-text-primary)'` in style prop | `className="text-neutral-900"` su `<Text>` |
| `backgroundColor: 'var(--color-surface)'` in style prop | `className="bg-surface-light"` su `<View>` |
| Classi bare senza shade: `bg-primary`, `text-primary`, `bg-surface`, `bg-background`, `bg-success`, `bg-error`, `text-success`, `text-error`, `bg-success-light`, `bg-error-light` | **Sempre** shade esplicito: `bg-primary-500`, `text-primary-500`, `bg-surface-light`, `bg-background-light`, `bg-success-50`, `bg-error-50`, `text-success-600`, `text-error-600` |
| Colori arbitrari: `text-[#6C63FF]`, `bg-[#6C63FF]/10`, `text-[#FF6B6B]` | Token delle scale: `text-tertiary-400`, `bg-tertiary-400/10`, `text-coral-400` |

**Perché:** NativeWind v4 usa Tailwind v3 sotto il cofano. Le utility si generano **solo** da `tailwind.config.js`: scale complete (50–950) o key `light`/`dark` per `surface`/`background`. Le CSS variables sono risolte **solo** nel plugin Babel durante la trasformazione `className`. Nello `style` prop JS passano come stringa letterale → RN non le risolve.

## Workaround per colori dinamici negli style

Se serve proprio `style` prop (es. animazioni, layout calcolati):

```tsx
// 1. Usa hook per ottenere il valore risolto
import { useColorScheme } from '@/hooks/use-color-scheme';
const colors = useMemo(() => ({
  primary: '#7CB330',
  background: isDark ? '#121212' : '#F9FAF7',
}), [isDark]);

<View style={{ backgroundColor: colors.background }} />;

// 2. Oppure mappa token → valore statico
const TOKEN_MAP = {
  primary: '#7CB330',
  surface: '#FFFFFF',
  // ...
};
style={{ backgroundColor: TOKEN_MAP.primary }}
```

## Interop librerie terze
```tsx
// react-native-svg: className su <Svg>, <Rect>, <Circle>, ecc.
<Svg className="w-full h-64">
  <Circle className="fill-primary" cx={50} cy={50} r={40} />
</Svg>

// react-native-maps / react-native-open-maps: usa className sul container
<MapView className="flex-1 rounded-xl" />

// Librerie senza className: wrapper component
const StyledMap = ({ children, ...props }) => (
  <View className="flex-1">{children}</View>
);
```

## Migration da StyleSheet
1. `StyleSheet.create({ box: { padding: 16 }})` → `className="p-4"`
2. `style={[styles.box, { marginTop: 8 }]}` → `className="p-4 mt-2"`
3. Temi: definisci scale in `tailwind.config.js` (non `@theme` in `global.css`), usa `className="bg-primary-500 text-white"`

## References
- `references/tokens-and-dark-mode.md` — design token, CSS variables, dark mode, **pattern corretti per style prop**
- NativeWind v4 docs: https://www.nativewind.dev/
- Tailwind v3: https://v3.tailwindcss.com/