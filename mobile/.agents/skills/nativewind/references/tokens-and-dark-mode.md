# NativeWind — Design Tokens & Dark Mode Reference

Fonte di verità per i design token: **`mobile/tailwind.config.js`** (NativeWind v4 usa Tailwind v3 sotto il cofano; il blocco `@theme` in `global.css` è una feature Tailwind v4 e non genera utility).

---

## Token disponibili (da `tailwind.config.js`)

### Scale numeriche (50–950)

| Token | Scale | Note |
|---|---|---|
| `primary` | 50–950 | Verde bosco. `primary-500` = `#7CB330` |
| `secondary` | 50–950 | Ambra calda. `secondary-500` = `#FFC107` |
| `neutral` | 50–950 | Grigio neutro. `neutral-200` = `#E5E5E5` |
| `success` | 50–950 | Verde successo. `success-50` = `#E8F5E9`, `success-600` = `#388E3C` |
| `error` | 50–950 | Rosso errore. `error-50` = `#FDEDEC`, `error-600` = `#D32F2F` |
| `tertiary` | 50–950 | Viola (metriche alternative). `tertiary-400` = `#6C63FF` |
| `coral` | 50–950 | Corallo. `coral-400` = `#FF6B6B` |

### Keys light/dark (per `surface` e `background`)

| Token | `light` | `dark` |
|---|---|---|
| `surface` | `#FFFFFF` | `#1A1A1A` |
| `background` | `#F9FAF7` | `#121212` |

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

---

## ⚠️ REGOLE PER `style` PROP — LEGGERE PRIMA DI USARE `var()`

### ❌ SBAGLIATO — NON FUNZIONA

```tsx
<View style={{ backgroundColor: 'var(--color-primary)' }} />
<Text style={{ color: 'var(--color-text-primary)' }} />
<View style={styles.box} /> // dove styles.box = { backgroundColor: 'var(--color-primary)' }
```

**Motivo:** NativeWind trasforma `className` in oggetti stile **al build time** (plugin Babel). Le `var()` dentro `style` prop passano come stringhe letterali a React Native → non risolte.

### ✅ CORRETTO — USA `className`

```tsx
<View className="bg-primary-500" />
<Text className="text-neutral-900">...</Text>
<View className="bg-surface-light rounded-xl shadow-card p-4" />
```

---

## Workaround se `style` prop È OBBLIGATORIO

### Opzione A: Palette JS sincronizzata con token (supporta dark mode)

```tsx
import { useColorScheme } from '@/hooks/use-color-scheme';

const PALETTE = {
  light: {
    primary: '#7CB330',
    surface: '#FFFFFF',
    background: '#F9FAF7',
    textPrimary: '#171717',
  },
  dark: {
    primary: '#AAD66E',
    surface: '#1A1A1A',
    background: '#121212',
    textPrimary: '#FAFAFA',
  },
};

export function AnimatedBox() {
  const scheme = useColorScheme();
  const colors = PALETTE[scheme];
  return <Animated.View style={{ backgroundColor: colors.primary }} />;
}
```

### Opzione B: StyleSheet + valori statici (no CSS variables)

```tsx
const styles = StyleSheet.create({
  box: { backgroundColor: '#7CB330' }, // valore hardcoded, non var()
});

<View style={styles.box} />
```

### Opzione C: Mappa token → valore (per dynamic theme switching)

```tsx
const TOKEN_VALUES = {
  primary: { light: '#7CB330', dark: '#AAD66E' },
  surface: { light: '#FFFFFF', dark: '#1A1A1A' },
};

function getColor(token: keyof typeof TOKEN_VALUES, scheme: 'light' | 'dark') {
  return TOKEN_VALUES[token][scheme];
}

<View style={{ backgroundColor: getColor('primary', scheme) }} />
```

---

## Dark Mode

Stato attuale (v0.7.x): `global.css` definisce le variabili CSS via `@media (prefers-color-scheme: dark)` e classe `.light`. Le utility className (es. `bg-surface-light`, `text-success-600`) usano valori statici (light theme). **Il dark mode non si applica ai punti con valori hardcoded**; per il dark mode completo servirà un TOKEN_MAP dinamico (opzione A/C sopra) o `dark:` variant in className (config `darkMode: 'class'` nel `tailwind.config.js`).

---

## Utility classi custom (già in global.css)

```css
.text-balance { text-wrap: balance; }
.animate-in { animation: fadeIn 0.2s ease-out; }
.animate-slide-up { animation: slideUp 0.3s ease-out; }
```

```tsx
<View className="animate-slide-up">...</View>
```

---

## Checklist pre-commit

- [ ] Nessun `var(--color-...)` in `style={{...}}` o `StyleSheet.create`
- [ ] Colori dinamici gestiti via palette JS o className
- [ ] `className` usato per tutti i colori Tailwind
- [ ] Nessuna classe bare senza shade (`bg-primary`, `text-success`, `bg-surface`, ecc.)
- [ ] Nessun colore arbitrario (`text-[#6C63FF]`) — usare token (`text-tertiary-400`)
- [ ] Dark mode testato (toggle manuale + system)
- [ ] `nativewind/babel` + `withNativeWind` in config
