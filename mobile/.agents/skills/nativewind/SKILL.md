# Skill: nativewind

**Use when:** scrivi UI, styling, theming, dark mode, responsive, CSS variables, migration da StyleSheet, interop librerie terze.

## Quick reference
- `className` su componenti RN (View, Text, Pressable, ScrollView, ecc.)
- Tailwind v4 syntax + CSS variables via `@theme` in `global.css`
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
module.exports = { plugins: ['nativewind/babel', 'react-native-reanimated/plugin'] };
```
```css
/* global.css */
@import "tailwindcss";
@theme {
  --color-primary: #7CB330;
  --color-background: #F9FAF7;
  /* ... */
}
@media (prefers-color-scheme: dark) {
  :root:not(.light) { --color-background: #121212; ... }
}
.light { /* light overrides */ }
```

## Usage patterns

### Basic
```tsx
<View className="flex-1 bg-background p-4">
  <Text className="text-heading-md text-text-primary">Ciao</Text>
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
<View className={isActive ? 'bg-primary' : 'bg-surface'} />
```

## ⚠️ REGOLE CRITICHE (anti-allucinazione)

| ❌ NON fare | ✅ Invece |
|-------------|-----------|
| `style={{ backgroundColor: 'var(--color-primary)' }}` | `className="bg-primary"` |
| `StyleSheet.create({ box: { backgroundColor: 'var(--color-primary)' }})` | `className="bg-primary"` + `StyleSheet` solo per valori statici non-Tailwind |
| `color: 'var(--color-text-primary)'` in style prop | `className="text-text-primary"` su `<Text>` |
| `backgroundColor: 'var(--color-surface)'` in style prop | `className="bg-surface"` su `<View>` |

**Perché:** NativeWind compila `className` → oggetti stile RN. Le CSS variables sono risolte **solo** nel plugin Babel durante la trasformazione `className`. Nello `style` prop JS passano come stringa letterale → RN non le risolve.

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
3. Temi: sposta colori in `global.css` `@theme`, usa `className="bg-primary text-white"`

## References
- `references/tokens-and-dark-mode.md` — design token, CSS variables, dark mode, **pattern corretti per style prop**
- NativeWind v4 docs: https://www.nativewind.dev/
- Tailwind v4: https://tailwindcss.com/docs