# Expo Notifications — Recurring Scheduling Reference

## Trigger Types per ricorrenza

### WEEKLY (giorni settimana + ora) — MVP
```tsx
import * as Notifications from 'expo-notifications';

Notifications.scheduleNotificationAsync({
  content: {
    title: '🐕 Ora della passeggiata!',
    body: 'Passeggiata mattutina',
    sound: true,
  },
  trigger: {
    type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
    dayOfWeek: 2,        // 1=Lun ... 7=Dom
    hour: 7,             // 0-23
    minute: 30,          // 0-59
    channelId: 'walk-reminders',
    repeats: true,
  },
});
```

### DAILY (ogni giorno alla stessa ora)
```tsx
trigger: {
  type: Notifications.SchedulableTriggerInputTypes.DAILY,
  hour: 19,
  minute: 0,
  repeats: true,
}
```

### TIME_INTERVAL (ogni X secondi/minuti) — per testing
```tsx
trigger: {
  type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
  seconds: 60,        // min 60 su iOS
  repeats: true,
}
```

---

## Gestione ID Notifiche

### Salva ID per cancellazione/update
```tsx
interface ScheduledReminder {
  id: string;           // DB reminder ID
  notificationIds: string[]; // uno per giorno
}

async function scheduleReminder(reminder: Reminder): Promise<string[]> {
  const ids: string[] = [];
  
  for (const day of reminder.days) {
    const id = await Notifications.scheduleNotificationAsync({
      content: { title: '🐕 Passeggiata!', body: reminder.label, sound: true },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.WEEKLY, dayOfWeek: day, hour: 7, minute: 30, repeats: true, channelId: 'walk-reminders' },
    });
    ids.push(id);
  }
  
  // Salva ids nel DB insieme al reminder
  await saveReminder({ ...reminder, notificationIds: ids });
  return ids;
}
```

### Cancella reminder
```tsx
async function cancelReminder(reminderId: string) {
  const reminder = await getReminder(reminderId);
  if (!reminder) return;
  
  for (const notifId of reminder.notificationIds) {
    await Notifications.cancelScheduledNotificationAsync(notifId);
  }
  await deleteReminder(reminderId);
}
```

### Update reminder (cancella + ricrea)
```tsx
async function updateReminder(reminderId: string, updates: Partial<Reminder>) {
  await cancelReminder(reminderId);
  const updated = { ...await getReminder(reminderId), ...updates };
  await scheduleReminder(updated);
}
```

---

## Timezone & Orario

### Orario locale dell'utente
- `WEEKLY` trigger usa **orario locale del device** automaticamente
- Non serve gestire timezone manualmente per reminder locali

### Test orario (bypass timezone per debug)
```tsx
// Per testing immediato
trigger: {
  type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
  seconds: 10,
  repeats: false,
}
```

---

## Canali Android

### Crea canale (una volta all'avvio)
```tsx
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

export async function setupNotificationChannels() {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('walk-reminders', {
      name: 'Promemoria passeggiate',
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#2E7D32',
      description: 'Notifiche per i tuoi orari di passeggiata',
      enableVibrate: true,
      enableLights: true,
    });
    
    // Canale basso per notifiche non critiche
    await Notifications.setNotificationChannelAsync('walk-info', {
      name: 'Info passeggiate',
      importance: Notifications.AndroidImportance.DEFAULT,
      description: 'Aggiornamenti e completamento passeggiate',
    });
  }
}
```


---

## Handling Notifiche in Foreground

```tsx
import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});
```

### Mostra comunque in foreground
```tsx
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});
```

---

## Tap su Notifica → Navigazione

```tsx
import { useEffect } from 'react';
import * as Notifications from 'expo-notifications';
import { router } from 'expo-router';

export function useNotificationNavigation() {
  useEffect(() => {
    const listener = Notifications.addNotificationResponseReceivedListener((response) => {
      const data = response.notification.request.content.data;
      if (data?.screen) {
        router.push(data.screen);
      }
    });
    return () => listener.remove();
  }, []);
}
```

### Data payload nel scheduling
```tsx
Notifications.scheduleNotificationAsync({
  content: {
    title: 'Passeggiata completata!',
    body: 'Hai camminato 3.2 km',
    data: { screen: '/walk/detail/abc-123' }, // per navigazione
  },
  trigger: { ... },
});
```

---

## Permessi

```tsx
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';

async function requestPermissions() {
  if (!Device.isDevice) return false;
  
  const { status } = await Notifications.requestPermissionsAsync({
    ios: {
      allowAlert: true,
      allowBadge: true,
      allowSound: true,
      allowCriticalAlerts: false,
    },
  });
  
  return status === 'granted';
}
```

### Verifica stato
```tsx
const { status } = await Notifications.getPermissionsAsync();
if (status !== 'granted') {
  // Mostra onboarding permessi
}
```

---

## Cancellazione Massa / Cleanup

### Cancella tutte le notifiche programmate
```tsx
await Notifications.cancelAllScheduledNotificationsAsync();
```

### Rimuovi canale (Android)
```tsx
await Notifications.deleteNotificationChannelAsync('walk-reminders');
```

---

## Testing

### Trigger immediato per test
```tsx
await Notifications.scheduleNotificationAsync({
  content: { title: 'Test', body: 'Funziona!', sound: true },
  trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 5, repeats: false },
});
```

### Verifica notifiche programmate
```tsx
const scheduled = await Notifications.getAllScheduledNotificationsAsync();
console.log('Programmate:', scheduled.length, scheduled);
```

---

## Common Issues

| Problema | Fix |
|----------|-----|
| Notifica non arriva su Android | Canale non creato o importance sbagliato |
| Notifica non suona | Suono non in assets / `sound: true` mancante |
| Tap non naviga | Listener non registrato / `data.screen` mancante |
| Orario sbagliato | Timezone device / `WEEKLY` usa locale |
| Canale non creato | Chiamato dopo scheduling / Platform check mancante |
| Permesso negato | Onboarding permessi prima di schedulare |
### Importance levels Android
| Livello | Comportamento | Uso |
|---------|---------------|-----|
| `HIGH` | Suono + schermo acceso | Reminder passeggiata |
| `DEFAULT` | Suono, no schermo | Info completamento |
| `LOW` | Solo shade, no suono | Info secondarie |
| `MIN` | Solo shade | Debug |

---

## Suoni Custom

### Config in app.json
```json
{
  "expo": {
    "plugins": [
      ["expo-notifications", {
        "icon": "./assets/notification-icon.png",
        "color": "#2E7D32",
        "sounds": ["./assets/notification-sound.wav"]
      }]
    ]
  }
}
```

### Uso
```tsx
content: {
  title: 'Passeggiata!',
  body: 'È ora di uscire',
  sound: 'notification-sound.wav',  // o true per default
}
```

### Formato audio
- **iOS:** `.caf`, `.aiff`, `.wav` (max 30s)
- **Android:** `.mp3`, `.wav`, `.ogg`
- Posiziona in `assets/`