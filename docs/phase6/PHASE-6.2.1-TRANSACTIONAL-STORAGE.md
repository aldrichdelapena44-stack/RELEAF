# RELEAF Phase 6.2.1 — Transactional IndexedDB Foundation

## Scope
This milestone adds an isolated, versioned IndexedDB document-store foundation and a conservative one-time migration utility for an explicit allowlist of `releaf:v1:*` LocalStorage keys. It does **not** switch existing account, garden, reminder, weather, or media services to IndexedDB. Existing synchronous consumers remain authoritative until their callers are migrated to async APIs and browser acceptance passes.

## Database
- Database: `releaf-transactional-data`
- Version: `1`
- Object stores: `documents` (`keyPath: key`) and `metadata` (`keyPath: key`)
- Updates use one `readwrite` transaction and a synchronous updater callback.
- Network, crypto, and other awaited work must never occur inside an IndexedDB transaction callback.

## Migration safety
`migrateLegacyLocalStorage()` snapshots only the explicit allowlist, parses and validates account records, then writes copied documents and a completion marker in one readwrite transaction. It never deletes, clears, or rewrites the LocalStorage source. Existing IndexedDB documents are not overwritten. Malformed JSON, malformed account state, duplicate identities, unavailable storage, blocked upgrades, and transaction aborts are surfaced as errors.

## Current allowlist
- `releaf:v1:account-state`
- `releaf:v1:weather-location`
- `releaf:v1:weather-cache`

The account-state validator accepts the existing v1 account-state shape and the v3 envelope shape (validating its embedded `accountState`). Garden records are currently embedded in the v3 envelope and therefore travel with that document. Media blobs and the sync journal are not migrated by this utility.

## Important integration gate
This is an additive foundation only. Do not change `garden-runtime.mjs`, `persistent-accounts.mjs`, or `shared-account-runtime.mjs` to use this database until the async service/caller migration, cross-tab tests, password-preservation tests, media-ownership tests, and Windows browser acceptance are complete. No LocalStorage key should be removed as part of this stage.

## Browser acceptance still required
Run in the same-origin application context and verify: database creation, migration from a populated legacy profile, repeat migration idempotency, malformed-data rejection, preservation of LocalStorage keys, atomic update under two concurrent tabs, transaction abort recovery, offline operation, and preservation of existing IndexedDB media and sync-journal databases.
