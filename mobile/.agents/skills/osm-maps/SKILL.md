# Skill: osm-maps

**Use when:** mappe OSM gratis, react-native-open-maps, MapLibre, polyline percorso, marker, fit bounds, clustering.

## Quick reference
- **MVP:** `react-native-open-maps` (wrapper OSM, zero config, no API key)
- **Fase 2:** `MapLibre` + stile custom (OpenFreeMap, Stadia Maps free tier)
- **Niente Google Maps / Mapbox** (costo, API key, billing)
- `react-native-maps` con provider OSM solo se serve feature avanzate

## react-native-open-maps (MVP)
```tsx
import MapView, { Marker, Polyline } from 'react-native-open-maps';

export function WalkMap({ route, currentLocation }) {
  return (
    <MapView
      style={StyleSheet.absoluteFill}
      initialRegion={{
        latitude: route[0]?.lat ?? 45.4642,
        longitude: route[0]?.lng ?? 9.19,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }}
      showsUserLocation={true}
      followsUserLocation={true}
    >
      {route.length > 1 && (
        <Polyline
          coordinates={route.map(p => ({ latitude: p.lat, longitude: p.lng }))}
          strokeColor="#7CB330"
          strokeWidth={4}
        />
      )}
      {currentLocation && (
        <Marker coordinate={currentLocation} title="Tu" />
      )}
    </MapView>
  );
}
```

## Fit Bounds (auto-zoom su percorso)
```tsx
import { calculateBoundingBox } from '@/lib/geo';

const bbox = calculateBoundingBox(route);
if (bbox) {
  mapRef.current?.fitToCoordinates(
    route.map(p => ({ latitude: p.lat, longitude: p.lng })),
    { edgePadding: { top: 50, bottom: 100, left: 20, right: 20 } }
  );
}
```

## MapLibre (Fase 2 — stile custom)
```tsx
import MapView from '@rnmapbox/maps'; // o @maplibre/maplibre-react-native

<MapView
  styleURL="https://demotiles.maplibre.org/style.json" // OpenFreeMap
  // o stile Stadia Maps free tier
/>
```

## References
- `references/polyline-and-performance.md` — polyline, fit bounds, semplificazione Douglas-Peucker, performance percorsi lunghi
- react-native-open-maps: https://github.com/react-native-maplibre/react-native-open-maps
- MapLibre: https://maplibre.org/