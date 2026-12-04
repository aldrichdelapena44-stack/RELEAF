# FA-PH6.2.2-C1 — Asynchronous Transactional Account Repository

## Scope
This is an additive repository abstraction over the already-installed transactional document store. It is NOT wired into `garden-runtime.mjs`, `persistent-accounts.mjs`, UI callers, reminder services, or shared synchronization. The current LocalStorage runtime remains authoritative.

## API
- `createTransactionalAccountRepository({ store })`
- `read()` — asynchronously reads and validates the v3 account envelope.
- `initialize(envelope)` — atomically seeds the existing `account-state:v3` document; refuses a different existing envelope.
- `update(mutator)` — performs a synchronous read-modify-write through the IndexedDB transaction store and validates the complete resulting envelope.
- `close()` — delegates to the store close method.

Mutators must be synchronous. Password derivation, network requests, and other asynchronous work must happen before opening the IndexedDB transaction.

## Safety
- No LocalStorage deletion or writes.
- No SQLite access.
- No media or sync-journal access.
- No active runtime switch.
- Stable account IDs and credential records are validated and preserved as part of the full envelope.
- Incomplete or invalid envelopes are rejected.

## Next integration work
The next stage must adapt `persistent-accounts.mjs`, `garden-runtime.mjs`, reminder UI callers, app startup, media ownership reads, and shared-account apply/sync to await repository operations. Do not treat this C1 package as a live migration or production storage switch.
