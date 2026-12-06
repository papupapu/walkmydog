import { openDatabaseSync } from 'expo-sqlite';

// Schema
export const dogs = {
  tableName: 'dogs',
  columns: {
    id: 'id TEXT PRIMARY KEY',
    name: 'name TEXT NOT NULL',
    breed: 'breed TEXT',
    age: 'age INTEGER',
    photoUri: 'photo_uri TEXT',
    createdAt: 'created_at TEXT NOT NULL',
  },
};

export const walks = {
  tableName: 'walks',
  columns: {
    id: 'id TEXT PRIMARY KEY',
    dogId: 'dog_id TEXT NOT NULL REFERENCES dogs(id)',
    startedAt: 'started_at TEXT NOT NULL',
    endedAt: 'ended_at TEXT NOT NULL',
    distanceM: 'distance_m INTEGER NOT NULL',
    durationS: 'duration_s INTEGER NOT NULL',
    avgSpeed: 'avg_speed REAL NOT NULL',
    routeJson: 'route_json TEXT NOT NULL',
    summary: 'summary TEXT',
    createdAt: 'created_at TEXT NOT NULL',
  },
};

export const reminders = {
  tableName: 'reminders',
  columns: {
    id: 'id TEXT PRIMARY KEY',
    label: 'label TEXT NOT NULL',
    time: 'time TEXT NOT NULL',
    days: 'days TEXT NOT NULL',
    enabled: 'enabled INTEGER NOT NULL DEFAULT 1',
    createdAt: 'created_at TEXT NOT NULL',
  },
};

export const settings = {
  tableName: 'settings',
  columns: {
    key: 'key TEXT PRIMARY KEY',
    value: 'value TEXT NOT NULL',
  },
};

// Database instance
let dbInstance: ReturnType<typeof openDatabaseSync> | null = null;

export function getDatabase() {
  if (!dbInstance) {
    dbInstance = openDatabaseSync('walkmydog.db');
    initDatabase(dbInstance);
  }
  return dbInstance;
}

function initDatabase(db: ReturnType<typeof openDatabaseSync>) {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS dogs (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      breed TEXT,
      age INTEGER,
      photo_uri TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS walks (
      id TEXT PRIMARY KEY,
      dog_id TEXT NOT NULL REFERENCES dogs(id),
      started_at TEXT NOT NULL,
      ended_at TEXT NOT NULL,
      distance_m INTEGER NOT NULL,
      duration_s INTEGER NOT NULL,
      avg_speed REAL NOT NULL,
      route_json TEXT NOT NULL,
      summary TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS reminders (
      id TEXT PRIMARY KEY,
      label TEXT NOT NULL,
      time TEXT NOT NULL,
      days TEXT NOT NULL,
      enabled INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_walks_dog_id ON walks(dog_id);
    CREATE INDEX IF NOT EXISTS idx_walks_started_at ON walks(started_at);
  `);

  // Insert default dog if none exists
  const existingDog = db.getFirstSync<{ id: string }>('SELECT id FROM dogs LIMIT 1');
  if (!existingDog) {
    const now = new Date().toISOString();
    db.runSync(
      'INSERT INTO dogs (id, name, breed, age, created_at) VALUES (?, ?, ?, ?, ?)',
      ['default', 'Buddy', 'Golden Retriever', 3, now]
    );
  }
}