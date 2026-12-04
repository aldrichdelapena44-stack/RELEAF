#!/usr/bin/env node
import { DatabaseSync } from 'node:sqlite';
import { lstatSync, realpathSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

/** Explicit operator action after restoring a backup; never initializes a DB. */
export function revokeSessions(databasePath) {
  const requested = resolve(databasePath);
  const info = lstatSync(requested); // A missing path fails before SQLite can create it.
  if (!info.isFile() || info.isSymbolicLink()) throw new Error('Select an existing regular RELEAF database file.');
  const database = new DatabaseSync(realpathSync(requested), { timeout: 5000, allowExtension: false });
  try {
    const version = database.prepare('PRAGMA user_version').get().user_version;
    if (version !== 1) throw new Error('Unsupported RELEAF database schema.');
    const expected = createHash('sha256').update(readFileSync(new URL('./migrations/001-initial.sql', import.meta.url), 'utf8')).digest('hex');
    if (database.prepare('SELECT sha256 FROM schema_migrations WHERE version=1').get()?.sha256 !== expected ||
        !database.prepare("SELECT value FROM settings WHERE key='server_instance_id'").get()?.value) {
      throw new Error('RELEAF database identity or schema checksum does not match.');
    }
    database.exec('BEGIN IMMEDIATE');
    try {
      const result = database.prepare('DELETE FROM sessions').run();
      database.exec('COMMIT');
      return Number(result.changes);
    } catch (error) { database.exec('ROLLBACK'); throw error; }
  } finally { database.close(); }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const argv = process.argv.slice(2);
    if (argv.length !== 2 || argv[0] !== '--database') {
      throw new Error('Usage: node backend/revoke-sessions.mjs --database EXISTING_DATABASE_PATH');
    }
    const count = revokeSessions(argv[1]);
    console.log(`PASS: Revoked ${count} shared-account sessions. Accounts, gardens, receipts and database identity are unchanged. Sign in again on each device.`);
  } catch (error) { console.error(`Session revocation stopped: ${error.message}`); process.exitCode = 1; }
}
