# FA-PH6.2.2-C3.1 — Transactional Garden Service

## Scope

This is an additive asynchronous garden service built on the accepted Phase 6.2.2-C2 transactional account service. Garden records remain embedded in the version-3 account envelope and are updated through the account repository's atomic IndexedDB document transaction.

This package does not switch the active application runtime, perform live migration, change SQLite, change the sync journal, or modify media storage.

## API

Create the service with:

- `accounts`: the accepted transactional account service (`getProfile`, `getGarden`, `updateGarden`)
- `harvestService`: the existing `createHarvestService(harvestData)` instance
- `plants`: the verified plant catalogue
- optional `today`: date provider, defaulting to `localToday`

Methods are asynchronous:

- `snapshot(ownerId)`
- `save(ownerId, plantId, plantingDate)`
- `markRead(ownerId, plantId, expectedHarvestDate)`
- `markAllRead(ownerId)`
- `remove(ownerId, plantId, expectedHarvestDate)`
- `getRecords(ownerId)`

## Preserved behavior

- Uses the original `harvest_data.js` records and `harvest-service.mjs` calculations.
- Rejects unknown plants and invalid dates.
- Does not accept the generic 60-day fallback as a verified crop record.
- Maintains one active reminder per plant per owner.
- Preserves read state if the harvest date is unchanged.
- Resets read state if the planting date changes the harvest date.
- Uses expected harvest dates to reject stale reminder actions.
- Verifies active owner identity before reads and writes.
- Keeps guest and registered account gardens separate.
- Rejects asynchronous transaction mutators.

## Important limitation

This package is C3.1 service foundation only. It is not yet wired into `garden-runtime.mjs`, `reminder-service.mjs`, UI components, or the synchronization engine. C3.2/C3.3 and browser acceptance are still required before runtime integration or live storage authority changes.

## Tests

13 focused Node tests cover initialization, known harvest mapping, invalid dates, unknown plants, duplicate prevention, read-state preservation/reset, mark-all-read, removal, stale actions, owner isolation, guest separation, statistics, and async-mutator rejection.
