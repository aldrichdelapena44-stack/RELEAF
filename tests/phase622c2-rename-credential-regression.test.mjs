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
  return { repository, service: createTransactionalAccountService({ repository }) };
}
const empty = () => ({ version: 3, accountState: { version: 1, accounts: [], active: null }, identities: [], gardens: [] });

test('C2 rename preserves stable account ID and exact PBKDF2 credential', async () => {
  const { repository, service } = makeService();
  await repository.initialize(empty());
  const created = await service.createAccount('Browser User', 'user', 'C2-Browser-Password-2026');
  const before = await repository.read();
  const original = before.identities.find(item => item.id === created.accountId);
  assert.ok(original?.credential);

  const renamed = await service.renameAccount('Renamed User');
  const after = await repository.read();
  const migrated = after.identities.find(item => item.key === JSON.stringify(['user', 'renamed user']));

  assert.equal(renamed.accountId, created.accountId);
  assert.equal(migrated.id, original.id);
  assert.deepEqual(migrated.credential, original.credential);

  const loggedIn = await service.login('Renamed User', 'user', 'C2-Browser-Password-2026');
  assert.equal(loggedIn.accountId, created.accountId);
});
