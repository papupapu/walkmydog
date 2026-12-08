import { useReminders } from './useReminders';
import { nextWalkFromReminders } from '@/lib/schedule';
import type { NextWalk } from '@/lib/schedule';

export function useNextWalk(): NextWalk | null {
  const { data: reminders } = useReminders();
  return nextWalkFromReminders(reminders ?? [], new Date());
}
