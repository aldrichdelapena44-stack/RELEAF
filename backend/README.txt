RELEAF PHASE 6.1 - SHARED ACCOUNT BACKEND

Runtime: Node.js 24.14 or later. No additional npm runtime dependencies.
Launch from the project root:
  node backend/start.mjs --project . --port 8122

The launcher serves the built dist website and /api/v1 from one origin.
Its private database defaults to ../RELEAF-Backend-Data/releaf.sqlite.
It binds only to 127.0.0.1. Public HTTPS hosting is a later deployment step.
Keep the existing 127.0.0.1:8122 origin so browser-local data remains available.
If that port is busy, stop the old preview in its own console, then launch again.
The launcher never terminates another process or clears a browser profile.

HTTP API
  GET  /api/v1/health
  POST /api/v1/auth/register {username,password}
  POST /api/v1/auth/login    {username,password}
  GET  /api/v1/auth/session
  POST /api/v1/auth/logout   {}
  GET  /api/v1/sync
  POST /api/v1/sync          {operations:[...]}

All POST requests require the exact application Origin and application/json.
POST synchronization and logout require the X-CSRF-Token returned in session data.
GET and POST /sync also require X-Releaf-User and X-Releaf-Instance matching
the authenticated user and database instance, plus X-Releaf-Min-Cursor containing
the highest acknowledged cursor/revision. An older restored database is rejected
before mutation, even when one pending record's own base revision still matches.
Cookie authentication is HttpOnly, SameSite=Strict, scoped to /api/v1, with
12-hour absolute server-side expiration. Secure cookies/HTTPS deployment are
not enabled by this loopback-only development launcher. No tokens are returned
for localStorage use. Credentials and session tokens are never logged.

Account policy
  Usernames: 3-32 letters/numbers/underscores/hyphens; lowercase canonical form.
  Passwords: 15-128 Unicode characters, maximum 512 UTF-8 bytes.
  Password KDF: scrypt N=65536, r=8, p=2; random 16-byte salt, 64-byte result.
  At most 2 KDF jobs execute concurrently; at most 8 wait.
  Auth rate limits: 60/IP and 20/username per 15 minutes.
  General API: 1200/IP per minute. In-memory rate state resets on restart.
  Up to 1000 accounts and 10 active sessions/account in this foundation.
  There is no administrative role, email verification, password reset, or
  account deletion endpoint in this version. Local demo roles grant no access.

Synchronization
  Only profile names and original-plant garden reminders are accepted.
  Profile is {name}; reminder fields and duration must match original datasets.
  Each record belongs to the authenticated user. Browser owner IDs are not
  trusted. SQL statements bind parameters, and all relevant keys include user_id.
  64 operations/batch, 64 KiB request limit, at most 50,000 durable receipts per
  account. Records, monotonic per-user sequence, and receipts commit together.
  Replays return the original outcome; reusing an ID with altered content fails.
  Revision conflicts preserve the server value. Deleted reminders retain
  tombstones so an old device cannot silently recreate them using stale revisions.
  There is no automatic merging of profile names or reminder dates.

Data files and backup
  The database is a private server file, not an asset for dist/public hosting.
  Keep it on the same computer/local filesystem as the Node service; do not
  share the SQLite file directly between PCs using SMB or a cloud-sync folder.
  Access the service through HTTP instead, once an HTTPS deployment is configured.
  SQL schema is in migrations/001-initial.sql. Schema version and checksum are
  verified on startup. Source datasets remain unchanged.

  Make a consistent backup while the server is running or stopped:
    node backend/backup.mjs --database <releaf.sqlite> --output <new-backup.sqlite>
  The output directory must already exist and must be outside the project.
  Existing backups are never overwritten. The backup uses SQLite's backup API
  and runs integrity_check; do not merely copy the live .sqlite file without WAL.
  Restore requires stopping this owned backend first, preserving the current
  database plus its WAL/SHM files, then restoring the verified backup. Restore is
  intentionally a separate reviewed operation; the launcher never auto-restores.
  Before restarting after restore, revoke the sessions restored from that backup:
    node backend/revoke-sessions.mjs --database <restored-releaf.sqlite>
  This prevents a previously logged-out session from becoming valid again. It
  requires an existing verified-schema database, deletes only sessions in one
  transaction, and preserves accounts, gardens, operation receipts and instance ID.
  Every device must sign in again. Devices with newer acknowledged revisions
  stop on the minimum-cursor guard; review their pending edits before resuming.

Tests
  node --test backend/tests/*.test.mjs
  Tests use temporary databases and isolated ephemeral loopback ports.
  Production crypto work factors are used in tests.

This foundation does not upload media, local password records, local demo
roles, weather data, guest data, or another local account's garden. A public
production service still requires HTTPS, deployment controls, durable backups,
abuse protection appropriate to its traffic, and later security acceptance.
