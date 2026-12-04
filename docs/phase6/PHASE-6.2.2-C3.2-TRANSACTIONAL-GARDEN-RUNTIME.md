# FA-PH6.2.2-C3.2 — Transactional Garden Runtime Composition

## Scope

This is an additive runtime-composition layer over the accepted C1 transactional repository, C2 transactional account service, and C3.1 transactional garden service.

It exposes one async facade for the active owner's garden: `snapshot`, `save`, `markRead`, `markAllRead`, `remove`, and `getRecords`. Owner identity is resolved from the transactional account service for each operation; the garden service rechecks ownership inside the repository update transaction.

## Safety behavior

- Requires an already initialized and validated version-3 transactional account envelope.
- Fails closed if the envelope is absent. It does not auto-migrate LocalStorage.
- Does not delete or rewrite LocalStorage, normalized migration documents, SQLite, sync journal, or media.
- Uses the existing account-envelope document and transactional store; no second database is introduced.
- Keeps plant and harvest validation in C3.1.
- `close()` closes only resources opened/owned by this factory.

## Deliberate limitation

This package does not replace `garden-runtime.mjs`, `persistent-accounts.mjs`, or synchronous UI callers. The existing application runtime remains authoritative. Switching UI callers requires a separately reviewed async UI/shared-sync integration and a migration/rollback acceptance gate.

## Tests

`tests/phase622c32-transactional-garden-runtime.test.mjs` covers composition, CRUD facade, stale reminder rejection, account switching, guest isolation, uninitialized storage fail-closed behavior, recovery-source non-interference, and close behavior.
