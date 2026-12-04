# RELEAF Phase 6.1 — Backend and Multi-User Foundation

## Purpose and implemented scope

This increment adds server accounts, SQL storage, and synchronization for **the active local profile name and its garden reminders**. Offline accounts remain usable. Linking is explicit; matching names never establish ownership.

Node.js 24.14 or later supplies SQLite, HTTP, and cryptography without additional runtime packages or a database installer. SQLite runs beside the Node service. Browsers access the API, never the database file directly.

This **loopback development implementation** still requires later hosting and comprehensive security acceptance.

```mermaid
flowchart TD
    Browser["RELEAF browser"] --> Local["Local profile and garden"]
    Browser --> Sync["Sync journal and conflicts"]
    Local <--> Sync
    Sync <-->|"Same-origin API"| API["Node.js API"]
    API <--> SQL["Private SQLite database"]
```

## Storage and identity boundaries

| Location | Contents and authority |
|---|---|
| Existing LocalStorage account envelope | Local account identity, local password record, and reminders; preserves the accepted version 3 format. |
| IndexedDB `releaf-shared-sync` | Per-local-owner server binding, acknowledged baseline, pending operation IDs, and conflicts. |
| Existing IndexedDB `releaf-media` | Local photo/video blobs; this increment does not upload or synchronize media. |
| Private `releaf.sqlite` | Shared accounts, sessions, owner-scoped records, revisions, changes, and durable operation receipts. |
| Compiled `dist` | Public application assets only; never passwords, sessions, database files, or backups. |

A binding records stable local owner, server user, and database instance IDs. Local demo `admin` roles confer no server authority. Guest records, other owners, local password hashes, roles, and weather are excluded. Shared passwords are entered explicitly; credentials are never migrated automatically.

## SQL model

The executable schema is `backend/migrations/001-initial.sql`. Startup verifies its version and checksum, enables foreign keys and WAL, and uses full synchronous durability.

| Table | Responsibility |
|---|---|
| `schema_migrations` | Applied schema version and checksum. |
| `settings` | Stable database instance identity. |
| `users` | Unique normalized username, password KDF record, and per-user change cursor. |
| `sessions` | Hashed opaque session token, user reference, CSRF token, and expiry. |
| `records` | Current profile/reminder or deletion tombstone; key `(user_id, entity, entity_id)`. |
| `changes` | Committed record versions ordered by each user's sequence. |
| `operation_receipts` | Original result and request digest keyed by user and operation ID. |

All user-data queries include authenticated ownership. SQL values use bound parameters. No SQL execution endpoint is exposed. A change, its sequence, and its receipt commit in one transaction.

## HTTP contract

All endpoints begin with `/api/v1`. JSON responses use `Cache-Control: no-store, private`.

| Method and path | Behavior |
|---|---|
| `GET /health` | Service version and database instance ID. |
| `POST /auth/register` | Create `{username,password}` account and session. |
| `POST /auth/login` | Verify credentials and rotate the current browser session. |
| `GET /auth/session` | Return authenticated user and CSRF token, or `user:null`. |
| `POST /auth/logout` | Invalidate the session in SQL and expire its cookie. |
| `GET /sync` | Return the bounded owner-specific snapshot, including tombstones. |
| `POST /sync` | Validate and process up to 64 revisioned operations. |

POST requires exact `Origin` and JSON content type; sync writes/logout also require `X-CSRF-Token`. Sync requests pin `X-Releaf-User`, `X-Releaf-Instance`, and `X-Releaf-Min-Cursor`. The cursor is the highest acknowledged cursor/record revision. Wrong accounts, replaced databases, or older restored state are rejected before mutation.

Each operation contains a UUID `operationId`, `entity`, `id`, `baseRevision`, `deleted`, and `value`. Profile values contain only `name`. Reminders contain only `plantId`, `plantingDate`, `harvestDate`, `daysToHarvest`, and `readHarvestDate`. The server validates original plant IDs and recomputes the accepted harvest date/duration. Unsupported fields, including claimed owner IDs or roles, fail validation.

## Offline synchronization and conflicts

The browser retains its acknowledged baseline and persists operation IDs before sending. If a response is lost, it retries the same operation. A matching receipt returns the original result; reuse with altered content fails. An entire malformed batch is rejected before writes; a transaction error rolls back the batch.

Each record uses compare-and-swap revision checks. A stale edit returns an explicit conflict instead of overwriting the newer record. The interface offers “Keep this device” or “Use shared version”; resolution sends a fresh operation against a current revision. Deletions retain tombstones, preventing an old device from silently recreating removed reminders.

Initial linking pulls remote-only records, queues local-only records, and exposes unequal overlapping records as conflicts. Browser locks serialize sync work across tabs. The runtime rechecks the active local owner and preserves edits made while a request is in flight. Rescanning local data against the baseline recovers edits missed between a local write and journal persistence. A local profile reset does not imply remote account deletion.

## Authentication and operating limits

Passwords use salted asynchronous scrypt (`N=65536`, `r=8`, `p=2`), a configuration listed by [OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html). Two KDF jobs run concurrently; at most eight wait. Passwords require 15–128 Unicode characters. No server administrator role is offered.

Sessions use random 32-byte opaque tokens, SHA-256 token storage, HttpOnly/SameSite=Strict cookies, and a 12-hour absolute expiry. Tokens are not exposed for LocalStorage. Cookie/CSRF controls follow the principles in [OWASP session guidance](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html). The local HTTP launcher intentionally has no public-network bind; public deployment requires HTTPS and Secure cookies.

Limits include 64 KiB requests, 60 authentication attempts/IP and 20/username per 15 minutes, 10 active sessions/account, 1,000 accounts, and 50,000 durable receipts/account. Rate counters are in memory and reset on restart. Receipts are not silently pruned; reaching capacity stops new writes. Email verification, password recovery, media uploads, and account deletion remain later work.

## Startup, backup, and restore

Use port **8122**, preserving `http://127.0.0.1:8122`. Stop the old preview in its own console before starting `backend/start.mjs`; other processes are never killed. A changed hostname/port has separate browser storage. The default database directory, `RELEAF-Backend-Data`, is beside the project, outside source and `dist`.

Back up with `backend/backup.mjs`. It uses SQLite's online backup API, includes committed WAL data, checks database integrity, and refuses to overwrite an existing backup. Keep database and backups on a private local disk, not SMB or a cloud-synchronized folder. [SQLite documents the risks of direct network-filesystem access and its single-writer model](https://www.sqlite.org/whentouse.html).

For restore: stop gracefully; preserve the current database/WAL/SHM; verify the backup; restore it without old WAL/SHM companions. Before restarting, run `node backend/revoke-sessions.mjs --database <restored-file>` to prevent old logged-out sessions becoming valid again. Only sessions are deleted; account data, receipts, and instance ID remain. Devices sign in again. Lower cursors or lost acknowledged revisions stop synchronization. Review pending edits manually; never clear journals to suppress restore warnings.

## Why SQLite now, and what comes later

[Node's SQLite API](https://nodejs.org/api/sqlite.html) provides prepared statements and transactional SQL without another runtime dependency. A single local server with modest writes fits this zero-cost development stage. The API boundary keeps browser identity and synchronization independent of storage technology.

PostgreSQL could support a later hosted design, but migration would require a different storage adapter, schema/transaction review, data migration, and acceptance tests; it is not a drop-in file replacement. Phase 9 must separately establish HTTPS hosting, secure cookies, durable storage/backups, deployment-specific abuse controls, and real multi-device access. The current launcher demonstrates multiple authenticated clients against one loopback service.
