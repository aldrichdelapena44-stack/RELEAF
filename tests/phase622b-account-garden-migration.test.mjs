import test from 'node:test';
import assert from 'node:assert/strict';
import { prepareNormalizedAccountGardenDocuments, ACCOUNT_DOCUMENT_PREFIX, GARDEN_DOCUMENT_PREFIX } from '../js/core/account-garden-migration.mjs';

const envelope = () => ({
  version: 3,
  accountState: { version: 1, accounts: [{ name: 'Aldrich', role: 'user' }, { name: 'Garden Admin', role: 'admin' }], active: { kind: 'account', name: 'Aldrich', role: 'user' } },
  identities: [
    { key: JSON.stringify(['user','aldrich']), id: 'account-0123456789abcdef0123456789abcdef', credential: { version: 1, algorithm: 'PBKDF2-SHA256', iterations: 600000, salt: 'a'.repeat(32), hash: 'b'.repeat(64) } },
    { key: JSON.stringify(['admin','garden admin']), id: 'account-1123456789abcdef0123456789abcdef' }
  ],
  gardens: [{ ownerId: 'account-0123456789abcdef0123456789abcdef', records: [{ plantId:'tomato', plantingDate:'2026-01-01', daysToHarvest:60, harvestDate:'2026-03-02', readHarvestDate:null }] }]
});

test('normalizes each account using stable identity and preserves password hash record', () => {
  const result = prepareNormalizedAccountGardenDocuments(envelope());
  const account = result.documents.find(x => x.key === `${ACCOUNT_DOCUMENT_PREFIX}account-0123456789abcdef0123456789abcdef`);
  assert.equal(account.value.name, 'Aldrich');
  assert.equal(account.value.credential.hash, 'b'.repeat(64));
});

test('creates a garden document for each account and guest owner', () => {
  const result = prepareNormalizedAccountGardenDocuments(envelope());
  const gardens = result.documents.filter(x => x.key.startsWith(GARDEN_DOCUMENT_PREFIX));
  assert.equal(gardens.length, 3);
  assert.equal(gardens.find(x => x.value.ownerId === 'guest').value.records.length, 0);
});

test('preserves reminder records and read state without recalculation', () => {
  const source = envelope();
  source.gardens[0].records[0].readHarvestDate = '2026-03-02';
  const result = prepareNormalizedAccountGardenDocuments(source);
  const garden = result.documents.find(x => x.key === `${GARDEN_DOCUMENT_PREFIX}${source.gardens[0].ownerId}`);
  assert.deepEqual(garden.value.records, source.gardens[0].records);
});

test('retains full source envelope as a recovery document', () => {
  const source = envelope();
  const result = prepareNormalizedAccountGardenDocuments(source);
  const backup = result.documents.find(x => x.key === 'account-state:v3');
  assert.deepEqual(backup.value, source);
});

test('rejects malformed envelope before producing migration documents', () => {
  const source = envelope(); source.identities = [];
  assert.throws(() => prepareNormalizedAccountGardenDocuments(source), /identity mapping is incomplete/);
});

test('does not include credential fields in garden documents', () => {
  const result = prepareNormalizedAccountGardenDocuments(envelope());
  const gardens = result.documents.filter(x => x.key.startsWith(GARDEN_DOCUMENT_PREFIX));
  assert.ok(gardens.every(x => !('credential' in x.value)));
});
