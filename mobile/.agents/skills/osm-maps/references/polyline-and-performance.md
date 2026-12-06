# OSM Maps — Polyline & Performance Reference

## react-native-open-maps (MVP)

### Basic Polyline
```tsx
import MapView, { Polyline } from 'react-native-open-maps';

<Polyline
  coordinates={route.map(p => ({ latitude: p.lat, longitude: p.lng }))}
  strokeColor="#7CB330"
  strokeWidth={4}
  geodesic={true}
/>
```

### Marker corrente
```tsx
import MapView, { Marker } from 'react-native-open-maps';

<Marker
  coordinate={currentLocation}
  title="Posizione attuale"
  description={`${distance.toFixed(1)} km`}
/>
```

### Fit Bounds (auto-zoom su tutto il percorso)
```tsx
import { calculateBoundingBox } from '@/lib/geo';

function fitToRoute(route: LatLng[]) {
  const bbox = calculateBoundingBox(route);
  if (!bbox) return;
  
  mapRef.current?.fitToCoordinates(
    route.map(p => ({ latitude: p.lat, longitude: p.lng })),
    {
      edgePadding: { top: 50, bottom: 100, left: 20, right: 20 },
      animated: true,
    }
  );
}
```

---

## Performance per percorsi lunghi

### Problema
Percorsi > 500 punti → lag rendering, memoria alta.

### Soluzioni

#### 1. Douglas-Peucker Simplification
```tsx
// src/lib/geo.ts
export function simplifyPolyline(points: LatLng[], tolerance = 0.0001): LatLng[] {
  if (points.length <= 2) return points;
  
  function perpendicularDistance(pt, lineStart, lineEnd) {
    const x = pt.lng, y = pt.lat;
    const x1 = lineStart.lng, y1 = lineStart.lat;
    const x2 = lineEnd.lng, y2 = lineEnd.lat;
    
    const A = y2 - y1;
    const B = x1 - x2;
    const C = x2*y1 - x1*y2;
    
    return Math.abs(A*x + B*y + C) / Math.sqrt(A*A + B*B);
  }
  
  function douglasPeucker(pts, start, end, tol) {
    let maxDist = 0;
    let index = 0;
    
    for (let i = start + 1; i < end; i++) {
      const dist = perpendicularDistance(pts[i], pts[start], pts[end]);
      if (dist > maxDist) {
        maxDist = dist;
        index = i;
      }
    }
    
    if (maxDist > tol) {
      const left = douglasPeucker(pts, start, index, tol);
      const right = douglasPeucker(pts, index, end, tol);
      return [...left.slice(0, -1), ...right];
    }
    return [pts[start], pts[end]];
  }
  
  return douglasPeucker(points, 0, points.length - 1, tolerance);
}

// Uso
const simplifiedRoute = simplifyPolyline(route, 0.0001); // ~10m tolerance
```

#### 2. Virtualizzazione (render solo viewport)
```tsx
function ChunkedPolyline({ coordinates, chunkSize = 100 }) {
  const chunks = [];
  for (let i = 0; i < coordinates.length; i += chunkSize) {
    chunks.push(coordinates.slice(i, i + chunkSize));
  }
  
  return (
    <>
      {chunks.map((chunk, i) => (
        <Polyline key={i} coordinates={chunk} strokeColor="#7CB330" strokeWidth={4} />
      ))}
    </>
  );
}
```

#### 3. Level of Detail (LOD) per zoom
```tsx
function LODPolyline({ coordinates, zoom }) {
  const tolerance = zoom > 15 ? 0.00005 : zoom > 12 ? 0.0001 : 0.0005;
  const simplified = useMemo(() => simplifyPolyline(coordinates, tolerance), [coordinates, zoom]);
  
  return <Polyline coordinates={simplified} strokeColor="#7CB330" strokeWidth={4} />;
}
```

---

## MapLibre (Fase 2)

### Stili gratuiti
```tsx
// OpenFreeMap (gratuito, no API key)
const STYLE_URL = 'https://tiles.openfreemap.org/styles/liberty';

// Stadia Maps (free tier 200k tiles/mese)
const STADIA_STYLE = 'https://tiles.stadiamaps.com/styles/alidade_smooth.json';

// OSM Liberty (classic)
const LIBERTY_STYLE = 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json';
```

### Config MapLibre React Native
```tsx
import MapView from '@rnmapbox/maps'; // o @maplibre/maplibre-react-native

<MapView
  styleURL={STYLE_URL}
  initialRegion={{ latitude: 45.4642, longitude: 9.19, latitudeDelta: 0.01, longitudeDelta: 0.01 }}
  showsUserLocation={true}
  style={StyleSheet.absoluteFill}
/>
```

### Polyline MapLibre (GeoJSON)
```tsx
const routeGeoJSON = {
  type: 'Feature',
  geometry: {
    type: 'LineString',
    coordinates: route.map(p => [p.lng, p.lat]), // [lon, lat]!
  },
  properties: { name: 'Passeggiata' },
};

<MapView>
  <MapView.GeoJSON
    geojson={routeGeoJSON}
    style={{
      lineColor: '#7CB330',
      lineWidth: 4,
      lineOpacity: 0.9,
    }}
  />
</MapView>
```

---

## Performance Checklist

| Ottimizzazione | Quando applicare | Impatto |
|----------------|------------------|---------|
| Douglas-Peucker (0.0001) | > 200 punti | Alto |
| Chunking polyline | > 500 punti | Medio |
| LOD per zoom | MapLibre | Alto |
| Memoizzazione route | Re-render frequenti | Medio |
| `geodesic={true}` | Sempre | Basso (correttezza) |

---

## Utility Geo (già in src/lib/geo.ts)

```ts
export function haversineDistance(lat1, lon1, lat2, lon2): number
export function formatDuration(seconds): string
export function formatPace(minPerKm): string
export function calculateBoundingBox(points): BoundingBox | null
export function simplifyPolyline(points, tolerance): LatLng[]
```

---

## Asset Icons

### Marker custom
```bash
# assets/
# location-marker.png (32x32, PNG trasparente)
# start-marker.png (verde)
# end-marker.png (rosso)
```

```tsx
<Marker
  coordinate={point}
  image={require('./assets/start-marker.png')}
  anchor={{ x: 0.5, y: 1 }} // bottom-center
/>
```

---

## Testing Performance

### Benchmark
```tsx
// In dev, misura FPS
import { InteractionManager } from 'react-native';

InteractionManager.runAfterInteractions(() => {
  const start = performance.now();
  // render map
  const end = performance.now();
  console.log(`Map render: ${end - start}ms`);
});
```

### Soglie target
- **First render:** < 200ms
- **Pan/zoom 60fps:** < 16ms/frame
- **Route 1000 punti:** < 500ms simplify + render