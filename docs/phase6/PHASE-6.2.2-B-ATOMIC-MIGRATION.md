# FA-PH6.2.2-B — Atomic Account and Garden Data Migration

## Scope
This stage adds a separately callable migration function that converts the validated v3 account envelope into normalized IndexedDB documents. It does not switch runtime account/reminder services to IndexedDB and does not delete LocalStorage.

## Documents staged
- `account:v1:<stable-account-id>` — account name, role, and unchanged PBKDF2 credential record (if present).
- `garden:v1:<owner-id>` — reminder records for each account and the guest owner.
- `account-state:v3` — complete validated envelope retained as a recovery snapshot.
- Metadata marker `account-garden-v3-to-idb-normalized-v1` — written in the same read/write transaction.

## Safety rules
1. Requires the exact current `releaf:v1:account-state` LocalStorage envelope.
2. Validates using the accepted FA-PH6.2.2-A validator before opening a write transaction.
3. Existing normalized documents must be identical; mismatches abort the transaction.
4. All normalized documents and the completion marker are committed atomically.
5. LocalStorage is read-only and is never removed or modified.
6. Runtime services remain unchanged; this is a staging migration, not an authority switch.
7. SQLite, shared-account bindings, sync journal, and media database are not modified.

## Install
Run `INSTALL-PHASE6.2.2-B.ps1 -ProjectPath <Releaf project path>` in Windows PowerShell 5.1.

## Test
Run `TEST-PHASE6.2.2-B.ps1 -ProjectPath <Releaf project path>`.

## Not yet accepted
A real browser run using synthetic LocalStorage data must verify commit, idempotency, conflicting pre-existing document rejection, transaction abort, source preservation, and restart persistence. Live account migration and switching storage authority are deliberately deferred to a later milestone.
