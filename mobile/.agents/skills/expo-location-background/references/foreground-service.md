# Expo Location — Foreground Service Reference

## Android Foreground Service (MVP)

### Perché serve
Da Android 14, `Location.watchPositionAsync()` in background **richiede** un Foreground Service con notifica persistente. Senza, l'OS uccide il tracking dopo pochi minuti.

### Configurazione (già in app.json M0)
```json
{
  "expo": {
    "plugins": [
      ["expo-location", {
        "isAndroidBackgroundLocationEnabled": true,
        "isAndroidForegroundServiceEnabled": true,
        "androidForegroundServiceIcon": "./assets/foreground-icon.png"
      }]
    ]
  }
}
```

### Icona foreground service
- **Path:** `mobile/assets/foreground-icon.png`
- **Specs:** 96x96px, PNG, all-white con trasparenza (monocromatica)
- **Fallback:** se mancante, usa `notification_icon` di expo-notifications, poi app icon (può apparire come quadrato bianco)

### Avvio foreground tracking
```tsx
import * as Location from 'expo-location';

async function startTracking() {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') throw new Error('Permesso negato');

  const subscription = await Location.watchPositionAsync(
    {
      accuracy: Location.Accuracy.High,
      distanceInterval: 5,
      timeInterval: 3000,
    },
    (location) => handleLocationUpdate(location)
  );

  return subscription;
}
```

### Stop
```tsx
Location.stopLocationUpdatesAsync(subscription);
```

---

## iOS Background Location

### Configurazione (già in app.json M0)
```json
{
  "expo": {
    "ios": {
      "infoPlist": {
        "NSLocationWhenInUseUsageDescription": "...",
        "NSLocationAlwaysAndWhenInUseUsageDescription": "...",
        "NSMotionUsageDescription": "...",
        "UIBackgroundModes": ["location"]
      }
    }
  }
}
```

### Modalità "When In Use" (MVP)
- Tracking attivo mentre app in foreground o background **con notifica foreground service**
- Non serve permesso "Always" per MVP

### Modalità "Always" (Fase 2)
- Solo se test mostrano interruzioni
- Richiede `NSLocationAlwaysAndWhenInUseUsageDescription`
- App Store review: giustificare "registrazione passeggiata in tasca"

---

## Recupero dopo Kill App

### Problema
OS può uccidere app (memoria, Doze, utente swipe). Il tracking si interrompe.

### Strategia MVP
1. **Salva stato in SQLite** ad ogni `handleLocationUpdate`:
   ```ts
   // In handleLocationUpdate:
   saveTrackingState({
     isTracking: true,
     startTime: startTimeRef.current,
     pausedDuration: pausedTimeRef.current,
     points: pointsRef.current,
   });
   ```

2. **All'avvio app**, controlla se c'era tracking attivo:
   ```tsx
   // In _layout.tsx o root component
   useEffect(() => {
     const state = getTrackingState();
     if (state?.isTracking) {
       // Riprendi o notifica utente
       resumeTracking(state);
     }
   }, []);
   ```

3. **Foreground service** mitiga kill (notifica persistente = priorità alta)

---

## Battery Optimization

### Configurazioni
```tsx
// Normale
const NORMAL_CONFIG = {
  accuracy: Location.Accuracy.High,
  distanceInterval: 5,
  timeInterval: 3000,
};

// Risparmio batteria (opzione utente)
const BATTERY_SAVER_CONFIG = {
  accuracy: Location.Accuracy.Balanced,
  distanceInterval: 10,
  timeInterval: 5000,
};
```

### Accuracy levels
| Livello | Precisione | Consumo | Uso |
|---------|------------|---------|-----|
| `High` | ~10m | Alto | Default |
| `Balanced` | ~100m | Medio | Risparmio |
| `Low` | ~3km | Basso | Solo città |
| `BestForNavigation` | Migliore | Molto alto | Solo se serve |

### Distance/Time Interval
```ts
{
  distanceInterval: 5,   // metri tra fix (default 0 = tutti)
  timeInterval: 3000,    // ms min tra fix (default 1000)
}
```
- Aumentare entrambi per risparmio
- `distanceInterval` filtra jitter nativamente

---

## Jitter Filter & Haversine

### Haversine (distanza km tra due punti)
```ts
function haversineDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat/2)**2 + 
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

function toRad(deg: number) { return deg * Math.PI / 180; }
```

### Handle Location Update (template completo)
```ts
function handleLocationUpdate(location: Location.LocationObject) {
  // 1. Filter accuracy
  if (location.coords.accuracy && location.coords.accuracy > 30) return;
  
  // 2. First point
  if (!lastLocationRef.current) {
    lastLocationRef.current = location;
    pointsRef.current.push({ lat, lng, t: location.timestamp, ... });
    return;
  }
  
  // 3. Haversine segment
  const segmentDist = haversineDistance(
    lastLocationRef.current.coords.latitude,
    lastLocationRef.current.coords.longitude,
    location.coords.latitude,
    location.coords.longitude
  );
  
  // 4. Jitter filter (2m)
  if (segmentDist < 0.002) return;
  
  // 5. Accumula
  setDistance(prev => prev + segmentDist);
  lastLocationRef.current = location;
  pointsRef.current.push({ lat, lng, t: location.timestamp, ... });
}
```

---

## Permessi Checklist

| Permesso | iOS Key | Android | Quando |
|----------|---------|---------|--------|
| Foreground | `NSLocationWhenInUseUsageDescription` | `ACCESS_FINE_LOCATION` | Sempre |
| Background "Always" | `NSLocationAlwaysAndWhenInUseUsageDescription` | `ACCESS_BACKGROUND_LOCATION` | Solo fase 2 |
| Motion | `NSMotionUsageDescription` | - | Opzionale |
| Foreground Service | - | `FOREGROUND_SERVICE`, `FOREGROUND_SERVICE_LOCATION` | Android 14+ |

### Request Flow
```tsx
async function requestPermissions() {
  const fg = await Location.requestForegroundPermissionsAsync();
  if (fg.status !== 'granted') return false;
  
  // Solo se serve "Always" (fase 2)
  // const bg = await Location.requestBackgroundPermissionsAsync();
  
  return true;
}
```

---

## Testing su Device Reale

### Obbligatorio
- Expo Go **NON supporta** foreground/background service
- Usa **Development Build**: `npx expo run:android` / `npx expo run:ios`
- O `eas build --profile development`

### Test Cases
1. Avvia tracking → schermo spento → 10 min → riaccendi → verifica punti
2. Avvia tracking → home → apri altre app → 15 min → verifica continuità
3. Avvia tracking → kill app (swipe) → riapri → verifica recupero stato
4. Battery saver ON → verifica tracking continua (intervalli più lunghi)
5. Segnale GPS debole (interrato) → verifica filter accuracy

---

## Troubleshooting

| Sintomo | Causa | Fix |
|---------|-------|-----|
| Tracking si ferma a schermo spento | Manca foreground service | Config `isAndroidForegroundServiceEnabled: true` |
| Punti GPS saltano (jitter) | Accuracy scadente | `accuracy > 30` filter + `distanceInterval: 5` |
| Distanza gonfiata | Jitter non filtrato | Haversine + soglia 2m |
| App killed da Doze | Priorità bassa | Foreground service + notifica |
| iOS non aggiorna in background | Manca `UIBackgroundModes: location` | Config app.json |
| Permesso "Always" negato | UX poco chiara | Onboarding dedicato con spiegazione |