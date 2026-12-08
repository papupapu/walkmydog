# Guida Testing WalkMyDog — Account Apple Developer Gratuito

> **Target**: sviluppatori con Apple ID gratuito (no $99/anno)
> **Progetto**: WalkMyDog (Expo SDK 58, React Native 0.88)

---

## 📋 Prerequisiti (una volta sola)

| Requisito | Verifica / Installazione |
|-----------|--------------------------|
| **macOS** | Obligatorio per build iOS |
| **Xcode** | `xcode-select -p` → `/Applications/Xcode.app/Contents/Developer` |
| **Command Line Tools** | `xcode-select --install` se mancano |
| **Node.js 20+** | `node -v` |
| **pnpm / npm / yarn** | `pnpm -v` o `npm -v` |
| **iPhone fisico** (opzionale) | Cavo USB, "Trust this computer" accettato |
| **Apple ID** | Già creato (gratuito) |

### Aggiungi Apple ID in Xcode
```bash
open -a Xcode
# Xcode → Settings (⌘,) → Accounts → + → Apple ID (Personal Team)
```

---

## 🎯 Due modalità di test

| Modalità | Quando usarla | Cosa testa | Limiti |
|----------|---------------|------------|--------|
| **Simulatore iOS** | Sviluppo veloce, UI, logica | Tutto tranne: fotocamera reale, GPS reale, background, push APNs | Niente hardware reale |
| **Device fisico (iPhone)** | Feature native: image picker, GPS, background, notifiche locali | Tutto incluso hardware | Firma scade in 7 giorni |

> **Best practice**: sviluppo quotidiano su simulatore; feature native su device fisico.

---

## 📱 1. Testing su Simulatore iOS

### Avvio rapido
```bash
cd /Users/giancarlo.gerbaz/dev/walkmydog/mobile
pnpm install
npx expo start --ios
```

### Comandi utili
```bash
xcrun simctl list devices
open -a Simulator
xcrun simctl erase all
npx expo start --ios --device "iPhone 16 Pro"
```

### Cosa funziona su simulatore

| Feature | Nota |
|---------|------|
| UI / Navigation / State | ✅ Completo |
| SQLite (expo-sqlite) | ✅ File system simulato |
| TanStack Query / Zustand | ✅ |
| NativeWind / Tailwind | ✅ |
| react-native-open-maps (OSM) | ✅ Mappe renderizzate |
| Notifiche locali (expo-notifications) | ✅ Notification Center simulatore |
| Background task (expo-task-manager) | ⚠️ Limitato su simulatore |
| GPS (expo-location) | ⚠️ Usa Debug → Location → "City Bicycle Ride" |
| Image picker | ❌ Non funziona su simulatore |

### Simulare GPS su simulatore

- Apri Simulator.app
- Menu Features → Location → scegli:
  - "City Bicycle Ride" (percorso predefinito)
  - "Custom Location..." (lat/long)
  - "GPX File..." (passeggiata reale in .gpx)

## 📲 2. Testing su Device Fisico (iPhone) — Account Gratuito

### Prima volta: Build + Install
```bash
cd /Users/giancarlo.gerbaz/dev/walkmydog/mobile
xcrun devicectl list devices   # verifica che l'iPhone sia visibile
npx expo run:ios --device
```

### Cosa succede
- Compila per arm64 e installa l'app WalkMyDog sul iPhone
- Richiede iPhone collegato via USB e "Trust this computer" accettato

### Workflow quotidiano
```bash
# Terminale 1
npx expo start
# Sul iPhone: apri l'app WalkMyDog (non Expo Go)
# L'app si connette a Metro → hot reload attivo
```

### Rinnovo firma (ogni 7 giorni)
```bash
npx expo run:ios --device
```
Firma scade in 7 giorni; rifare il comando per reinstallare.

### Cosa funziona su device fisico

| Feature | Nota |
|---------|------|
| Tutto ciò che funziona su simulatore | ✅ |
| Image picker (expo-image-picker) | ✅ Galleria + fotocamera reale |
| GPS reale (expo-location) | ✅ Foreground + background |
| Background tracking (expo-task-manager) | ✅ Con foreground service attivo |
| Notifiche locali (expo-notifications) | ✅ Reminder, badge, sound |
| Reanimated native driver | ✅ Animazioni 60fps |

### Permessi da concedere (iPhone)

