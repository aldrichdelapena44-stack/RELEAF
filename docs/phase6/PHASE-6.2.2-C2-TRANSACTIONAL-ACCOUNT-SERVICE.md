# RELEAF FA-PH6.2.2-C2 — Transactional Account Service Adapter

## Scope
This additive adapter composes the validated C1 repository with the existing account-service rules. It exposes asynchronous account/profile operations and transactional garden operations. It is not wired into the production runtime in this milestone.

## API
`createTransactionalAccountService({ repository })` returns async `getProfile`, `createAccount`, `login`, `continueAsGuest`, `renameAccount`, `signOut`, `getGarden`, `updateGarden`, and `resetActive` methods.

Password derivation and verification occur before opening repository update transactions. The login mutation rechecks the exact credential snapshot inside the transaction to prevent committing against a changed identity. Transaction callbacks remain synchronous.

## Data safeguards
- Existing stable account IDs are retained on login and rename.
- Password hashes and salts are generated/verified using the existing local-password module.
- Account creation and profile state updates use repository transactions.
- Garden updates are owner-scoped and transactionally committed.
- Guest ownership remains `guest`.
- This package does not change app initialization, the active persistent account service, LocalStorage, SQLite, sync journal, or media storage.

## Acceptance boundary
The included Node tests exercise the adapter with a serialized repository test double. The Windows test script then runs the full project regression. Real Edge IndexedDB acceptance, app/UI wiring, runtime cutover, migration from live LocalStorage, and rollback acceptance are still required before this adapter can become authoritative.
