import { useQuery } from '@tanstack/react-query';
import { getReminders } from '@/lib/db-operations';

export const reminderKeys = {
  all: ['reminders'] as const,
};

export function useReminders() {
  return useQuery({
    queryKey: reminderKeys.all,
    queryFn: getReminders,
    staleTime: 1000 * 60 * 5,
  });
}
