/**
 * RELEAF shared garden synchronization.
 * Server identity never replaces a local owner ID. Only the explicit allowlist
 * of profile names and garden reminders can enter this journal.
 */
const clone = value => structuredClone(value);
const keyOf = record => `${record.entity}:${record.id}`;
const effective = record => record && !record.deleted ? record.value : null;
const canonical = value => value === null || typeof value !== "object"
    ? JSON.stringify(value)
    : Array.isArray(value)
        ? `[${value.map(canonical).join(",")}]`
        : `{${Object.keys(value).sort().map(key => `${JSON.stringify(key)}:${canonical(value[key])}`).join(",")}}`;
const equal = (a, b) => canonical(a ?? null) === canonical(b ?? null);

function requireRecord(record, server = false) {
    if (!record || !["profile", "reminder"].includes(record.entity) ||
        typeof record.id !== "string" ||
        (record.entity === "profile" ? record.id !== "profile" : !/^[a-z0-9_-]+$/.test(record.id))) {
        throw new Error("Invalid synchronization record.");
    }
    if (server && (!Number.isSafeInteger(record.revision) || record.revision < 1 || typeof record.deleted !== "boolean")) {
        throw new Error("Invalid server record revision.");
    }
    const value = effective(record);
    if (record.deleted) {
        if (record.entity === "profile" || record.value !== null) throw new Error("Invalid synchronized deletion.");
        return;
    }
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Invalid synchronization value.");
    const allowed = record.entity === "profile"
        ? ["name"]
        : ["plantId", "plantingDate", "harvestDate", "daysToHarvest", "readHarvestDate"];
    if (Object.keys(value).length !== allowed.length || Object.keys(value).some(key => !allowed.includes(key))) {
        throw new Error("Unsupported synchronization fields; credentials and roles cannot be uploaded.");
    }
    if (record.entity === "profile") {
        if (typeof value.name !== "string" || !value.name.trim() || value.name.length > 100) throw new Error("Invalid profile name.");
    } else if (value.plantId !== record.id || typeof value.plantingDate !== "string" ||
        typeof value.harvestDate !== "string" || !Number.isInteger(value.daysToHarvest) ||
        (value.readHarvestDate !== null && value.readHarvestDate !== value.harvestDate)) {
        throw new Error("Invalid garden reminder.");
    }
}

function mapRecords(records, server = false) {
    if (!Array.isArray(records) || records.length > 64) throw new Error("Invalid synchronization inventory.");
    const map = new Map();
    for (const record of records) {
        requireRecord(record, server);
        const key = keyOf(record);
        if (map.has(key)) throw new Error("Duplicate synchronization record.");
        map.set(key, clone(record));
    }
    return map;
}

function validateState(state, ownerId) {
    if (!state || state.version !== 1 || state.ownerId !== ownerId ||
        !state.user?.id || !state.serverInstanceId || !Array.isArray(state.pending) ||
        !state.baseline || !state.conflicts || typeof state.enabled !== "boolean" ||
        !Number.isSafeInteger(state.cursor) || state.cursor < 0) {
        throw new Error("The synchronization journal is invalid. Existing data has been retained.");
    }
    for (const record of Object.values(state.baseline)) requireRecord(record, true);
    const ids = new Set();
    for (const operation of state.pending) {
        requireRecord(operation);
        if (!operation.operationId || ids.has(operation.operationId) ||
            !Number.isSafeInteger(operation.baseRevision) || operation.baseRevision < 0) {
            throw new Error("The pending synchronization journal is invalid.");
        }
        ids.add(operation.operationId);
    }
    return state;
}

