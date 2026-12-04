import test from 'node:test';
import assert from 'node:assert/strict';
import { createTransactionalAccountService } from '../js/services/transactional-account-service.mjs';
import { createTransactionalAccountRepository } from '../js/services/transactional-account-repository.mjs';

function makeService() {
  let document = null;
  let queue = Promise.resolve();
  const store = {
    async get() { return structuredClone(document); },
    async put(_key, value) { document = structuredClone(value); return true; },
    async update(_key, updater) {
      const run = queue.then(() => {
        const next = updater(structuredClone(document));
        document = structuredClone(next);
        return structuredClone(next);
      });
      queue = run.catch(() => {});
      return run;
    },
    close() {}
  };
  const repository = createTransactionalAccountRepository({ store });
  const service = createTransactionalAccountService({ repository });
  return { repository, service };
}
const emptyEnvelope = () => ({ version: 3, accountState: { version: 1, accounts: [], active: null }, identities: [], gardens: [] });

test('C2 initializes, creates account and preserves generated credential record', async () => {
  const { repository, service } = makeService();
  await repository.initialize(emptyEnvelope());
  const profile = await service.createAccount('Aldrich', 'user', 'Releaf-Test-Password-2026');
  assert.equal(profile.registered, true);
  assert.equal(profile.name, 'Aldrich');
  assert.match(profile.accountId, /^account-[a-f0-9]{32}$/);
  const envelope = await repository.read();
  assert.equal(envelope.identities[0].credential.algorithm, 'PBKDF2-SHA256');
});

test('C2 login verifies password and rejects an incorrect password without mutation', async () => {
  const { repository, service } = makeService();
  await repository.initialize(emptyEnvelope());
  await service.createAccount('Aldrich', 'user', 'Releaf-Test-Password-2026');
  const before = await repository.read();
  await assert.rejects(service.login('Aldrich', 'user', 'Wrong-Password-2026'), /Incorrect password/);
  assert.deepEqual(await repository.read(), before);
  const profile = await service.login('Aldrich', 'user', 'Releaf-Test-Password-2026');
  assert.equal(profile.name, 'Aldrich');
});

test('C2 guest access, sign-out and profile rename retain stable account identity', async () => {
  const { repository, service } = makeService();
  await repository.initialize(emptyEnvelope());
  const created = await service.createAccount('Aldrich', 'user', 'Releaf-Test-Password-2026');
  const renamed = await service.renameAccount('Aldrich Daet');
  assert.equal(renamed.accountId, created.accountId);
  assert.equal(renamed.name, 'Aldrich Daet');
  const guest = await service.continueAsGuest();
  assert.equal(guest.guest, true);
  assert.equal(guest.accountId, 'guest');
  const signedOut = await service.signOut();
  assert.equal(signedOut.registered, false);
  const envelope = await repository.read();
  assert.equal(envelope.accountState.accounts.length, 1);
  assert.equal(envelope.identities[0].id, created.accountId);
});

test('C2 garden updates are owner-scoped and transactional', async () => {
  const { repository, service } = makeService();
  await repository.initialize(emptyEnvelope());
  const profile = await service.createAccount('Aldrich', 'user', 'Releaf-Test-Password-2026');
  const records = [{ plantId: 'tomato', plantingDate: '2026-01-01', harvestDate: '2026-01-31', daysToHarvest: 30, readHarvestDate: null }];
  assert.deepEqual(await service.updateGarden(profile.accountId, () => records), records);
  assert.deepEqual((await service.getGarden()).records, records);
  await assert.rejects(service.updateGarden('guest', () => []), /active profile has changed/i);
});

test('C2 concurrent account mutations serialize and preserve both accounts', async () => {
  const { repository, service } = makeService();
  await repository.initialize(emptyEnvelope());
  await Promise.all([
    service.createAccount('Aldrich', 'user', 'Releaf-Test-Password-2026'),
    service.createAccount('Daryl', 'admin', 'Another-Test-Password-2026')
  ]);
  const envelope = await repository.read();
  assert.equal(envelope.accountState.accounts.length, 2);
  assert.equal(envelope.identities.length, 2);
});
