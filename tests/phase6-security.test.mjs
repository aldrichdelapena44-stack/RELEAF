/** Independent HTTP/security acceptance for the Phase 6 backend. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readFile, rm, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';
import { request as httpRequest } from 'node:http';
import { createBackend } from '../backend/server.mjs';

const PASSWORD = 'A long garden passphrase 2026';
const jsonClone = value => JSON.parse(JSON.stringify(value));
const identityHeaders = session => ({ 'X-Releaf-User': session.user.id, 'X-Releaf-Instance': session.serverInstanceId, 'X-Releaf-Min-Cursor': '0' });
const profileOp = (name = 'Garden Keeper', baseRevision = 0) => ({
  operationId: randomUUID(), entity: 'profile', id: 'profile', baseRevision,
  deleted: false, value: { name }
});
const reminderValue = () => ({
  plantId: 'eggplant', plantingDate: '2026-11-30', harvestDate: '2027-02-13',
  daysToHarvest: 75, readHarvestDate: null
});
const reminderOp = (baseRevision = 0) => ({
  operationId: randomUUID(), entity: 'reminder', id: 'eggplant', baseRevision,
  deleted: false, value: reminderValue()
});

async function fixture(t, options = {}) {
  const root = await mkdtemp(join(tmpdir(), 'releaf-security-'));
  const distPath = join(root, 'dist');
  await mkdir(distPath);
  await writeFile(join(distPath, 'index.html'), '<!doctype html><title>RELEAF security fixture</title>');
  await writeFile(join(distPath, 'release-report.json'), JSON.stringify({ release: 'security-fixture', offlineAssets: [] }));
  const dbPath = join(root, 'private', 'releaf.sqlite');
  let backend = createBackend({ dbPath, distPath, port: 0, ...options });
  let origin = await backend.start();
  if (typeof origin !== 'string') origin = backend.origin;
  assert.match(origin, /^http:\/\/127\.0\.0\.1:\d+$/);
  t.after(async () => {
    await backend.close();

    const outsideLink = join(distPath, 'outside');

    await rm(outsideLink, {
        recursive: true,
        force: true,
        maxRetries: 10,
        retryDelay: 200
    });

    await rm(root, {
        recursive: true,
        force: true,
        maxRetries: 10,
        retryDelay: 200
    });
});
  const state = {
    root, distPath, dbPath,
    get backend() { return backend; },
    get origin() { return origin; },
    async restart() {
      await backend.close();
      backend = createBackend({ dbPath, distPath, port: 0, ...options });
      origin = await backend.start();
      if (typeof origin !== 'string') origin = backend.origin;
    },
    async call(path, { method = 'GET', body, cookie, csrfToken, headers = {}, rawBody } = {}) {
      const response = await fetch(origin + '/api/v1' + path, {
        method,
        headers: {
          ...(method === 'GET' ? {} : { Origin: origin, 'Content-Type': 'application/json' }),
          ...(cookie ? { Cookie: cookie } : {}),
          ...(csrfToken ? { 'X-CSRF-Token': csrfToken } : {}),
          ...headers
        },
        ...(rawBody !== undefined ? { body: rawBody } : body !== undefined ? { body: JSON.stringify(body) } : {})
      });
      const text = await response.text();
      let data;
      try { data = JSON.parse(text); } catch { data = null; }
      return { response, status: response.status, data, text };
    },
    async register(username) {
      const result = await state.call('/auth/register', { method: 'POST', body: { username, password: PASSWORD } });
      assert.equal(result.status, 201, result.text);
      const setCookie = result.response.headers.get('set-cookie');
      assert.ok(setCookie, 'registration must issue an HTTP session cookie');
      return { ...result.data, cookie: setCookie.split(';')[0], setCookie };
    },
    async push(session, operations, options = {}) {
      const { headers = {}, ...rest } = options;
      return state.call('/sync', { method: 'POST', cookie: session.cookie, csrfToken: session.csrfToken, body: { operations }, headers: { ...identityHeaders(session), ...headers }, ...rest });
    },
    async pull(session) { return state.call('/sync', { cookie: session.cookie, headers: identityHeaders(session) }); }
  };
  return state;
}

function requireClientError(result) {
  assert.ok(result.status >= 400 && result.status < 500, result.text);
  assert.equal(typeof result.data?.error?.code, 'string');
  assert.equal(typeof result.data?.error?.message, 'string');
  assert.doesNotMatch(result.text, /SQLITE_|scrypt\$|Error:|node:internal|\bstack\b/);
}

function rawGet(origin, path) {
  return new Promise((resolve, reject) => {
    const request = httpRequest(origin, { path, method: 'GET' }, response => {
      let text = '';
      response.setEncoding('utf8'); response.on('data', chunk => { text += chunk; });
      response.on('end', () => resolve({ status: response.statusCode, text, headers: response.headers }));
    });
    request.on('error', reject); request.end();
  });
}

test('Phase 6 security: anonymous access and public responses expose no private account or database data', async t => {
  const f = await fixture(t);
  const health = await f.call('/health');
  assert.equal(health.status, 200);
  assert.equal(health.data.service, 'releaf-backend');
  assert.doesNotMatch(health.text, /releaf\.sqlite|password|csrfToken|accountCount|private[\\/]/i);
  const session = await f.call('/auth/session');
  assert.equal(session.status, 200);
  assert.equal(session.data.user, null);
  assert.equal(session.data.csrfToken, null);
  assert.equal((await f.call('/sync')).status, 401);
  const register = await f.call('/auth/register', { method: 'POST', body: { username: 'untrustedrole', password: PASSWORD, role: 'admin' } });
  requireClientError(register);
});

test('Phase 6 security: two authenticated users cannot read or overwrite each other’s records', async t => {
  const f = await fixture(t);
  const a = await f.register('garden_user_a');
  const b = await f.register('garden_user_b');
  assert.notEqual(a.user.id, b.user.id);
  const sharedOperationId = randomUUID();
  const first = { ...profileOp('Alice Garden'), operationId: sharedOperationId };
  const second = { ...profileOp('Bruno Garden'), operationId: sharedOperationId };
  assert.equal((await f.push(a, [first])).data.results[0].status, 'applied');
  assert.equal((await f.push(b, [second])).data.results[0].status, 'applied');
  const snapshotA = (await f.pull(a)).data;
  const snapshotB = (await f.pull(b)).data;
  assert.equal(snapshotA.user.id, a.user.id);
  assert.equal(snapshotB.user.id, b.user.id);
  assert.deepEqual(snapshotA.records.map(r => r.value), [{ name: 'Alice Garden' }]);
  assert.deepEqual(snapshotB.records.map(r => r.value), [{ name: 'Bruno Garden' }]);
  const forged = await f.push(a, [{ ...profileOp('Forged Owner', snapshotA.records[0].revision), userId: b.user.id }]);
  requireClientError(forged);
  assert.equal((await f.pull(b)).data.records[0].value.name, 'Bruno Garden');
});


test('Phase 6 security: pinned remote identity prevents a cookie switch from uploading one local garden into another account', async t => {
  const f = await fixture(t);
  const a = await f.register('pinned_account_a');
  const b = await f.register('pinned_account_b');
  const result = await f.call('/sync', {
    method: 'POST', cookie: b.cookie, csrfToken: b.csrfToken,
    headers: identityHeaders(a), body: { operations: [profileOp('Private A Garden')] }
  });
  assert.equal(result.status, 409, result.text);
  assert.equal(result.data.error.code, 'ACCOUNT_CHANGED');
  const wrongServer = await f.push(a, [profileOp()], { headers: { 'X-Releaf-Instance': randomUUID() } });
  assert.equal(wrongServer.status, 409, wrongServer.text);
  assert.equal(wrongServer.data.error.code, 'INSTANCE_CHANGED');
  const missingPins = await f.call('/sync', { cookie: a.cookie });
  assert.equal(missingPins.status, 400, missingPins.text);
  assert.equal((await f.pull(a)).data.records.length, 0);
  assert.equal((await f.pull(b)).data.records.length, 0);
});

test('Phase 6 security: unknown ownership, role and credential fields are rejected at every mutation boundary', async t => {
  const f = await fixture(t);
  const user = await f.register('strict_fields');
  const samples = [
    { operations: [profileOp()], userId: randomUUID() },
    { operations: [{ ...profileOp(), ownerId: 'guest' }] },
    { operations: [{ ...profileOp(), role: 'admin' }] },
    { operations: [{ ...profileOp(), value: { name: 'Allowed Name', credential: { hash: 'forged' } } }] },
    { operations: [{ ...profileOp(), entity: 'users', value: { role: 'admin' } }] }
  ];
  for (const body of samples) {
    const result = await f.call('/sync', { method: 'POST', cookie: user.cookie, csrfToken: user.csrfToken, headers: identityHeaders(user), body });
    requireClientError(result);
  }
  assert.equal((await f.pull(user)).data.records.length, 0);
});

test('Phase 6 security: valid sessions still require an exact origin and an independent CSRF token for mutations', async t => {
  const f = await fixture(t);
  const user = await f.register('csrf_checks');
  const cases = [
    { headers: { Origin: 'https://attacker.example' } },
    { headers: { Origin: 'null' } },
    { headers: { Origin: f.origin + '.attacker.example' } },
    { headers: { Origin: '' } },
    { csrfToken: '' },
    { csrfToken: 'incorrect-token' },
    { headers: { 'Content-Type': 'text/plain' } }
  ];
  for (const options of cases) requireClientError(await f.push(user, [profileOp()], options));
  assert.equal((await f.pull(user)).data.records.length, 0);
  const ok = await f.push(user, [profileOp()]);
  assert.equal(ok.status, 200, ok.text);
  assert.equal(ok.data.results[0].status, 'applied');
});

test('Phase 6 security: session cookies are opaque, HttpOnly and Strict, and logout invalidates the saved cookie', async t => {
  const f = await fixture(t);
  const user = await f.register('session_checks');
  assert.match(user.setCookie, /;\s*HttpOnly(?:;|$)/i);
  assert.match(user.setCookie, /;\s*SameSite=Strict(?:;|$)/i);
  assert.doesNotMatch(user.setCookie, /;\s*Domain=/i);
  assert.doesNotMatch(user.cookie, /session_checks|Garden|password/i);
  const pulled = await f.pull(user);
  assert.equal(pulled.status, 200);
  assert.match(pulled.response.headers.get('cache-control') || '', /no-store/i);
  const logout = await f.call('/auth/logout', { method: 'POST', cookie: user.cookie, csrfToken: user.csrfToken, body: {} });
  assert.equal(logout.status, 200, logout.text);
  assert.equal((await f.pull(user)).status, 401);
  assert.equal((await f.call('/auth/session', { cookie: user.cookie })).data.user, null);
});

test('Phase 6 security: successful login rotates the presented session and failed login discloses no password state', async t => {
  const f = await fixture(t);
  const user = await f.register('rotate_session');
  const bad = await f.call('/auth/login', { method: 'POST', body: { username: 'rotate_session', password: 'A different incorrect passphrase' } });
  assert.equal(bad.status, 401, bad.text);
  assert.doesNotMatch(bad.text, /scrypt|salt|credential|hash|A different|A long garden/);
  const login = await f.call('/auth/login', { method: 'POST', cookie: user.cookie, body: { username: 'rotate_session', password: PASSWORD } });
  assert.equal(login.status, 200, login.text);
  const newCookie = login.response.headers.get('set-cookie')?.split(';')[0];
  assert.ok(newCookie);
  assert.notEqual(newCookie, user.cookie);
  assert.equal((await f.pull(user)).status, 401, 'presented prior session must be revoked on rotation');
  assert.equal((await f.call('/sync', { cookie: newCookie, headers: identityHeaders(login.data) })).status, 200);
});

test('Phase 6 security: lost-response retries are idempotent and altered operation-ID replays cannot mutate records', async t => {
  const f = await fixture(t);
  const user = await f.register('idempotency_user');
  const operation = profileOp('First Garden');
  const first = await f.push(user, [operation]);
  assert.equal(first.status, 200, first.text);
  const retry = await f.push(user, [jsonClone(operation)]);
  assert.equal(retry.status, 200, retry.text);
  assert.deepEqual(retry.data.results, first.data.results);
  assert.equal(retry.data.cursor, first.data.cursor);
  const altered = await f.push(user, [{ ...operation, value: { name: 'Changed Payload' } }]);
  assert.equal(altered.status, 409, altered.text);
  const snapshot = (await f.pull(user)).data;
  assert.equal(snapshot.cursor, first.data.cursor);
  assert.equal(snapshot.records[0].value.name, 'First Garden');
});

test('Phase 6 security: invalid batches and forged harvest data are rejected before any member is written', async t => {
  const f = await fixture(t);
  const user = await f.register('invalid_batches');
  const invalidValues = [
    { ...reminderValue(), daysToHarvest: 1, harvestDate: '2026-12-01' },
    { ...reminderValue(), plantingDate: '2026-02-30' },
    { ...reminderValue(), readHarvestDate: '2026-11-30' },
    { ...reminderValue(), plantId: 'not-a-real-plant' },
    { ...reminderValue(), extra: 'private-data' }
  ];
  for (const value of invalidValues) {
    const result = await f.push(user, [profileOp(), { ...reminderOp(), value }]);
    requireClientError(result);
    assert.equal((await f.pull(user)).data.records.length, 0);
  }
  const deleteProfile = await f.push(user, [{ ...profileOp(), deleted: true, value: null }]);
  requireClientError(deleteProfile);
});

test('Phase 6 security: two writers with the same base revision produce one commit and one explicit conflict', async t => {
  const f = await fixture(t);
  const user = await f.register('concurrent_writers');
  const initial = await f.push(user, [profileOp('Initial Name')]);
  const revision = initial.data.results[0].record.revision;
  const [left, right] = await Promise.all([
    f.push(user, [profileOp('Left Device', revision)]),
    f.push(user, [profileOp('Right Device', revision)])
  ]);
  assert.equal(left.status, 200, left.text);
  assert.equal(right.status, 200, right.text);
  assert.deepEqual([left.data.results[0].status, right.data.results[0].status].sort(), ['applied', 'conflict']);
  const applied = [left, right].find(r => r.data.results[0].status === 'applied').data.results[0].record;
  const snapshot = (await f.pull(user)).data;
  assert.deepEqual(snapshot.records[0], applied);
});

test('Phase 6 security: durable tombstones stop a stale device from silently resurrecting a deleted reminder', async t => {
  const f = await fixture(t);
  const user = await f.register('tombstone_user');
  const created = await f.push(user, [reminderOp()]);
  assert.equal(created.status, 200, created.text);
  const before = created.data.results[0].record;
  const remove = { ...reminderOp(before.revision), deleted: true, value: null };
  const deleted = await f.push(user, [remove]);
  assert.equal(deleted.data.results[0].status, 'applied');
  const tombstone = deleted.data.results[0].record;
  assert.equal(tombstone.deleted, true);
  for (const oldBase of [0, before.revision]) {
    const stale = await f.push(user, [reminderOp(oldBase)]);
    assert.equal(stale.data.results[0].status, 'conflict');
    assert.deepEqual(stale.data.results[0].record, tombstone);
  }
  assert.deepEqual((await f.pull(user)).data.records, [tombstone]);
});

test('Phase 6 security: SQL records, tombstones, receipts and server identity survive a real server restart', async t => {
  const f = await fixture(t);
  const user = await f.register('persistent_user');
  const profile = profileOp("O'Neil Garden");
  const created = await f.push(user, [profile, reminderOp()]);
  assert.equal(created.status, 200, created.text);
  const reminder = created.data.results.find(r => r.record.entity === 'reminder').record;
  await f.push(user, [{ ...reminderOp(reminder.revision), deleted: true, value: null }]);
  const expected = (await f.pull(user)).data;
  await f.restart();
  const restored = await f.pull(user);
  assert.equal(restored.status, 200, restored.text);
  assert.deepEqual(restored.data, expected);
  const retry = await f.push(user, [profile]);
  assert.equal(retry.status, 200, retry.text);
  assert.deepEqual(retry.data.results[0], created.data.results[0]);
  const bytes = await readFile(f.dbPath);
  assert.equal(bytes.subarray(0, 15).toString(), 'SQLite format 3');
  assert.equal(bytes.includes(Buffer.from(PASSWORD)), false, 'database must never contain plaintext passwords');
  assert.equal(bytes.includes(Buffer.from(user.cookie.split('=')[1])), false, 'database must not persist the raw session token');
});

test('Phase 6 security: static serving rejects traversal, private source paths and symlinks outside dist', async t => {
  const f = await fixture(t);
  const privatePath = join(f.root, 'private-marker.txt');
  const marker = 'PRIVATE_SQLITE_AND_SOURCE_MUST_NOT_LEAK';
  await writeFile(privatePath, marker);
  const outsideDirectory = join(f.root, 'outside-private');
  await mkdir(outsideDirectory);
  await writeFile(join(outsideDirectory, 'marker.txt'), marker);
  await symlink(outsideDirectory, join(f.distPath, 'outside'), 'junction');
  const paths = [
    '/../private-marker.txt', '/%2e%2e/private-marker.txt', '/..%2fprivate-marker.txt',
    '/%2e%2e%5cprivate-marker.txt', '/backend/server.mjs', '/private/releaf.sqlite',
    '/outside/marker.txt', '/package.json', '/.env'
  ];
  for (const path of paths) {
    const response = await rawGet(f.origin, path);
    assert.ok(response.status >= 400 && response.status < 500, path + ': ' + response.status);
    assert.equal(response.text.includes(marker), false, path);
    assert.equal(response.text.includes('SQLite format 3'), false, path);
  }
  const index = await rawGet(f.origin, '/');
  assert.equal(index.status, 200);
  assert.match(index.text, /RELEAF security fixture/);
});

test('Phase 6 security: expired sessions are rejected by the server even when a client keeps the cookie', async t => {
  let now = Date.parse('2026-11-30T00:00:00Z');
  const f = await fixture(t, { now: () => now });
  const user = await f.register('expired_session');
  assert.equal((await f.pull(user)).status, 200);
  now += 366 * 24 * 60 * 60 * 1000;
  assert.equal((await f.pull(user)).status, 401);
  assert.equal((await f.call('/auth/session', { cookie: user.cookie })).data.user, null);
});

test('Phase 6 security: oversized or malformed JSON bodies fail without writes or internal diagnostics', async t => {
  const f = await fixture(t);
  const user = await f.register('body_limits');
  for (const rawBody of ['{"operations":', JSON.stringify({ operations: [], padding: 'x'.repeat(2 * 1024 * 1024) })]) {
    const result = await f.call('/sync', { method: 'POST', cookie: user.cookie, csrfToken: user.csrfToken, headers: identityHeaders(user), rawBody });
    requireClientError(result);
  }
  assert.equal((await f.pull(user)).data.records.length, 0);
});
