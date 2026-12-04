import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { createBackend } from '../backend/server.mjs';
import { createSyncEngine } from '../js/services/sync-engine.mjs';

const clone = value => structuredClone(value);
const key = value => `${value.entity}:${value.id}`;
const profile = name => ({ entity: 'profile', id: 'profile', value: { name } });
const plant = date => ({ entity: 'reminder', id: 'eggplant', value: {
    plantId: 'eggplant', plantingDate: date,
    harvestDate: date === '2026-11-30' ? '2027-02-13' : '2027-02-14',
    daysToHarvest: 75, readHarvestDate: null
} });

function browserAdapter(origin) {
    let cookie = '', session = null;
    const control = { offline: false, dropResponse: false };
    async function request(path, { method = 'GET', body, binding } = {}) {
        if (control.offline) throw new Error('Offline test adapter');
        const response = await fetch(origin + '/api/v1' + path, {
            method, headers: {
                Origin: origin, Cookie: cookie, ...(body ? { 'Content-Type': 'application/json' } : {}),
                ...(session ? { 'X-CSRF-Token': session.csrfToken } : {}),
                ...(binding ? { 'X-Releaf-User': binding.userId, 'X-Releaf-Instance': binding.serverInstanceId,
                    'X-Releaf-Min-Cursor': String(binding.minCursor) } : {})
            }, ...(body ? { body: JSON.stringify(body) } : {})
        });
        if (response.headers.get('set-cookie')) cookie = response.headers.get('set-cookie').split(';')[0];
        const data = await response.json();
        if (!response.ok) throw new Error(`${response.status}: ${data.error?.message}`);
        return data;
    }
    return {
        control,
        async authenticate(mode, username) {
            session = await request('/auth/' + mode, { method: 'POST', body: { username, password: 'Disposable integration password 2026!' } });
            return session;
        },
        async session() { session = await request('/auth/session'); return session; },
        pull: binding => request('/sync', { binding }),
        async push(operations, binding) {
            const result = await request('/sync', { method: 'POST', body: { operations }, binding });
            if (control.dropResponse) { control.dropResponse = false; throw new Error('Acknowledgement lost after SQL commit'); }
            return result;
        }
    };
}

function device(api, ownerId, name) {
    let journal = null;
    const values = new Map([[key(profile(name)), profile(name)]]);
    let lock = Promise.resolve();
    const engine = createSyncEngine({
        api,
        store: { async read() { return clone(journal); }, async write(_id, state) { journal = clone(state); } },
        local: {
            snapshot: () => ({ ownerId, records: clone([...values.values()]) }),
            apply(changes, expectedOwner) {
                assert.equal(expectedOwner, ownerId);
                for (const change of changes) assert.deepEqual(values.get(key(change))?.value ?? null, change.expectedValue);
                for (const change of changes) {
                    if (change.deleted) values.delete(key(change));
                    else values.set(key(change), { entity: change.entity, id: change.id, value: clone(change.value) });
                }
            }
        },
        withLock(_id, callback) { const next = lock.catch(() => {}).then(callback); lock = next.catch(() => {}); return next; }
    });
    return { engine, values, journal: () => clone(journal) };
}

test('real sync engines and SQL HTTP API preserve two-device edits, retry IDs, conflicts, deletions and owner isolation', async () => {
    const root = await mkdtemp(join(tmpdir(), 'releaf-phase6-e2e-'));
    let server;
    try {
        const dist = join(root, 'public'); await mkdir(dist); await writeFile(join(dist, 'index.html'), '<!doctype html><title>Temporary test</title>');
        server = createBackend({ dbPath: join(root, 'private', 'test.sqlite'), distPath: dist, port: 0 });
        const origin = await server.start();
        const apiA = browserAdapter(origin); const apiB = browserAdapter(origin); const apiOther = browserAdapter(origin);
        const account = await apiA.authenticate('register', 'sync_gardener');
        await apiB.authenticate('login', 'sync_gardener');
        const other = await apiOther.authenticate('register', 'another_gardener');
        const a = device(apiA, 'account-device-a', 'Shared Gardener');
        const b = device(apiB, 'account-device-b', 'Shared Gardener');
        const outsider = device(apiOther, 'account-device-c', 'Another Gardener');
        await a.engine.link(account);
        a.values.set('reminder:eggplant', plant('2026-11-30'));
        apiA.control.dropResponse = true;
        await assert.rejects(a.engine.sync(), /Acknowledgement lost/);
        const queued = a.journal().pending[0];
        assert.ok(queued.operationId);
        await a.engine.sync();
        assert.equal(a.journal().pending.length, 0);
        await b.engine.link(await apiB.session());
        assert.deepEqual(b.values.get('reminder:eggplant'), plant('2026-11-30'));

        apiB.control.offline = true;
        b.values.set('reminder:eggplant', plant('2026-12-01'));
        await assert.rejects(b.engine.sync(), /Offline/);
        apiB.control.offline = false;
        await b.engine.sync(); await a.engine.sync();
        assert.deepEqual(a.values.get('reminder:eggplant'), plant('2026-12-01'));

        a.values.set('profile:profile', profile('First Version'));
        b.values.set('profile:profile', profile('Second Version'));
        await a.engine.sync();
        assert.equal((await b.engine.sync()).conflicts.length, 1);
        assert.equal(b.values.get('profile:profile').value.name, 'Second Version');
        await b.engine.resolveConflict('profile:profile', 'remote');
        assert.equal(b.values.get('profile:profile').value.name, 'First Version');

        a.values.delete('reminder:eggplant'); await a.engine.sync(); await b.engine.sync();
        assert.equal(b.values.has('reminder:eggplant'), false);
        assert.equal(a.journal().baseline['reminder:eggplant'].deleted, true);
        await outsider.engine.link(other);
        assert.equal(outsider.values.has('reminder:eggplant'), false);
        assert.equal(outsider.values.get('profile:profile').value.name, 'Another Gardener');
        assert.notEqual(outsider.journal().user.id, a.journal().user.id);
    } finally {
        await server?.close();
        await rm(root, { recursive: true, force: true });
    }
});
