import type { Reminder } from './db-operations';

// Day labels indexed by reminder day number: 1=Lun ... 7=Dom
// (convention from the expo-notifications skill: dayOfWeek 1=Lun ... 7=Dom)
export const DAY_LABELS = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'];

export interface NextWalk {
  time: string;
  days: string[];
}

function dayLabel(day: number): string {
  const index = day - 1;
  if (index >= 0 && index < DAY_LABELS.length) {
    return DAY_LABELS[index] ?? String(day);
  }
  return String(day);
}

function toTimeString(date: Date): string {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}

export function nextWalkFromReminders(reminders: Reminder[], now: Date): NextWalk | null {
  const enabled = reminders.filter((reminder) => reminder.enabled);
  if (enabled.length === 0) return null;

  for (let delta = 0; delta < 7; delta++) {
    // Day number (1=Lun ... 7=Dom) of the day `delta` days from now
    const dayNumber = ((now.getDay() + delta + 6) % 7) + 1;
    for (const reminder of enabled) {
      if (!reminder.days.includes(dayNumber)) continue;
      if (delta === 0 && reminder.time <= toTimeString(now)) continue;
      return { time: reminder.time, days: reminder.days.map(dayLabel) };
    }
  }
  return null;
}
