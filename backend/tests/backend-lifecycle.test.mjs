import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { randomUUID, createHash } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { createBackend } from '../server.mjs';
import { backupDatabase } from '../backup.mjs';
import { revokeSessions } from '../revoke-sessions.mjs';

const password = 'A long garden password 2026!';
const reminder = (date = '2026-11-30') => ({
  plantId: 'pechay', plantingDate: date, harvestDate: date === '2026-11-30' ? '2026-12-30' : '2026-12-31',
  daysToHarvest: 30, readHarvestDate: null
});
const operation = (entity, id, value, baseRevision = 0, deleted = false) => ({
  operationId: randomUUID(), entity, id, baseRevision, deleted, value
});

async function fixture(t, options = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'releaf-backend-test-'));
  const distPath = join(dir, 'dist'), dbPath = join(dir, 'private.sqlite');
  mkdirSync(distPath);
  writeFileSync(join(distPath, 'index.html'), '<!doctype html><h1>RELEAF acceptance fixture</h1>');
  writeFileSync(join(distPath, 'release-report.json'), JSON.stringify({ release: 'fixture' }));
  let instance = createBackend({ dbPath, distPath, port: 0, ...options });
  await instance.start();
  t.after(async () => { await instance.close(); rmSync(dir, { recursive: true, force: true }); });
  return {
    dir, dbPath, distPath,
    get backend() { return instance; },
    async restart() {
      await instance.close();
      instance = createBackend({ dbPath, distPath, port: 0, ...options });
      await instance.start();
    },
    async request(path, { method = 'GET', body, account, headers = {} } = {}) {
      const response = await fetch(instance.origin + '/api/v1' + path, {
        method,
        headers: {
          ...(method === 'POST' ? { Origin: instance.origin, 'Content-Type': 'application/json' } : {}),
          ...(account ? {
            Cookie: account.cookie, 'X-CSRF-Token': account.csrfToken,
            'X-Releaf-User': account.user.id, 'X-Releaf-Instance': account.serverInstanceId,
            'X-Releaf-Min-Cursor': String(account.minCursor ?? 0)
          } : {}),
          ...headers
        },
        ...(body === undefined ? {} : { body: JSON.stringify(body) })
      });
      return { status: response.status, body: await response.json(), cookie: response.headers.get('set-cookie'), headers: response.headers };
    },
    async register(username) {
      const result = await this.request('/auth/register', { method: 'POST', body: { username, password } });
      assert.equal(result.status, 201);
      return { ...result.body, cookie: result.cookie.split(';')[0] };
    }
  };
}

