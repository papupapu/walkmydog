# NativeWind — Design Tokens & Dark Mode Reference

## global.css completo (M0)

```css
@import "tailwindcss";

@theme {
  /* Colori: natura, amicizia, calore */
  --color-primary-50: #F1F8E9;
  --color-primary-100: #E3F2D0;
  --color-primary-200: #C7E6A1;
  --color-primary-300: #AAD66E;
  --color-primary-400: #8FC442;
  --color-primary-500: #7CB330;
  --color-primary-600: #659728;
  --color-primary-700: #4F7420;
  --color-primary-800: #405D1D;
  --color-primary-900: #354C1B;
  --color-primary-950: #1A260E;

  --color-secondary-50: #FFF8E1;
  --color-secondary-100: #FFF0C1;
  --color-secondary-200: #FFE582;
  --color-secondary-300: #FFDA44;
  --color-secondary-400: #FFD21A;
  --color-secondary-500: #FFC107;
  --color-secondary-600: #D4A006;
  --color-secondary-700: #A87D05;
  --color-secondary-800: #866205;
  --color-secondary-900: #6D5005;
  --color-secondary-950: #3F2602;

  --color-neutral-50: #FAFAFA;
  --color-neutral-100: #F5F5F5;
  --color-neutral-200: #E5E5E5;
  --color-neutral-300: #D4D4D4;
  --color-neutral-400: #A3A3A3;
  --color-neutral-500: #737373;
  --color-neutral-600: #525252;
  --color-neutral-700: #404040;
  --color-neutral-800: #262626;
  --color-neutral-900: #171717;
  --color-neutral-950: #0A0A0A;

  --color-surface-light: #FFFFFF;
  --color-surface-dark: #1A1A1A;
  --color-background-light: #F9FAF7;
  --color-background-dark: #121212;

  --color-error: #D32F2F;
  --color-error-light: #FDEDEC;
  --color-success: #388E3C;
  --color-success-light: #E8F5E9;

  --shadow-card: 0 2px 8px rgba(0,0,0,0.08);
  --shadow-card-hover: 0 4px 16px rgba(0,0,0,0.12);
  --shadow-fab: 0 4px 12px rgba(0,0,0,0.15);

  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-2xl: 24px;
  --radius-full: 9999px;
}

/* Semantic aliases */
@theme {
  --color-background: var(--color-background-light);
  --color-surface: var(--color-surface-light);
  --color-text-primary: #171717;
  --color-text-secondary: #525252;
  --color-text-muted: #737373;
  --color-border: #E5E5E5;
  --color-primary: var(--color-primary-500);
  --color-primary-hover: var(--color-primary-600);
  --color-primary-light: var(--color-primary-100);
  --color-secondary: var(--color-secondary-500);
  --color-secondary-hover: var(--color-secondary-600);
  --color-secondary-light: var(--color-secondary-100);
  --color-error: var(--color-error);
  --color-error-light: var(--color-error-light);
  --color-success: var(--color-success);
  --color-success-light: var(--color-success-light);
}

/* Dark mode automatico */
@media (prefers-color-scheme: dark) {
  :root:not(.light) {
    --color-background: var(--color-background-dark);
    --color-surface: var(--color-surface-dark);
    --color-text-primary: #FAFAFA;
    --color-text-secondary: #D4D4D4;
    --color-text-muted: #A3A3A3;
    --color-border: #333333;
    --color-primary: var(--color-primary-300);
    --color-primary-hover: var(--color-primary-200);
    --color-primary-light: #2D3A1A;
    --color-secondary: var(--color-secondary-300);
    --color-secondary-hover: var(--color-secondary-200);
    --color-secondary-light: #3D3400;
    --color-error: #EF5350;
    --color-error-light: #3D1A1A;
    --color-success: #66BB6A;
    --color-success-light: #1B3D1B;

    --shadow-card: 0 2px 8px rgba(0,0,0,0.3);
    --shadow-card-hover: 0 4px 16px rgba(0,0,0,0.4);
    --shadow-fab: 0 4px 12px rgba(0,0,0,0.4);
  }
}

/* Forzatura manuale light mode */
.light {
  --color-background: var(--color-background-light);
  --color-surface: var(--color-surface-light);
  --color-text-primary: #171717;
  --color-text-secondary: #525252;
  --color-text-muted: #737373;
  --color-border: #E5E5E5;
  --color-primary: var(--color-primary-500);
  --color-primary-hover: var(--color-primary-600);
  --color-primary-light: var(--color-primary-100);
  --color-secondary: var(--color-secondary-500);
  --color-secondary-hover: var(--color-secondary-600);
  --color-secondary-light: var(--color-secondary-100);
  --color-error: var(--color-error);
  --color-error-light: var(--color-error-light);
  --color-success: var(--color-success);
  --color-success-light: var(--color-success-light);

  --shadow-card: 0 2px 8px rgba(0,0,0,0.08);
  --shadow-card-hover: 0 4px 16px rgba(0,0,0,0.12);
  --shadow-fab: 0 4px 12px rgba(0,0,0,0.15);
}
```

