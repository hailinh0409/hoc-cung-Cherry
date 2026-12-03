// SQLite trên máy (node:sqlite, Node 22.13+): kiểm thử, script nạp bài vào bản D1 trên máy (wrangler dev --local).
// Cùng câu SQL với D1 trên Cloudflare (lib/db/d1.js), nên kiểm thử ở đây là kiểm thử đúng lớp nối thật.
import { DatabaseSync } from 'node:sqlite';
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { taoDb } from './d1.js';

export const sqliteExec = db => async (sql, params = []) => db.prepare(sql).all(...params.map(v => (v === undefined ? null : v)));

// Cơ sở dữ liệu mới, đã tạo bảng theo các file migrations/*.sql
export function moSqlite(file = ':memory:', migrations = new URL('../../migrations/', import.meta.url)) {
  const db = new DatabaseSync(file);
  db.exec('PRAGMA foreign_keys = ON');
  if (migrations) for (const f of readdirSync(migrations).filter(x => x.endsWith('.sql')).sort()) db.exec(readFileSync(new URL(f, migrations), 'utf8'));
  return db;
}
export const dbSqlite = db => taoDb(sqliteExec(db));

// File SQLite của D1 trên máy mà `wrangler dev` dùng (.wrangler/state/v3/d1/…/*.sqlite), mới nhất
export function fileD1May(goc = process.cwd()) {
  const dir = join(goc, '.wrangler', 'state', 'v3', 'd1', 'miniflare-D1DatabaseObject');
  if (!existsSync(dir)) return null;
  const ds = readdirSync(dir).filter(f => f.endsWith('.sqlite')).map(f => join(dir, f)).sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs);
  return ds[0] || null;
}
