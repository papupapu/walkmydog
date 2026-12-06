# Skill: eas-build

**Use when:** build profiles, credentials, env/secrets, OTA updates, store submit, metadata, CI/CD.

## Quick reference
- `eas build` / `eas submit` / `eas update`
- Profili: `development`, `preview`, `production`
- Credenziali: `eas credentials` (auto o manuale)
- Secrets: `eas secret:create` (API keys, etc.)
- OTA: `eas update --branch production --message "fix"`

## eas.json (già in M0 - da creare)
```json
{
  "cli": { "version": ">= 5.0.0" },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "ios": { "resourceClass": "m-medium" },
      "android": { "gradleCommand": ":app:assembleDebug" }
    },
    "preview": {
      "distribution": "internal",
      "ios": { "resourceClass": "m-medium" },
      "android": { "buildType": "apk" }
    },
    "production": {
      "autoIncrement": true,
      "ios": { "resourceClass": "m-medium" },
      "android": { "buildType": "app-bundle" }
    }
  },
  "submit": {
    "production": {
      "ios": { "appleId": "your@email.com", "ascAppId": "123456789" },
      "android": { "serviceAccountKeyPath": "./google-play-key.json", "track": "internal" }
    }
  },
  "update": {
    "branch": "production"
  }
}
```

## Profili

| Profilo | Uso | Distribution | Auto-increment |
|---------|-----|--------------|----------------|
| `development` | Dev build (testing GPS bg) | Internal | No |
| `preview` | QA, stakeholder | Internal | No |
| `production` | Store | Store | Sì |

## Credenziali
```bash
# Auto (consigliato)
eas credentials

# Manuali
eas credentials --platform ios
eas credentials --platform android
```

## Secrets (API keys, etc.)
```bash
# Crea
eas secret:create --scope project --name GOOGLE_MAPS_API_KEY --value "xxx"

# Lista
eas secret:list

# Usa in eas.json/build
# process.env.GOOGLE_MAPS_API_KEY disponibile a build time
```

## OTA Updates
```bash
# Pubblica update
eas update --branch production --message "Fix GPS jitter"

# Rollback
eas update:rollback --branch production

# Lista
eas update:list --branch production
```

## Build Commands
```bash
# Development build (per GPS bg testing)
eas build --profile development --platform android
eas build --profile development --platform ios

# Preview (QA)
eas build --profile preview --platform all

# Production (store)
eas build --profile production --platform all

# Solo iOS / solo Android
eas build --profile production --platform ios
```

## Submit to Stores
```bash
# iOS
eas submit --profile production --platform ios

# Android
eas submit --profile production --platform android

# Auto (usa eas.json submit config)
eas submit --profile production --platform all
```

## Local Build (se serve)
```bash
# Installa eas-cli localmente
npm install -g eas-cli

# Build locale (richiede Xcode/Android SDK)
eas build --local --profile production --platform ios
```

## Common Issues

| Problema | Fix |
|----------|-----|
| Build fallisce su `expo-location` foreground service | Verifica `androidForegroundServiceIcon` in app.json |
| `eas build` timeout | Aumenta `resourceClass` in eas.json |
| Credenziali scadute | `eas credentials` per rinnovare |
| OTA non applicato | Verifica `expo.updates.url` in app.json / `expo-updates` config |
| Android build fallisce su `FOREGROUND_SERVICE` | Verifica `isAndroidForegroundServiceEnabled: true` in app.json plugin |

## References
- EAS Build docs: https://docs.expo.dev/build/introduction/
- EAS Submit: https://docs.expo.dev/submit/introduction/
- EAS Update: https://docs.expo.dev/eas-update/introduction/