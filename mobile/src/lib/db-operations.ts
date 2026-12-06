import { getDatabase } from './db';
import * as Crypto from 'expo-crypto';

// Types
export interface Walk {
  id: string;
  dogId: string;
  startedAt: string;
  endedAt: string;
  distanceM: number;
  durationS: number;
  avgSpeed: number;
  routeJson: string;
  summary?: string;
  createdAt: string;
}

export interface WalkPoint {
  lat: number;
  lng: number;
  t: number;
  alt: number;
  accuracy: number;
}

export interface Dog {
  id: string;
  name: string;
  breed?: string;
  age?: number;
  photoUri?: string;
  createdAt: string;
}

export interface Reminder {
  id: string;
  label: string;
  time: string;
  days: number[];
  enabled: boolean;
  createdAt: string;
}

// Walk operations
export function saveWalk(walk: Omit<Walk, 'id' | 'createdAt'>): string {
  const db = getDatabase();
  const id = Crypto.randomUUID();
  const now = new Date().toISOString();
  
  db.runSync(
    `INSERT INTO walks (id, dog_id, started_at, ended_at, distance_m, duration_s, avg_speed, route_json, summary, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      walk.dogId,
      walk.startedAt,
      walk.endedAt,
      walk.distanceM,
      walk.durationS,
      walk.avgSpeed,
      walk.routeJson,
      walk.summary ?? null,
      now,
    ]
  );
  
  return id;
}

export function getWalks(limit = 50, offset = 0): Walk[] {
  const db = getDatabase();
  return db.getAllSync<Walk>(
    'SELECT * FROM walks ORDER BY started_at DESC LIMIT ? OFFSET ?',
    [limit, offset]
  );
}

export function getWalkById(id: string): Walk | null {
  const db = getDatabase();
  return db.getFirstSync<Walk>('SELECT * FROM walks WHERE id = ?', [id]) ?? null;
}

export function getWalksByDogId(dogId: string): Walk[] {
  const db = getDatabase();
  return db.getAllSync<Walk>('SELECT * FROM walks WHERE dog_id = ? ORDER BY started_at DESC', [dogId]);
}

export function getTotalStats(): { totalWalks: number; totalDistanceM: number; totalDurationS: number } {
  const db = getDatabase();
  const result = db.getFirstSync<{ totalWalks: number; totalDistanceM: number; totalDurationS: number }>(
    `SELECT 
       COUNT(*) as totalWalks,
       COALESCE(SUM(distance_m), 0) as totalDistanceM,
       COALESCE(SUM(duration_s), 0) as totalDurationS
     FROM walks`
  );
  return result ?? { totalWalks: 0, totalDistanceM: 0, totalDurationS: 0 };
}

export function getWeeklyStats(): Array<{ date: string; distanceM: number; durationS: number; count: number }> {
  const db = getDatabase();
  return db.getAllSync(
    `SELECT 
       date(started_at) as date,
       SUM(distance_m) as distanceM,
       SUM(duration_s) as durationS,
       COUNT(*) as count
     FROM walks
     WHERE started_at >= date('now', '-7 days')
     GROUP BY date(started_at)
     ORDER BY date`
  );
}

export function getLastWalk(): Walk | null {
  const db = getDatabase();
  return db.getFirstSync<Walk>('SELECT * FROM walks ORDER BY started_at DESC LIMIT 1') ?? null;
}

// Dog operations
export function getDogs(): Dog[] {
  const db = getDatabase();
  return db.getAllSync<Dog>('SELECT * FROM dogs ORDER BY created_at');
}

export function getDogById(id: string): Dog | null {
  const db = getDatabase();
  return db.getFirstSync<Dog>('SELECT * FROM dogs WHERE id = ?', [id]) ?? null;
}

export function upsertDog(dog: Omit<Dog, 'createdAt'> & { createdAt?: string }): string {
  const db = getDatabase();
  const now = new Date().toISOString();
  
  const existing = db.getFirstSync<{ id: string }>('SELECT id FROM dogs WHERE id = ?', [dog.id]);
  
  if (existing) {
    db.runSync(
      `UPDATE dogs SET name = ?, breed = ?, age = ?, photo_uri = ? WHERE id = ?`,
      [dog.name, dog.breed ?? null, dog.age ?? null, dog.photoUri ?? null, dog.id]
    );
  } else {
    db.runSync(
      `INSERT INTO dogs (id, name, breed, age, photo_uri, created_at) VALUES (?, ?, ?, ?, ?, ?)`,
      [dog.id, dog.name, dog.breed ?? null, dog.age ?? null, dog.photoUri ?? null, now]
    );
  }
  
  return dog.id;
}

// Reminder operations
export function getReminders(): Reminder[] {
  const db = getDatabase();
  const rows = db.getAllSync<{ id: string; label: string; time: string; days: string; enabled: number; created_at: string }>(
    'SELECT * FROM reminders ORDER BY created_at'
  );
  return rows.map((r) => ({
    ...r,
    days: JSON.parse(r.days),
    enabled: Boolean(r.enabled),
    createdAt: r.created_at,
  }));
}

export function saveReminder(reminder: Omit<Reminder, 'id' | 'createdAt'> & { id?: string }): string {
  const db = getDatabase();
  const id = reminder.id ?? Crypto.randomUUID();
  const now = new Date().toISOString();
  
  db.runSync(
    `INSERT OR REPLACE INTO reminders (id, label, time, days, enabled, created_at)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [id, reminder.label, reminder.time, JSON.stringify(reminder.days), reminder.enabled ? 1 : 0, now]
  );
  
  return id;
}

export function deleteReminder(id: string): void {
  const db = getDatabase();
  db.runSync('DELETE FROM reminders WHERE id = ?', [id]);
}

// Settings
export function getSetting(key: string): string | null {
  const db = getDatabase();
  const result = db.getFirstSync<{ value: string }>('SELECT value FROM settings WHERE key = ?', [key]);
  return result?.value ?? null;
}

export function setSetting(key: string, value: string): void {
  const db = getDatabase();
  db.runSync('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)', [key, value]);
}