test('real SQL/API isolates two users and syncs two devices with retry, conflict and deletion protection', async t => {
  const f = await fixture(t);
  const alice = await f.register('alice_garden');
  const bob = await f.register('bob_garden');
  const login = await f.request('/auth/login', { method: 'POST', body: { username: 'ALICE_GARDEN', password } });
  assert.equal(login.status, 200);
  const aliceOtherDevice = { ...login.body, cookie: login.cookie.split(';')[0] };
  assert.equal(aliceOtherDevice.user.id, alice.user.id);
  assert.notEqual(aliceOtherDevice.cookie, alice.cookie);

  const original = operation('reminder', 'pechay', reminder());
  const created = await f.request('/sync', { method: 'POST', body: { operations: [original] }, account: alice });
  assert.equal(created.status, 200); assert.equal(created.body.results[0].status, 'applied');
  const revision1 = created.body.results[0].record.revision;

  const retried = await f.request('/sync', { method: 'POST', body: { operations: [original] }, account: aliceOtherDevice });
  assert.deepEqual(retried.body, created.body, 'lost-response retry returns identical durable result');
  const bobsCopy = await f.request('/sync', { account: bob });
  assert.deepEqual(bobsCopy.body.records, []);
  const alicesCopy = await f.request('/sync', { account: aliceOtherDevice });
  assert.equal(alicesCopy.body.records[0].value.plantingDate, '2026-11-30');

  const stale = operation('reminder', 'pechay', reminder('2026-12-01'));
  const conflict = await f.request('/sync', { method: 'POST', body: { operations: [stale] }, account: aliceOtherDevice });
  assert.equal(conflict.body.results[0].status, 'conflict');
  assert.equal(conflict.body.results[0].record.revision, revision1);
  const resolved = await f.request('/sync', {
    method: 'POST', body: { operations: [operation('reminder', 'pechay', reminder('2026-12-01'), revision1)] }, account: aliceOtherDevice
  });
  assert.equal(resolved.body.results[0].status, 'applied');
  const revision2 = resolved.body.results[0].record.revision;

  const removed = await f.request('/sync', {
    method: 'POST', body: { operations: [operation('reminder', 'pechay', null, revision2, true)] }, account: alice
  });
  assert.equal(removed.body.results[0].record.deleted, true);
  const oldDevice = await f.request('/sync', {
    method: 'POST', body: { operations: [operation('reminder', 'pechay', reminder(), revision1)] }, account: aliceOtherDevice
  });
  assert.equal(oldDevice.body.results[0].status, 'conflict');
  assert.equal(oldDevice.body.results[0].record.deleted, true, 'tombstone blocks resurrection by stale revision');

  const bobsIndependent = await f.request('/sync', {
    method: 'POST', body: { operations: [operation('reminder', 'pechay', reminder())] }, account: bob
  });
  assert.equal(bobsIndependent.body.results[0].record.revision, 1, 'each user has an independent revision sequence');
  const aliceProfile = operation('profile', 'profile', { name: 'Alice Garden' });
  await f.request('/sync', { method: 'POST', body: { operations: [aliceProfile] }, account: alice });
  const changedReplay = await f.request('/sync', {
    method: 'POST', body: { operations: [{ ...aliceProfile, value: { name: 'Different Name' } }] }, account: alice
  });
  assert.equal(changedReplay.status, 409);

  const rawTokens = f.backend.store.database.prepare('SELECT token_hash FROM sessions').all();
  const aliceToken = alice.cookie.split('=')[1];
  assert(rawTokens.some(row => row.token_hash === createHash('sha256').update(aliceToken).digest('hex')));
  assert(rawTokens.every(row => !row.token_hash.includes(aliceToken)));
  const credential = JSON.parse(f.backend.store.database.prepare('SELECT password_record FROM users WHERE id=?').get(alice.user.id).password_record);
  assert.equal(credential.algorithm, 'scrypt'); assert.equal(credential.N, 65536); assert.equal(credential.p, 2);
  assert(!JSON.stringify(credential).includes(password));

  const previousInstance = alice.serverInstanceId;
  await f.restart();
  const restored = await f.request('/sync', { account: alice });
  assert.equal(restored.status, 200);
  assert.equal(restored.body.serverInstanceId, previousInstance);
  assert.equal(restored.body.records.find(record => record.entity === 'profile').value.name, 'Alice Garden');
  assert.equal(restored.body.records.find(record => record.entity === 'reminder').deleted, true);
  const replayAfterRestart = await f.request('/sync', { method: 'POST', body: { operations: [original] }, account: alice });
  assert.deepEqual(replayAfterRestart.body.results, created.body.results);
  assert.equal((await f.request('/sync', { account: alice })).body.records.find(record => record.entity === 'reminder').deleted, true,
    'historical replay does not restore an old record');
});

test('validation rejects unauthorized shapes and malformed batches atomically before SQL writes', async t => {
  const f = await fixture(t);
  const user = await f.register('valid_garden');
  const good = operation('profile', 'profile', { name: 'Valid Garden' });
  const bad = operation('reminder', 'pechay', { ...reminder(), daysToHarvest: 1 });
  const batch = await f.request('/sync', { method: 'POST', body: { operations: [good, bad] }, account: user });
  assert.equal(batch.status, 400);
  assert.deepEqual((await f.request('/sync', { account: user })).body.records, []);
  const spoof = await f.request('/sync', { method: 'POST', body: { operations: [{ ...good, userId: 'someone-else' }] }, account: user });
  assert.equal(spoof.status, 400);
  const spoofRole = await f.request('/auth/register', { method: 'POST', body: { username: 'administrator', password, role: 'admin' } });
  assert.equal(spoofRole.status, 400);
  assert.equal((await f.request('/sync', { method: 'POST', body: { operations: [good] }, account: user })).status, 200);
  const originalCursor = (await f.request('/sync', { account: user })).body.cursor;
  const partialRollback = await f.request('/sync', {
    method: 'POST', body: { operations: [operation('reminder', 'pechay', reminder()), { ...good, value: { name: 'Tampered Replay' } }] }, account: user
  });
  assert.equal(partialRollback.status, 409);
  const snapshot = (await f.request('/sync', { account: user })).body;
  assert.equal(snapshot.cursor, originalCursor);
  assert.equal(snapshot.records.length, 1, 'a replay mismatch rolls back any earlier operation in the same batch');
});

