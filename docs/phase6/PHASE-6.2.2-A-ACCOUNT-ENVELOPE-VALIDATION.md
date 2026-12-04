# FA-PH6.2.2-A — Account Envelope Validation and Safe Staging

This additive stage validates the complete v3 `account-state` envelope and provides an opt-in atomic staging operation into the Phase 6.2 transactional IndexedDB database.

## Scope
- Validates v3 account state, active profile, stable IDs, PBKDF2 credential records, garden ownership, reminders, and harvest-date consistency.
- Requires the supplied envelope to exactly match the current `releaf:v1:account-state` LocalStorage value.
- Writes the envelope and completion marker in one IndexedDB read/write transaction.
- Never removes or rewrites the LocalStorage source.
- Does not switch runtime storage authority or modify SQLite, sync journal, or media stores.

## Acceptance
Run `node --test tests/phase622-account-envelope.test.mjs` and the full `npm test` suite. Browser staging and actual account-service integration remain later gates.
