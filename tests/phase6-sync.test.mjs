import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { createSyncEngine } from '../js/services/sync-engine.mjs';

const copy = value => structuredClone(value);
const keyOf = record => `${record.entity}:${record.id}`;
const name = value => ({ entity: 'profile', id: 'profile', value: { name: value } });
const reminder = date => ({ entity: 'reminder', id: 'eggplant', value: {
    plantId: 'eggplant', plantingDate: date, harvestDate: date === '2026-11-30' ? '2027-02-13' : '2027-02-14',
    daysToHarvest: 75, readHarvestDate: null
} });

function remoteFixture() {
    const remote = { user: { id: 'remote-a', username: 'gardener' }, serverInstanceId: 'instance-one', cursor: 0,
        records: new Map(), receipts: new Map(), pushes: [], offline: false, loseNextResponse: false,
        onPull: null, onPush: null, pullOverride: null };
    remote.edit = record => {
        const next = { ...copy(record), deleted: Boolean(record.deleted), revision: ++remote.cursor };
        remote.records.set(keyOf(next), next); return copy(next);
    };
    const identity = () => ({ user: copy(remote.user), serverInstanceId: remote.serverInstanceId });
    const check = pin => {
        if (remote.offline) throw new Error('Offline');
        if (pin && (pin.userId !== remote.user.id || pin.serverInstanceId !== remote.serverInstanceId)) throw new Error('Pinned shared account changed');
        if (pin && remote.cursor < pin.minCursor) throw new Error('Server rolled back');
    };
    remote.api = {
        async session() { check(); return identity(); },
        async pull(pin) {
            check(pin);
            if (remote.onPull) await remote.onPull();
            return remote.pullOverride || { ...identity(), cursor: remote.cursor, records: copy([...remote.records.values()]) };
        },
        async push(operations, pin) {
            if (remote.onPush) await remote.onPush();
            check(pin);
            remote.pushes.push(copy(operations));
            const results = operations.map(op => {
                const replay = remote.receipts.get(op.operationId);
                if (replay) return copy(replay);
                const current = remote.records.get(keyOf(op));
                const record = (current?.revision ?? 0) === op.baseRevision
                    ? remote.edit({ entity: op.entity, id: op.id, deleted: op.deleted, value: op.value }) : current ?? null;
                const result = { operationId: op.operationId, status: record !== current ? 'applied' : 'conflict', record: copy(record) };
                remote.receipts.set(op.operationId, result); return result;
            });
            if (remote.loseNextResponse) { remote.loseNextResponse = false; throw new Error('Response lost'); }
            return { ...identity(), cursor: remote.cursor, results };
        }
    };
    return remote;
}

function device(remote, initial = [name('Garden User')], options = {}) {
    const local = { ownerId: 'account-device-a', records: new Map(initial.map(record => [keyOf(record), copy(record)])), applied: [] };
    const stored = new Map();
    const store = { async read(owner) { return copy(stored.get(owner) || null); },
        async write(owner, value) { stored.set(owner, copy(value)); } };
    const adapter = {
        snapshot() { return { ownerId: local.ownerId, records: copy([...local.records.values()]) }; },
        apply(changes, owner) {
            assert.equal(local.ownerId, owner);
            for (const change of changes) assert.deepEqual(local.records.get(keyOf(change))?.value ?? null, change.expectedValue);
            for (const change of changes) {
                if (change.deleted) local.records.delete(keyOf(change));
                else local.records.set(keyOf(change), { entity: change.entity, id: change.id, value: copy(change.value) });
            }
            local.applied.push(copy(changes));
        }
    };
    let tail = Promise.resolve();
    const withLock = (_owner, task) => {
        const result = tail.catch(() => {}).then(task); tail = result.catch(() => {}); return result;
    };
    const config = { store, api: remote.api, local: adapter, idFactory: randomUUID, withLock, ...options };
    const engine = createSyncEngine(config);
    return { engine, local, stored, store, adapter, config,
        edit(record) { local.records.set(keyOf(record), copy(record)); },
        remove(key) { local.records.delete(key); },
        state() { return copy(stored.get('account-device-a')); },
        async link() { return engine.link(await remote.api.session()); }
    };
}

