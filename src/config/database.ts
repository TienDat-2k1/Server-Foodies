import 'dotenv/config';
import Database from 'better-sqlite3';
import path from 'node:path';

const dbPath = path.resolve(
  process.cwd(),
  process.env.DB_PATH || 'database/foodie.sqlite',
);

const db = new Database(dbPath, {
  fileMustExist: true,
  timeout: 5000,
});

db.pragma('foreign_keys = ON');
db.pragma('journal_mode = WAL');
db.pragma('busy_timeout = 5000');
db.pragma('synchronous = NORMAL');

export function checkDatabase() {
  const result = db.prepare('SELECT sqlite_version() AS version').get();

  return {
    connected: true,
    sqlite: result,
  };
}

export default db;
