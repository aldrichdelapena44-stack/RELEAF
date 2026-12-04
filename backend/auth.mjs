import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { ApiError } from './errors.mjs';

const derive = promisify(scrypt);
export const PASSWORD_PARAMETERS = Object.freeze({ N: 65536, r: 8, p: 2, maxmem: 96 * 1024 * 1024 });
const dummy = Object.freeze({ salt: randomBytes(16).toString('hex'), hash: randomBytes(64).toString('hex') });
let active = 0;
const waiting = [];

async function withCryptoSlot(job) {
  if (active >= 2) {
    if (waiting.length >= 8) throw new ApiError(503, 'AUTH_BUSY', 'Account service is busy. Please try again shortly.');
    await new Promise(resolve => waiting.push(resolve));
  } else {
    active++;
  }
  try { return await job(); }
  finally {
    const next = waiting.shift();
    if (next) next();
    else active--;
  }
}

export async function hashPassword(password) {
  return withCryptoSlot(async () => {
    const salt = randomBytes(16).toString('hex');
    const result = await derive(password, Buffer.from(salt, 'hex'), 64, PASSWORD_PARAMETERS);
    return JSON.stringify({ version: 1, algorithm: 'scrypt', N: 65536, r: 8, p: 2, salt, hash: result.toString('hex') });
  });
}

export async function verifyPassword(password, serialized) {
  let record = dummy;
  let validRecord = false;
  if (serialized) {
    try {
      const candidate = JSON.parse(serialized);
      validRecord = candidate.version === 1 && candidate.algorithm === 'scrypt' &&
        candidate.N === 65536 && candidate.r === 8 && candidate.p === 2 &&
        /^[a-f0-9]{32}$/.test(candidate.salt) && /^[a-f0-9]{128}$/.test(candidate.hash);
      if (validRecord) record = candidate;
    } catch { /* Run the same KDF for an unknown or invalid record. */ }
  }
  return withCryptoSlot(async () => {
    const result = await derive(password, Buffer.from(record.salt, 'hex'), 64, PASSWORD_PARAMETERS);
    const matched = timingSafeEqual(result, Buffer.from(record.hash, 'hex'));
    return validRecord && matched;
  });
}

export const randomToken = () => randomBytes(32).toString('base64url');
export const tokenHash = token => createHash('sha256').update(token).digest('hex');
export function constantEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const first = Buffer.from(a), second = Buffer.from(b);
  return first.length === second.length && timingSafeEqual(first, second);
}

export class RateLimiter {
  constructor({ now = Date.now, limit = 60, windowMs = 15 * 60 * 1000, maxKeys = 4096 } = {}) {
    this.now = now; this.limit = limit; this.windowMs = windowMs; this.maxKeys = maxKeys;
    this.entries = new Map();
  }
  take(key) {
    const now = this.now();
    for (const [candidate, entry] of this.entries) if (entry.until <= now) this.entries.delete(candidate);
    let entry = this.entries.get(key);
    if (!entry) {
      if (this.entries.size >= this.maxKeys) throw new ApiError(429, 'RATE_LIMITED', 'Too many attempts. Please try again later.');
      entry = { count: 0, until: now + this.windowMs };
      this.entries.set(key, entry);
    }
    entry.count++;
    if (entry.count > this.limit) throw new ApiError(429, 'RATE_LIMITED', 'Too many attempts. Please try again later.');
  }
}