export function createSyncEngine({ store, api, local, idFactory = () => crypto.randomUUID(), withLock }) {
    if (!store || !api || !local || typeof withLock !== "function") throw new TypeError("A persistent journal, API, local adapter and cross-tab lock are required.");

    async function snapshot(ownerId) {
        const current = await local.snapshot();
        if (!current?.ownerId || !/^account-[a-zA-Z0-9-]+$/.test(current.ownerId)) {
            throw new Error("Choose a local account before connecting a shared garden.");
        }
        if (ownerId && current.ownerId !== ownerId) throw new Error("The local account changed. No downloaded data was applied.");
        return { ownerId: current.ownerId, map: mapRecords(current.records) };
    }

    async function verifyIdentity(response, state) {
        if (!response?.user?.id) throw new Error("Sign in to the shared account to synchronize.");
        if (response.user.id !== state.user.id || response.serverInstanceId !== state.serverInstanceId) {
            throw new Error("The shared account or server changed. Synchronization was stopped to protect this garden.");
        }
        await snapshot(state.ownerId);
    }

    async function save(state) {
        await store.write(state.ownerId, clone(state));
    }

    const binding = state => ({
        userId: state.user.id, serverInstanceId: state.serverInstanceId,
        minCursor: Math.max(state.cursor, ...Object.values(state.baseline).map(record => record.revision))
    });

    async function checkedSnapshot(response, state) {
        await verifyIdentity(response, state);
        if (!Number.isSafeInteger(response.cursor) || response.cursor < state.cursor) {
            throw new Error("The server snapshot moved backwards. Review the database restore before synchronizing.");
        }
        const remote = mapRecords(response.records, true);
        for (const record of remote.values()) {
            if (record.revision > response.cursor) throw new Error("The server snapshot revision is inconsistent.");
        }
        for (const [key, baseline] of Object.entries(state.baseline)) {
            const record = remote.get(key);
            if (!record || record.revision < baseline.revision) {
                throw new Error("The server lost an acknowledged record or deletion. Existing local data was retained.");
            }
        }
        return remote;
    }

    function operation(record, baseline) {
        return {
            operationId: idFactory(), entity: record.entity, id: record.id,
            baseRevision: baseline?.revision ?? 0,
            deleted: Boolean(record.deleted), value: record.deleted ? null : clone(record.value)
        };
    }

    function conflict(state, key, localRecord, remoteRecord, fallback) {
        const identity = localRecord || remoteRecord || fallback;
        state.conflicts[key] = {
            key, entity: identity.entity, id: identity.id,
            local: localRecord ? clone(localRecord.value) : null,
            remote: remoteRecord ? clone(remoteRecord) : null
        };
    }

    async function pushPending(state) {
        if (!state.pending.length) return;
        const pending = clone(state.pending);
        await snapshot(state.ownerId);
        const result = await api.push(pending, binding(state));
        await verifyIdentity(result, state);
        if (!Array.isArray(result.results) || result.results.length !== pending.length ||
            new Set(result.results.map(item => item.operationId)).size !== pending.length) {
            throw new Error("The server did not acknowledge every pending operation. The journal was retained.");
        }
        const outcomes = [];
        for (const sent of pending) {
            const outcome = result.results.find(item => item.operationId === sent.operationId);
            if (!outcome || !["applied", "conflict"].includes(outcome.status)) throw new Error("Invalid synchronization acknowledgement.");
            if (outcome.record) {
                requireRecord(outcome.record, true);
                if (keyOf(outcome.record) !== keyOf(sent)) throw new Error("The server acknowledged a different record.");
            }
            if (outcome.status === "applied" && (!outcome.record ||
                outcome.record.revision <= sent.baseRevision || outcome.record.deleted !== sent.deleted ||
                !equal(effective(outcome.record), effective(sent)))) {
                throw new Error("The server acknowledgement did not match the saved operation.");
            }
            outcomes.push({ sent, outcome });
        }
        const current = (await snapshot(state.ownerId)).map;
        for (const { sent, outcome } of outcomes) {
            const key = keyOf(sent);
            if (outcome.status === "applied") {
                state.baseline[key] = clone(outcome.record);
                delete state.conflicts[key];
            } else {
                conflict(state, key, current.get(key), outcome.record, sent);
            }
        }
        state.pending = state.pending.filter(item => !pending.some(sent => sent.operationId === item.operationId));
        await save(state);
    }

    async function pullAndReconcile(state) {
        const response = await api.pull(binding(state));
        const remote = await checkedSnapshot(response, state);
        const localMap = (await snapshot(state.ownerId)).map;
        const changes = [];
        const next = clone(state);
        const keys = new Set([...localMap.keys(), ...remote.keys(), ...Object.keys(state.baseline)]);
        for (const key of keys) {
            const l = localMap.get(key);
            const r = remote.get(key);
            const b = state.baseline[key];
            const localValue = l?.value ?? null;
            const remoteValue = effective(r);
            const recordIdentity = l || r || b;

            if (state.conflicts[key]) {
                if (equal(localValue, remoteValue)) {
                    if (r) next.baseline[key] = clone(r);
                    delete next.conflicts[key];
                } else conflict(next, key, l, r, recordIdentity);
                continue;
            }

            if (!b) {
                if (l && !r) next.pending.push(operation(l));
                else if (l && r && !equal(localValue, remoteValue)) conflict(next, key, l, r);
                else if (!l && r && !r.deleted) {
                    changes.push({ ...clone(r), expectedValue: null });
                    next.baseline[key] = clone(r);
                } else if (r) next.baseline[key] = clone(r);
                continue;
            }

            const localChanged = !equal(localValue, effective(b));
            const remoteChanged = r.revision !== b.revision || !equal(remoteValue, effective(b));
            if (localChanged && remoteChanged && !equal(localValue, remoteValue)) {
                conflict(next, key, l, r, b);
            } else if (localChanged && !equal(localValue, remoteValue)) {
                next.pending.push(operation(l || { ...b, deleted: true, value: null }, r));
            } else {
                if (!equal(localValue, remoteValue)) changes.push({ ...clone(r), expectedValue: clone(localValue) });
                next.baseline[key] = clone(r);
                delete next.conflicts[key];
            }
        }

        // The transactional adapter rechecks expected values inside its own
        // atomic repository update, so a newer local edit is never overwritten.
        const latest = (await snapshot(state.ownerId)).map;
        for (const change of changes) {
            if (!equal(latest.get(keyOf(change))?.value ?? null, change.expectedValue)) {
                throw new Error("This garden changed during synchronization. Retry to preserve the newer edit.");
            }
        }
        if (changes.length) await local.apply(changes, state.ownerId);
        next.initialized = true;
        next.cursor = response.cursor;
        Object.assign(state, next);
        // Save pending operation IDs before any request is sent. Re-scanning
        // against the baseline recovers edits missed by a local change event.
        await save(state);
    }

    async function run(state) {
        if (!state.enabled) throw new Error("Synchronization is paused for this local profile.");
        await verifyIdentity(await api.session(), state);
        // Detect a restored database before replaying any pending mutation.
        // The pinned minimum cursor also lets the server reject the write if
        // a restore happens between this preflight and the following request.
        await checkedSnapshot(await api.pull(binding(state)), state);
        await pushPending(state); // exact replay after a lost response
        await pullAndReconcile(state);
        if (state.pending.length) {
            await pushPending(state);
            await pullAndReconcile(state);
        }
        state.error = null;
        state.lastSync = new Date().toISOString();
        await save(state);
        return status(state);
    }

    async function status(state) {
        if (!state) return { linked: false, enabled: false, pending: 0, conflicts: [], lastSync: null, error: null };
        let dirty = 0;
        try {
            const current = (await snapshot(state.ownerId)).map;
            const keys = new Set([...current.keys(), ...Object.keys(state.baseline)]);
            dirty = [...keys].filter(key => !state.conflicts[key] &&
                !state.pending.some(item => keyOf(item) === key) &&
                !equal(current.get(key)?.value ?? null, effective(state.baseline[key]))).length;
        } catch { /* An account switch is reported by the calling operation. */ }
        return {
            linked: true, enabled: state.enabled, ownerId: state.ownerId,
            user: clone(state.user), serverInstanceId: state.serverInstanceId,
            pending: state.pending.length + dirty, conflicts: Object.values(clone(state.conflicts)),
            lastSync: state.lastSync, error: state.error
        };
    }

    async function locked(action, { allowUnlinked = false } = {}) {
        const { ownerId } = await snapshot();
        return withLock(ownerId, async () => {
            await snapshot(ownerId);
            let state = await store.read(ownerId);
            if (state) state = validateState(clone(state), ownerId);
            if (!state && !allowUnlinked) throw new Error("Link this local garden to a shared account first.");
            try { return await action(state, ownerId); }
            catch (error) {
                if (state) {
                    state.error = error instanceof Error ? error.message : "Synchronization could not finish.";
                    await save(state);
                }
                throw error;
            }
        });
    }

    return Object.freeze({
        async getStatus() {
            let current;
            try { current = await snapshot(); } catch { return status(null); }
            const state = await store.read(current.ownerId);
            return status(state ? validateState(state, current.ownerId) : null);
        },
        link(session) {
            return locked(async (existing, ownerId) => {
                if (!session?.user?.id || !session.serverInstanceId) throw new Error("Sign in to a shared account before linking.");
                const state = existing || {
                    version: 1, ownerId, user: clone(session.user), serverInstanceId: session.serverInstanceId,
                    enabled: true, initialized: false, cursor: 0, baseline: {}, pending: [], conflicts: {}, lastSync: null, error: null
                };
                if (state.user.id !== session.user.id || state.serverInstanceId !== session.serverInstanceId) {
                    throw new Error("This local profile belongs to a different shared account. Use a separate local profile for that account.");
                }
                await verifyIdentity(await api.session(), state);
                state.enabled = true;
                await save(state);
                return run(state);
            }, { allowUnlinked: true });
        },
        sync() { return locked(state => run(state)); },
        resolveConflict(key, choice) {
            return locked(async state => {
                if (!state.enabled) throw new Error("Resume synchronization before resolving a conflict.");
                if (!["local", "remote"].includes(choice) || !state.conflicts[key]) throw new Error("Choose an existing conflict and a valid resolution.");
                await verifyIdentity(await api.session(), state);
                const response = await api.pull(binding(state));
                const remote = (await checkedSnapshot(response, state)).get(key);
                const localRecord = (await snapshot(state.ownerId)).map.get(key);
                const existing = state.conflicts[key];
                if (choice === "remote") {
                    const latest = (await snapshot(state.ownerId)).map.get(key);
                    if (!equal(latest?.value, localRecord?.value)) throw new Error("This garden changed. Review the conflict again.");
                    const change = remote || { entity: existing.entity, id: existing.id, deleted: true, value: null };
                    await local.apply([{ ...clone(change), expectedValue: clone(localRecord?.value ?? null) }], state.ownerId);
                    if (remote) state.baseline[key] = clone(remote);
                    else delete state.baseline[key];
                } else {
                    const record = localRecord || { entity: existing.entity, id: existing.id, deleted: true, value: null };
                    state.pending.push(operation(record, remote));
                }
                delete state.conflicts[key];
                await save(state);
                return run(state);
            });
        },
        disconnect() {
            return locked(async state => {
                state.enabled = false;
                state.error = null;
                await save(state);
                return status(state);
            });
        }
    });
}
