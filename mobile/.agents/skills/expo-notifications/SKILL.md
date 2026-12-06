# Skill: expo-notifications

**Use when:** notifiche locali, scheduling ricorrente, permessi, canali Android, handling tap, foreground/background.

## Quick reference
- `expo-notifications` + `expo-device` per push token (se push futuro)
- **MVP = Solo notifiche locali** (nessun server push)
- Config in `app.json` (icona, colore, suoni)
- Canali Android per priorità/gruppo

## Config app.json (già in M0)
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

## Setup permessi
```tsx
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';

async function registerForPush() {
  if (Device.isDevice) {
    const { status } = await Notifications.requestPermissionsAsync();
    return status === 'granted';
  }
  return false;
}
```

## Canale Android (per reminder)
```tsx
import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

Notifications.setNotificationChannelAsync('walk-reminders', {
  name: 'Promemoria passeggiate',
  importance: Notifications.AndroidImportance.HIGH,
  vibrationPattern: [0, 250, 250, 250],
  lightColor: '#2E7D32',
  description: 'Notifiche per i tuoi orari di passeggiata',
});
```

## Scheduling ricorrente (MVP: giorni settimana + HH:mm)
```tsx
import * as Notifications from 'expo-notifications';

interface Reminder {
  id: string;
  label: string;
  time: string; // "HH:mm"
  days: number[]; // 1-7 (Lun-Dom)
  enabled: boolean;
}

function scheduleReminder(reminder: Reminder) {
  if (!reminder.enabled) return;

  const [hours, minutes] = reminder.time.split(':').map(Number);
  
  reminder.days.forEach((day) => {
    Notifications.scheduleNotificationAsync({
      content: {
        title: '🐕 Ora della passeggiata!',
        body: reminder.label,
        sound: true,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
        dayOfWeek: day, // 1=Lun ... 7=Dom
        hour: hours,
        minute: minutes,
        channelId: 'walk-reminders',
        repeats: true,
      },
    });
  });
}

function cancelReminder(reminderId: string) {
  // Per cancellare serve l'identificatore della notifica
  // In pratica: salva i notification IDs nel DB e cancella per ID
  Notifications.cancelScheduledNotificationAsync(notificationId);
}
```

## Handling tap su notifica
```tsx
import { useEffect } from 'react';
import * as Notifications from 'expo-notifications';
import { router } from 'expo-router';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export function useNotificationListener() {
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

## References
- `references/recurring-scheduling.md` — scheduling ricorrente giorni+ora, cancellazione, update, timezone
- Expo Notifications docs: https://docs.expo.dev/versions/latest/sdk/notifications/