test('online backup includes committed WAL data and refuses overwrite; original remains usable', async t => {
  const f = await fixture(t);
  const user = await f.register('backup_garden');
  await f.request('/sync', {
    method: 'POST', body: { operations: [operation('profile', 'profile', { name: 'Backup Garden' })] }, account: user
  });
  const backupPath = join(f.dir, 'snapshot.sqlite');
  const saved = await backupDatabase(f.dbPath, backupPath);
  assert.equal(saved, backupPath); assert(existsSync(saved));
  const before = readFileSync(saved);
  await assert.rejects(backupDatabase(f.dbPath, backupPath), /new backup filename/);
  assert.deepEqual(readFileSync(saved), before);
  const restored = new DatabaseSync(saved, { readOnly: true });
  try {
    assert.equal(restored.prepare('PRAGMA integrity_check').get().integrity_check, 'ok');
    assert.equal(restored.prepare('SELECT username FROM users').get().username, 'backup_garden');
    assert.equal(JSON.parse(restored.prepare('SELECT value_json FROM records').get().value_json).name, 'Backup Garden');
    assert.equal(restored.prepare('SELECT count(*) AS total FROM operation_receipts').get().total, 1);
  } finally { restored.close(); }
  assert.equal((await f.request('/sync', { account: user })).status, 200);
});

test('session expiry and logout are enforced by SQL state, not only by browser cookie removal', async t => {
  let clock = 1806552000000;
  const f = await fixture(t, { now: () => clock });
  const user = await f.register('session_garden');
  assert.equal((await f.request('/auth/session', { account: user })).body.user.id, user.user.id);
  const signedOut = await f.request('/auth/logout', { method: 'POST', body: {}, account: user });
  assert.equal(signedOut.status, 200);
  assert.match(signedOut.cookie, /Max-Age=0/);
  assert.equal((await f.request('/sync', { account: user })).status, 401);
  const login = await f.request('/auth/login', { method: 'POST', body: { username: 'session_garden', password } });
  const renewed = { ...login.body, cookie: login.cookie.split(';')[0] };
  clock += 12 * 60 * 60 * 1000 + 1;
  assert.equal((await f.request('/auth/session', { account: renewed })).body.user, null);
  assert.equal((await f.request('/sync', { account: renewed })).status, 401);
});

test('a restored older database rejects pending writes before mutation even if the record base revision still matches', async t => {
  const f = await fixture(t);
  const user = await f.register('restore_garden');
  const initial = await f.request('/sync', {
    method: 'POST', body: { operations: [operation('reminder', 'pechay', reminder())] }, account: user
  });
  const revision = initial.body.results[0].record.revision;
  const backupPath = join(f.dir, 'earlier.sqlite');
  await backupDatabase(f.dbPath, backupPath);
  const advanced = await f.request('/sync', {
    method: 'POST', body: { operations: [operation('profile', 'profile', { name: 'Restore Garden' })] }, account: user
  });
  const acknowledged = advanced.body.cursor;
  await f.backend.close();
  // Restore a complete, verified earlier SQL snapshot, retaining its instance ID.
  const { copyFileSync } = await import('node:fs');
  rmSync(f.dbPath + '-wal', { force: true }); rmSync(f.dbPath + '-shm', { force: true });
  copyFileSync(backupPath, f.dbPath);
  assert.equal(revokeSessions(f.dbPath), 1);
  const absentPath = join(f.dir, 'must-not-be-created.sqlite');
  assert.throws(() => revokeSessions(absentPath));
  assert.equal(existsSync(absentPath), false);
  await f.restart();
  assert.equal((await f.request('/sync', { account: user })).status, 401, 'restored sessions are revoked before clients reconnect');
  const signIn = await f.request('/auth/login', { method: 'POST', body: { username: 'restore_garden', password } });
  assert.equal(signIn.status, 200);
  const signedIn = { ...signIn.body, cookie: signIn.cookie.split(';')[0] };
  assert.equal(signedIn.serverInstanceId, user.serverInstanceId, 'revocation preserves the database identity');
  const guardedUser = { ...signedIn, minCursor: acknowledged };
  const pulled = await f.request('/sync', { account: guardedUser });
  assert.equal(pulled.status, 409); assert.equal(pulled.body.error.code, 'SERVER_ROLLED_BACK');
  const pending = operation('reminder', 'pechay', reminder('2026-12-01'), revision);
  const rejected = await f.request('/sync', { method: 'POST', body: { operations: [pending] }, account: guardedUser });
  assert.equal(rejected.status, 409); assert.equal(rejected.body.error.code, 'SERVER_ROLLED_BACK');
  const unchanged = (await f.request('/sync', { account: signedIn })).body;
  assert.equal(unchanged.cursor, revision);
  assert.equal(unchanged.records[0].value.plantingDate, '2026-11-30');
  assert.equal(f.backend.store.database.prepare('SELECT count(*) AS total FROM operation_receipts WHERE operation_id=?').get(pending.operationId).total, 0);
});