test('explicit linking uploads only allowed profile/reminder records and a second device restores them', async () => {
    const server = remoteFixture();
    const first = device(server, [name('Garden User'), reminder('2026-11-30')]);
    assert.equal((await first.engine.getStatus()).linked, false);
    assert.equal(server.records.size, 0);
    await first.link();
    assert.equal(server.records.size, 2);
    const second = device(server);
    await second.link();
    assert.deepEqual(second.local.records.get('reminder:eggplant'), reminder('2026-11-30'));
    assert.equal((await second.engine.getStatus()).conflicts.length, 0);
});

test('offline edits survive engine restart and are discovered without a change event', async () => {
    const server = remoteFixture(); const d = device(server);
    await d.link(); server.offline = true; d.edit(reminder('2026-11-30'));
    await assert.rejects(d.engine.sync(), /Offline/);
    assert.equal(d.local.records.size, 2);
    server.offline = false;
    await createSyncEngine(d.config).sync();
    assert.equal(server.records.get('reminder:eggplant').value.plantingDate, '2026-11-30');
});

test('lost responses retain durable operation IDs and replay without duplicate server revisions', async () => {
    const server = remoteFixture(); const d = device(server);
    await d.link(); d.edit(reminder('2026-11-30')); server.loseNextResponse = true;
    await assert.rejects(d.engine.sync(), /Response lost/);
    const pending = d.state().pending; const revision = server.cursor;
    assert.equal(pending.length, 1);
    await createSyncEngine(d.config).sync();
    assert.equal(server.cursor, revision);
    assert.deepEqual(server.pushes.at(-1), pending);
    assert.equal(d.state().pending.length, 0);
});

test('a new local edit made during a lost response is sent after exact replay of the previous edit', async () => {
    const server = remoteFixture(); const d = device(server);
    await d.link(); d.edit(reminder('2026-11-30')); server.loseNextResponse = true;
    await assert.rejects(d.engine.sync());
    const originalID = d.state().pending[0].operationId;
    d.edit(reminder('2026-12-01'));
    await d.engine.sync();
    assert.equal(server.pushes.at(-2)[0].operationId, originalID);
    assert.notEqual(server.pushes.at(-1)[0].operationId, originalID);
    assert.equal(server.records.get('reminder:eggplant').value.plantingDate, '2026-12-01');
    assert.equal(d.local.records.get('reminder:eggplant').value.plantingDate, '2026-12-01');
});

test('concurrent device edits produce a conflict without overwriting either value', async () => {
    const server = remoteFixture(); const a = device(server); const b = device(server);
    await a.link(); await b.link(); a.edit(name('First Garden')); b.edit(name('Second Garden'));
    await a.engine.sync(); const result = await b.engine.sync();
    assert.equal(result.conflicts.length, 1);
    assert.equal(b.local.records.get('profile:profile').value.name, 'Second Garden');
    assert.equal(server.records.get('profile:profile').value.name, 'First Garden');
    await b.engine.resolveConflict('profile:profile', 'remote');
    assert.equal(b.local.records.get('profile:profile').value.name, 'First Garden');
    assert.equal((await b.engine.getStatus()).conflicts.length, 0);
});

test('keep this device resolves against the newest server revision', async () => {
    const server = remoteFixture(); const d = device(server);
    await d.link(); d.edit(name('Local Garden')); server.edit(name('Other Garden'));
    await d.engine.sync(); server.edit(name('Newest Garden'));
    await d.engine.resolveConflict('profile:profile', 'local');
    assert.equal(server.records.get('profile:profile').value.name, 'Local Garden');
});

test('initial linking preserves unequal local and server gardens as explicit conflicts', async () => {
    const server = remoteFixture(); server.edit(name('Shared Garden'));
    const d = device(server, [name('Existing Garden')]);
    const result = await d.link();
    assert.equal(result.conflicts.length, 1);
    assert.equal(d.local.applied.length, 0);
    assert.equal(server.pushes.length, 0);
});

test('tombstones remove unchanged older-device records and do not resurrect on reconnect', async () => {
    const server = remoteFixture(); const a = device(server, [name('Garden User'), reminder('2026-11-30')]);
    const b = device(server); await a.link(); await b.link();
    a.remove('reminder:eggplant'); await a.engine.sync();
    assert.equal(server.records.get('reminder:eggplant').deleted, true);
    await b.engine.sync();
    assert.equal(b.local.records.has('reminder:eggplant'), false);
    const revision = server.cursor; await b.engine.sync(); assert.equal(server.cursor, revision);
});

