import { nextWalkFromReminders } from './schedule';
import type { Reminder } from './db-operations';

function makeReminder(overrides: Partial<Reminder>): Reminder {
  return {
    id: 'r1',
    label: 'Passeggiata',
    time: '07:30',
    days: [1, 3, 5],
    enabled: true,
    createdAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  };
}

// mercoledì 9 dicembre 2026, ore 8:00 (getDay() === 3)
const NOW = new Date('2026-12-09T08:00:00');

describe('nextWalkFromReminders', () => {
  it('returns null when there are no reminders', () => {
    expect(nextWalkFromReminders([], NOW)).toBeNull();
  });

  it('returns null when all reminders are disabled', () => {
    const result = nextWalkFromReminders([makeReminder({ enabled: false })], NOW);
    expect(result).toBeNull();
  });

  it('returns null when the only matching day time already passed', () => {
    const result = nextWalkFromReminders([makeReminder({ days: [3], time: '07:30' })], NOW);
    expect(result).toBeNull();
  });

  it('returns today reminder when its time is still upcoming', () => {
    const result = nextWalkFromReminders([makeReminder({ days: [3], time: '23:00' })], NOW);
    expect(result).toEqual({ time: '23:00', days: ['Mer'] });
  });

  it('returns next week when today time already passed', () => {
    // days [1, 3] (Lun, Mer): today Mer 07:30 passed -> next Lun
    const result = nextWalkFromReminders([makeReminder({ days: [1, 3], time: '07:30' })], NOW);
    expect(result).toEqual({ time: '07:30', days: ['Lun', 'Mer'] });
  });

  it('returns the next matching day with the reminder days labels', () => {
    // days [1, 5] (Lun, Ven): next is Ven (day 5)
    const result = nextWalkFromReminders([makeReminder({ days: [1, 5], time: '07:30' })], NOW);
    expect(result).toEqual({ time: '07:30', days: ['Lun', 'Ven'] });
  });

  it('picks the reminder whose occurrence is first', () => {
    const r1 = makeReminder({ days: [4], time: '23:00' }); // Gio 23:00
    const r2 = makeReminder({ days: [5], time: '09:00' }); // Ven 09:00
    const result = nextWalkFromReminders([r1, r2], NOW);
    expect(result).toEqual({ time: '23:00', days: ['Gio'] });
  });

  it('ignores disabled reminders even if they match', () => {
    const result = nextWalkFromReminders(
      [makeReminder({ days: [3], time: '23:00', enabled: false })],
      NOW
    );
    expect(result).toBeNull();
  });
});