---

## Dark Mode

### Automatico (default)
```tsx
<View className="bg-background text-text-primary">
  <Text>Bianco in light, nero in dark</Text>
</View>
```

### Toggle manuale
```tsx
import { useColorScheme } from '@/hooks/use-color-scheme';

export function ThemeToggle() {
  const colorScheme = useColorScheme();
  const toggle = () => {
    const newScheme = colorScheme === 'light' ? 'dark' : 'light';
    document.documentElement.classList.remove(colorScheme);
    document.documentElement.classList.add(newScheme);
  };
  return (
    <Pressable onPress={toggle} className="p-2">
      <Text>{colorScheme === 'light' ? '🌙' : '☀️'}</Text>
    </Pressable>
  );
}
```

### Forzare light/dark su subtree
```tsx
<View className="light bg-surface">
  <Text className="text-text-primary">Sempre light</Text>
</View>

<View className="dark bg-surface">
  <Text className="text-text-primary">Sempre dark</Text>
</View>
```

---

## ⚠️ REGOLE PER `style` PROP — LEGGI PRIMA DI USARE `var()`

### ❌ SBAGLIATO — NON FUNZIONA
```tsx
<View style={{ backgroundColor: 'var(--color-primary)' }} />
<Text style={{ color: 'var(--color-text-primary)' }} />
<View style={styles.box} /> // dove styles.box = { backgroundColor: 'var(--color-primary)' }
```

**Motivo:** NativeWind trasforma `className` in oggetti stile **al build time** (plugin Babel). Le `var()` dentro `style` prop passano come stringhe letterali a React Native → non risolte.

### ✅ CORRETTO — USA `className`
```tsx
<View className="bg-primary" />
<Text className="text-text-primary" />
<View className="bg-surface rounded-xl shadow-card p-4" />
```

### ✅ WORKAROUND se `style` PROP È OBBLIGATORIO
(es. animazioni Reanimated, layout calcolato, librerie terze)

```tsx
// Opzione A: Palette JS sincronizzata con token
import { useColorScheme } from '@/hooks/use-color-scheme';

const PALETTE = {
  light: {
    primary: '#7CB330',
    background: '#F9FAF7',
    surface: '#FFFFFF',
    textPrimary: '#171717',
  },
  dark: {
    primary: '#AAD66E',
    background: '#121212',
    surface: '#1A1A1A',
    textPrimary: '#FAFAFA',
  },
};

export function AnimatedBox() {
  const scheme = useColorScheme();
  const colors = PALETTE[scheme];
  
  return (
    <Animated.View style={{ backgroundColor: colors.primary }}>
      {/* ... */}
    </Animated.View>
  );
}
```

```tsx
// Opzione B: StyleSheet + valori statici (no CSS variables)
const styles = StyleSheet.create({
  box: {
    backgroundColor: '#7CB330', // valore hardcoded, non var()
    borderRadius: 12,
  },
});

<View style={styles.box} />
```

```tsx
// Opzione C: Mappa token → valore (per dynamic theme switching)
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
- [ ] Dark mode testato (toggle manuale + system)
- [ ] `nativewind/babel` + `withNativeWind` in config