test('an edited reminder conflicting with a remote deletion requires explicit resolution', async () => {
    const server = remoteFixture(); const d = device(server, [name('Garden User'), reminder('2026-11-30')]);
    await d.link(); d.edit(reminder('2026-12-01'));
    server.edit({ entity: 'reminder', id: 'eggplant', deleted: true, value: null });
    assert.equal((await d.engine.sync()).conflicts.length, 1);
    assert.equal(server.records.get('reminder:eggplant').deleted, true);
    await d.engine.resolveConflict('reminder:eggplant', 'local');
    assert.equal(server.records.get('reminder:eggplant').deleted, false);
});

test('account reset/signout never becomes remote mass deletion', async () => {
    const server = remoteFixture(); const d = device(server, [name('Garden User'), reminder('2026-11-30')]);
    await d.link(); const revision = server.cursor;
    d.local.ownerId = null; d.local.records.clear();
    await assert.rejects(d.engine.sync(), /Choose a local account/);
    assert.equal(server.cursor, revision); assert.equal(server.records.size, 2);
});

test('local account switching while a pull is in flight cannot apply another owner data', async () => {
    const server = remoteFixture(); const d = device(server); await d.link();
    server.edit(name('Shared New Name'));
    server.onPull = () => { d.local.ownerId = 'account-device-b'; d.edit(name('Other Local Owner')); };
    await assert.rejects(d.engine.sync(), /local account changed/);
    assert.equal(d.local.records.get('profile:profile').value.name, 'Other Local Owner');
    assert.equal(d.local.applied.length, 0);
});

test('pinned shared identity prevents upload if the server session switches immediately before push', async () => {
    const server = remoteFixture(); const d = device(server); await d.link(); d.edit(reminder('2026-11-30'));
    server.onPush = () => { server.user = { id: 'remote-b', username: 'other' }; };
    await assert.rejects(d.engine.sync(), /Pinned shared account changed/);
    assert.equal(server.records.has('reminder:eggplant'), false);
    assert.equal(d.state().pending.length, 1);
});

test('disconnect retains unsynced data and prevents linking this local owner to another shared account', async () => {
    const server = remoteFixture(); const d = device(server); await d.link(); d.edit(reminder('2026-11-30'));
    await d.engine.disconnect(); await assert.rejects(d.engine.sync(), /paused/);
    server.user = { id: 'remote-b', username: 'other' };
    await assert.rejects(d.link(), /different shared account/);
    assert.equal(d.local.records.has('reminder:eggplant'), true);
    assert.equal(server.records.has('reminder:eggplant'), false);
});

test('a shared name cannot upload local roles or credential fields', async () => {
    const server = remoteFixture(); const d = device(server, [{ entity: 'profile', id: 'profile', value: { name: 'Garden User', role: 'admin' } }]);
    await assert.rejects(d.link(), /Unsupported synchronization fields/);
    assert.equal(server.records.size, 0);
});

test('rollback is rejected before conflict resolution can overwrite the local value', async () => {
    const server = remoteFixture(); const d = device(server); await d.link();
    d.edit(name('Local Garden')); server.edit(name('Other Garden')); await d.engine.sync();
    server.pullOverride = { user: server.user, serverInstanceId: server.serverInstanceId, cursor: 0, records: [] };
    await assert.rejects(d.engine.resolveConflict('profile:profile', 'remote'), /moved backwards/);
    assert.equal(d.local.records.get('profile:profile').value.name, 'Local Garden');
});

test('parallel sync calls serialize and do not create duplicate pending operations', async () => {
    const server = remoteFixture(); const d = device(server); await d.link();
    d.edit(reminder('2026-11-30'));
    await Promise.all([d.engine.sync(), d.engine.sync(), d.engine.sync()]);
    assert.equal(server.cursor, 2);
    assert.equal(d.state().pending.length, 0);
});


test('a restored server is rejected before any pending operation is replayed', async () => {
    const server = remoteFixture(); const d = device(server);
    await d.link(); d.edit(reminder('2026-11-30')); server.loseNextResponse = true;
    await assert.rejects(d.engine.sync(), /Response lost/);
    const pushes = server.pushes.length;
    server.cursor = 0; server.records.clear(); server.receipts.clear();
    await assert.rejects(d.engine.sync(), /rolled back|moved backwards/);
    assert.equal(server.pushes.length, pushes);
    assert.equal(d.state().pending.length, 1);
});
