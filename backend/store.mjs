import { DatabaseSync } from 'node:sqlite';
import { readFileSync, mkdirSync, existsSync, lstatSync, openSync, closeSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { ApiError } from './errors.mjs';

const migration = readFileSync(new URL('./migrations/001-initial.sql', import.meta.url), 'utf8');
const migrationHash = createHash('sha256').update(migration).digest('hex');
const MAX_RECEIPTS_PER_USER = 50000;

function recordFrom(row) {
  return row ? {
    entity: row.entity, id: row.entity_id, revision: row.revision,
    deleted: Boolean(row.deleted), value: row.value_json === null ? null : JSON.parse(row.value_json)
  } : null;
}

export function createStore({ dbPath, now = Date.now }) {
  if (typeof dbPath !== 'string' || !dbPath) throw new Error('A database path is required.');
  if (dbPath !== ':memory:') {
    dbPath = resolve(dbPath);
    mkdirSync(dirname(dbPath), { recursive: true, mode: 0o700 });
    if (existsSync(dbPath)) {
      const info = lstatSync(dbPath);
      if (!info.isFile() || info.isSymbolicLink()) throw new Error('Database must be a regular local file.');
    } else {
      const fd = openSync(dbPath, 'wx', 0o600); closeSync(fd);
    }
  }
  const database = new DatabaseSync(dbPath, { timeout: 5000, enableForeignKeyConstraints: true, allowExtension: false });
  try {
    database.exec('PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL; PRAGMA busy_timeout=5000;');
    const version = database.prepare('PRAGMA user_version').get().user_version;
    if (version !== 0 && version !== 1) throw new Error('Unsupported backend database schema version.');
    database.exec('BEGIN IMMEDIATE');
    try {
      if (version === 0) {
        const existing = database.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'").all();
        if (existing.length) throw new Error('Refusing to initialize an unrelated database.');
        database.exec(migration);
        database.prepare('INSERT INTO schema_migrations(version,sha256,applied_at) VALUES(1,?,?)').run(migrationHash, now());
        database.prepare('INSERT INTO settings(key,value) VALUES(?,?)').run('server_instance_id', randomUUID());
        database.exec('PRAGMA user_version=1');
      } else {
        const row = database.prepare('SELECT sha256 FROM schema_migrations WHERE version=1').get();
        if (row?.sha256 !== migrationHash) throw new Error('Backend migration checksum does not match.');
      }
      database.exec('COMMIT');
    } catch (error) { database.exec('ROLLBACK'); throw error; }
  } catch (error) { database.close(); throw error; }

  const serverInstanceId = database.prepare("SELECT value FROM settings WHERE key='server_instance_id'").get()?.value;
  if (!serverInstanceId) { database.close(); throw new Error('Backend database identity is missing.'); }
  let closed = false;
  const byUsername = database.prepare('SELECT id,username,password_record FROM users WHERE username=?');
  const insertUser = database.prepare('INSERT INTO users(id,username,password_record,cursor,created_at) VALUES(?,?,?,0,?)');
  const byRecord = database.prepare('SELECT entity,entity_id,revision,deleted,value_json FROM records WHERE user_id=? AND entity=? AND entity_id=?');
  const receipt = database.prepare('SELECT request_hash,result_json FROM operation_receipts WHERE user_id=? AND operation_id=?');

  return {
    database,
    serverInstanceId,
    getUserByUsername(username) { return byUsername.get(username) ?? null; },
    getUserCursor(userId) { return database.prepare('SELECT cursor FROM users WHERE id=?').get(userId)?.cursor ?? null; },
    createUser(username, passwordRecord) {
      if (database.prepare('SELECT count(*) AS total FROM users').get().total >= 1000) {
        throw new ApiError(429, 'ACCOUNT_CAPACITY', 'This server has reached its configured account capacity.');
      }
      const user = { id: randomUUID(), username };
      try { insertUser.run(user.id, username, passwordRecord, now()); }
      catch (error) {
        if (String(error.message).includes('UNIQUE constraint failed: users.username')) {
          throw new ApiError(409, 'USERNAME_UNAVAILABLE', 'That username is unavailable.');
        }
        throw error;
      }
      return user;
    },
    createSession(userId, tokenHash, csrfToken) {
      const timestamp = now(), expiresAt = timestamp + 12 * 60 * 60 * 1000;
      database.exec('BEGIN IMMEDIATE');
      try {
        database.prepare('DELETE FROM sessions WHERE expires_at<=?').run(timestamp);
        database.prepare('INSERT INTO sessions(token_hash,user_id,csrf_token,created_at,expires_at) VALUES(?,?,?,?,?)')
          .run(tokenHash, userId, csrfToken, timestamp, expiresAt);
        database.prepare('DELETE FROM sessions WHERE user_id=? AND token_hash NOT IN (SELECT token_hash FROM sessions WHERE user_id=? ORDER BY created_at DESC, rowid DESC LIMIT 10)')
          .run(userId, userId);
        database.exec('COMMIT');
      } catch (error) { database.exec('ROLLBACK'); throw error; }
      return expiresAt;
    },
    getSession(tokenHash) {
      const session = database.prepare('SELECT s.token_hash,s.csrf_token,s.expires_at,u.id,u.username FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=?')
        .get(tokenHash);
      if (!session) return null;
      if (session.expires_at <= now()) {
        database.prepare('DELETE FROM sessions WHERE token_hash=?').run(tokenHash); return null;
      }
      return { user: { id: session.id, username: session.username }, csrfToken: session.csrf_token, expiresAt: session.expires_at };
    },
    deleteSession(tokenHash) { database.prepare('DELETE FROM sessions WHERE token_hash=?').run(tokenHash); },
    snapshot(user, minimumCursor = 0) {
      database.exec('BEGIN');
      try {
        const row = database.prepare('SELECT cursor FROM users WHERE id=?').get(user.id);
        if (!row) throw new ApiError(401, 'AUTH_REQUIRED', 'Sign in to your shared account.');
        if (row.cursor < minimumCursor) throw new ApiError(409, 'SERVER_ROLLED_BACK', 'The shared database is older than this device. Review the database restore before synchronizing.');
        const result = {
          serverInstanceId, user: { id: user.id, username: user.username }, cursor: row.cursor,
          records: database.prepare('SELECT entity,entity_id,revision,deleted,value_json FROM records WHERE user_id=? ORDER BY entity,entity_id')
            .all(user.id).map(recordFrom)
        };
        database.exec('COMMIT');
        return result;
      } catch (error) { database.exec('ROLLBACK'); throw error; }
    },
    applyOperations(user, operations, minimumCursor = 0) {
      database.exec('BEGIN IMMEDIATE');
      try {
        let cursor = database.prepare('SELECT cursor FROM users WHERE id=?').get(user.id)?.cursor;
        if (!Number.isSafeInteger(cursor)) throw new ApiError(401, 'AUTH_REQUIRED', 'Sign in to your shared account.');
        if (cursor < minimumCursor) throw new ApiError(409, 'SERVER_ROLLED_BACK', 'The shared database is older than this device. Review the database restore before synchronizing.');
        const count = database.prepare('SELECT count(*) AS total FROM operation_receipts WHERE user_id=?').get(user.id).total;
        const fresh = operations.filter(op => !receipt.get(user.id, op.operationId)).length;
        if (count + fresh > MAX_RECEIPTS_PER_USER) throw new ApiError(429, 'SYNC_CAPACITY', 'This account has reached its synchronization history capacity. Contact the server owner.');
        const results = [];
        for (const operation of operations) {
          const digest = createHash('sha256').update(JSON.stringify(operation)).digest('hex');
          const seen = receipt.get(user.id, operation.operationId);
          if (seen) {
            if (seen.request_hash !== digest) throw new ApiError(409, 'OPERATION_REUSED', 'An operation ID was reused with different content.');
            results.push(JSON.parse(seen.result_json));
            continue;
          }
          const current = recordFrom(byRecord.get(user.id, operation.entity, operation.id));
          let result;
          if ((current?.revision ?? 0) !== operation.baseRevision) {
            result = { operationId: operation.operationId, status: 'conflict', record: current };
          } else {
            if (cursor >= Number.MAX_SAFE_INTEGER) throw new ApiError(507, 'REVISION_CAPACITY', 'Server revision capacity reached.');
            cursor++;
            const record = {
              entity: operation.entity, id: operation.id, revision: cursor,
              deleted: operation.deleted, value: operation.value
            };
            database.prepare('INSERT INTO records(user_id,entity,entity_id,revision,deleted,value_json) VALUES(?,?,?,?,?,?) ON CONFLICT(user_id,entity,entity_id) DO UPDATE SET revision=excluded.revision,deleted=excluded.deleted,value_json=excluded.value_json')
              .run(user.id, record.entity, record.id, record.revision, record.deleted ? 1 : 0, record.value === null ? null : JSON.stringify(record.value));
            database.prepare('INSERT INTO changes(user_id,sequence,entity,entity_id,record_json,created_at) VALUES(?,?,?,?,?,?)')
              .run(user.id, cursor, record.entity, record.id, JSON.stringify(record), now());
            result = { operationId: operation.operationId, status: 'applied', record };
          }
          database.prepare('INSERT INTO operation_receipts(user_id,operation_id,request_hash,result_json,created_at) VALUES(?,?,?,?,?)')
            .run(user.id, operation.operationId, digest, JSON.stringify(result), now());
          results.push(result);
        }
        database.prepare('UPDATE users SET cursor=? WHERE id=?').run(cursor, user.id);
        database.exec('COMMIT');
        return { serverInstanceId, user: { id: user.id, username: user.username }, cursor, results };
      } catch (error) { database.exec('ROLLBACK'); throw error; }
    },
    close() { if (!closed) { database.close(); closed = true; } }
  };
}
