import { harvestData } from '../data/harvest_data.js';
import { plants } from '../data/plants.js';
import { addCalendarDays } from '../js/services/harvest-service.mjs';
import { validateProfileName } from '../js/utils/validation.mjs';
import { invalid } from './errors.mjs';

const harvests = new Map(harvestData.records.map(record => [record.id, record.daysToHarvest]));
const plantIds = new Set(plants.map(plant => plant.id));
const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);

export function exactObject(value, fields, label = 'Request') {
  if (!value || typeof value !== 'object' || Array.isArray(value) ||
      Object.keys(value).some(key => !fields.includes(key)) ||
      fields.some(key => !own(value, key))) {
    throw invalid(`${label} has missing or unsupported fields.`);
  }
}

export function normalizeUsername(value) {
  if (typeof value !== 'string') throw invalid('Enter a valid username.');
  const username = value.trim().toLowerCase();
  if (!/^[a-z0-9][a-z0-9_-]{2,31}$/.test(username)) {
    throw invalid('Use a 3–32 character username containing letters, numbers, underscores or hyphens.');
  }
  return username;
}

export function validatePassword(value) {
  if (typeof value !== 'string' || Array.from(value).length < 15 ||
      Array.from(value).length > 128 || Buffer.byteLength(value, 'utf8') > 512) {
    throw invalid('Use a password with 15–128 characters.');
  }
  return value;
}

export function validateCredentials(body) {
  exactObject(body, ['username', 'password']);
  return { username: normalizeUsername(body.username), password: validatePassword(body.password) };
}

export function validateOperations(body) {
  exactObject(body, ['operations']);
  if (!Array.isArray(body.operations) || body.operations.length < 1 || body.operations.length > 64) {
    throw invalid('Send between 1 and 64 synchronization operations.');
  }
  const operationIds = new Set();
  return body.operations.map(raw => {
    exactObject(raw, ['operationId', 'entity', 'id', 'baseRevision', 'deleted', 'value'], 'Operation');
    if (typeof raw.operationId !== 'string' ||
        !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(raw.operationId) ||
        operationIds.has(raw.operationId.toLowerCase())) {
      throw invalid('Every operation needs a distinct UUID operationId.');
    }
    operationIds.add(raw.operationId.toLowerCase());
    if (!Number.isSafeInteger(raw.baseRevision) || raw.baseRevision < 0 || typeof raw.deleted !== 'boolean') {
      throw invalid('Operation revision or deletion marker is invalid.');
    }
    let value;
    if (raw.entity === 'profile') {
      if (raw.id !== 'profile' || raw.deleted) throw invalid('The profile record cannot be deleted.');
      exactObject(raw.value, ['name'], 'Profile');
      const checked = validateProfileName(raw.value.name);
      if (!checked.valid || checked.value.length > 100) throw invalid('Enter a valid profile name with at most 100 characters.');
      value = { name: checked.value };
    } else if (raw.entity === 'reminder' && typeof raw.id === 'string' &&
               plantIds.has(raw.id) && harvests.has(raw.id)) {
      if (raw.deleted) {
        if (raw.value !== null) throw invalid('A deleted reminder must have a null value.');
        value = null;
      } else {
        exactObject(raw.value, ['plantId', 'plantingDate', 'harvestDate', 'daysToHarvest', 'readHarvestDate'], 'Reminder');
        const duration = harvests.get(raw.id);
        let harvestDate;
        try { harvestDate = addCalendarDays(raw.value.plantingDate, duration); }
        catch { throw invalid('The planting date is invalid.'); }
        if (raw.value.plantId !== raw.id || raw.value.daysToHarvest !== duration ||
            raw.value.harvestDate !== harvestDate ||
            (raw.value.readHarvestDate !== null && raw.value.readHarvestDate !== harvestDate)) {
          throw invalid('Reminder values must match the original plant harvest calculation.');
        }
        value = {
          plantId: raw.id, plantingDate: raw.value.plantingDate,
          harvestDate, daysToHarvest: duration, readHarvestDate: raw.value.readHarvestDate
        };
      }
    } else {
      throw invalid('The record type or original plant ID is invalid.');
    }
    return {
      operationId: raw.operationId.toLowerCase(), entity: raw.entity, id: raw.id,
      baseRevision: raw.baseRevision, deleted: raw.deleted, value
    };
  });
}
