import { getDogById, getDogs, upsertDog } from './db-operations';

const mockDb: {
  execSync: jest.Mock;
  runSync: jest.Mock;
  getAllSync: jest.Mock;
  getFirstSync: jest.Mock;
} = {
  execSync: jest.fn(),
  runSync: jest.fn(),
  getAllSync: jest.fn(() => []),
  getFirstSync: jest.fn(() => null),
};

jest.mock('expo-crypto', () => ({ randomUUID: jest.fn(() => 'mock-uuid') }));

jest.mock('expo-sqlite', () => ({
  __esModule: true,
  openDatabaseSync: jest.fn(() => mockDb),
  SQLiteDatabase: jest.fn(),
}));

describe('db-operations dog functions', () => {
  it('upsertDog inserts a new dog', () => {
    const id = upsertDog({ id: 'd2', name: 'Rex', breed: 'Pug', age: 2 });
    expect(id).toBe('d2');
    expect(mockDb.runSync).toHaveBeenCalled();
  });

  it('getDogs returns the rows from db', () => {
    const row = { id: 'default', name: 'Buddy', createdAt: '2026-01-01T00:00:00.000Z' };
    mockDb.getAllSync.mockReturnValueOnce([row]);
    const dogs = getDogs();
    expect(dogs).toHaveLength(1);
    expect(dogs[0]?.id).toBe('default');
  });

  it('getDogById returns null when the dog does not exist', () => {
    const result = getDogById('missing');
    expect(result).toBeNull();
  });
});