- Fotocamera: `NSCameraUsageDescription` → Impostazioni → WalkMyDog
- Galleria: `NSPhotoLibraryUsageDescription`
- Posizione: `NSLocationWhenInUseUsageDescription` + `NSLocationAlwaysAndWhenInUseUsageDescription`
- Notifiche: `UNUserNotificationCenter`
- Motion: `NSMotionUsageDescription`

---

## 🛠️ Configurazione progetto (già fatta in M0)

### `app.json` (estratti)
```json
{
  "expo": {
    "scheme": "walkmydog",
    "ios": {
      "bundleIdentifier": "com.tuoidentificativo.walkmydog",
      "infoPlist": {
        "NSCameraUsageDescription": "WalkMyDog usa la fotocamera per la foto profilo del cane",
        "NSPhotoLibraryUsageDescription": "WalkMyDog accede alla galleria per scegliere la foto del cane",
        "NSLocationWhenInUseUsageDescription": "WalkMyDog traccia il percorso della passeggiata",
        "NSLocationAlwaysAndWhenInUseUsageDescription": "WalkMyDog continua il tracking in background durante la passeggiata",
        "NSMotionUsageDescription": "WalkMyDog usa i sensori di movimento per il tracking",
        "UIBackgroundModes": ["location", "fetch", "processing"]
      }
    },
    "plugins": [
      ["expo-location", { "locationAlwaysAndWhenInUsePermission": true, "isAndroidForegroundServiceEnabled": true }],
      ["expo-notifications", { "icon": "./assets/notification-icon.png", "color": "#2E7D32", "sounds": ["./assets/notification-sound.wav"] }],
      "expo-sqlite",
      "expo-splash-screen"
    ]
  }
}
```

### `eas.json` (profilo development, per futuro)
```json
{
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "ios": { "resourceClass": "m-medium" }
    }
  }
}
```

---

## 🧪 Test Automatici (Jest)

```bash
cd /Users/giancarlo.gerbaz/dev/walkmydog/mobile
npm test          # tutti i test
npm run test:watch
npm run test:coverage
```

- Girano in Node.js (non su simulatore/device)
- Mockano moduli nativi (`expo-location`, `expo-sqlite`, `expo-notifications`, `expo-image-picker`)
- Gate: `npm test` deve passare prima di ogni commit

## 🔄 Flusso di lavoro consigliato

1. Scrivi codice + test Jest
2. `npm test` → verde?
   - No → ripeti
   - Sì → testa UI su simulatore (`npx expo start --ios`)
3. Se la feature è nativa (image picker, GPS, background) → testa su device fisico (`npx expo run:ios --device`)

### Checklist pre-commit
- [ ] `npm test` ✅
- [ ] `npx expo lint` ✅ (0 problemi)
- [ ] `npx tsc --noEmit` ✅
- [ ] Test manuale su simulatore ✅
- [ ] Se feature nativa: test su iPhone fisico ✅

## 🐛 Troubleshooting Comune

| Errore | Causa | Fix |
|--------|-------|-----|
| `No device found` | iPhone non visto | Sblocca iPhone, accetta "Trust", riavvia Xcode |
| `Signing certificate expired` | Firma scaduta | `npx expo run:ios --device` |
| `Provisioning profile doesn't include device` | UDID non in profilo | Usa `npx expo run:ios --device` (account gratuito) |
| `Could not find Developer Disk Image` | Xcode vecchio | Aggiorna Xcode |
| `Metro connection timeout` | Rete | Stessa Wi-Fi; `npx expo start --tunnel` |
| `expo-image-picker` crash su simulatore | Non supportato | Testa solo su device |
| GPS non aggiorna su simulatore | Location non simulata | Features → Location → "City Bicycle Ride" |
| Background task non parte | iOS sospende app | Device: foreground service; simulatore: limitato |

## 📦 Quando passare ad account a pagamento ($99/anno)

| Segnale | Azione |
|---------|--------|
| Condividere build (QA/stakeholder) | TestFlight via `eas build --profile preview` |
| Testare push notification remoto (APNs) | Account pagato + APNs/FCM |
| Firma 7 giorni troppo frequente | Build EAS valide 1 anno |
| CI/CD automatizzato | `eas build` su cloud |

Fino ad allora: il workflow gratuito copre 100% dell'MVP (image picker, GPS tracking foreground/background, reminder locali, SQLite, mappe OSM).

## 📚 Riferimenti Veloci

```bash
cd /Users/giancarlo.gerbaz/dev/walkmydog
cd mobile
npx expo run:ios --device      # build su device
npx expo start --ios          # simulatore
npx expo start                # metro (dopo build)
npm test
npx expo lint && npx tsc --noEmit
```
