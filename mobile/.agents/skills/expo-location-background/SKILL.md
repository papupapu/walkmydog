# Skill: expo-location-background

**Use when:** tracking GPS foreground/background, foreground service Android, background location iOS, permessi, battery optimization, recupero dopo kill app.

## Quick reference
- `expo-location` + `expo-task-manager` per background
- `Location.watchPositionAsync()` per foreground tracking
- `Location.startLocationUpdatesAsync()` + TaskManager per background vero
- **MVP = Foreground Service only** (notifica persistente), NO "Always" background
- Permessi: `foreground` (always) + `background` (solo se serve "Always")

## Config app.json (già in M0)
```json
{
  "expo": {
    "plugins": [
      ["expo-location", {
        "locationAlwaysAndWhenInUsePermission": "Allow WalkMyDog to use your location.",
        "locationWhenInUsePermission": "Allow WalkMyDog to use your location.",
        "isAndroidBackgroundLocationEnabled": true,
        "isAndroidForegroundServiceEnabled": true,
        "androidForegroundServiceIcon": "./assets/foreground-icon.png"
      }]
    ]
  }
}
```

## Foreground Tracking (MVP) — watchPositionAsync
```tsx
import * as Location from 'expo-location';

const subscription = await Location.watchPositionAsync(
  {
    accuracy: Location.Accuracy.High,
    distanceInterval: 5,      // metri
    timeInterval: 3000,       // ms
  },
  (location) => {
    // handleLocationUpdate(location)
  }
);

// Stop
Location.stopLocationUpdatesAsync(subscription);
```

## Foreground Service Android (richiesto da Android 14+)
```tsx
// In app.json già configurato:
// "isAndroidForegroundServiceEnabled": true,
// "androidForegroundServiceIcon": "./assets/foreground-icon.png"

// L'icona deve essere 96x96px, all-white PNG con trasparenza
```

## Permessi
```tsx
// Foreground (sempre richiesto)
const { status } = await Location.requestForegroundPermissionsAsync();

// Background "Always" (solo se serve tracking dopo kill app)
const { status } = await Location.requestBackgroundPermissionsAsync();

// Check
const fg = await Location.getForegroundPermissionsAsync();
const bg = await Location.getBackgroundPermissionsAsync();
```

## Haversine Distance + Jitter Filter
```ts
function haversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1))*Math.cos(toRad(lat2))*Math.sin(dLon/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

function toRad(deg) { return deg * Math.PI / 180; }

// In handleLocationUpdate:
if (location.coords.accuracy && location.coords.accuracy > 30) return; // scarta fix scarsi
const segmentDist = haversineDistance(lastLat, lastLon, lat, lon);
if (segmentDist < 0.002) return; // jitter filter: 2 metri
```

## Battery Optimization
```tsx
// Configurabile per utente
const config = {
  accuracy: Location.Accuracy.High,      // o Balanced per risparmio
  distanceInterval: 5,                    // 5-10m
  timeInterval: 3000,                     // 3-5s
};

// Modalità risparmio
const batterySaverConfig = {
  accuracy: Location.Accuracy.Balanced,
  distanceInterval: 10,
  timeInterval: 5000,
};
```

## References
- `references/foreground-service.md` — setup completo foreground service, permessi, icona, kill app recovery
- Expo Location docs: https://docs.expo.dev/versions/latest/sdk/location/