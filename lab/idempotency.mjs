import { createHash } from 'node:crypto';
export function createLedger() {
  const records = new Map();
  return function charge(key, cents) {
    if (typeof key !== 'string' || !key.trim() || !Number.isSafeInteger(cents) || cents <= 0) throw new TypeError('invalid request');
    const digest = createHash('sha256').update(JSON.stringify({cents})).digest('hex');
    if (records.has(key)) {
      const previous = records.get(key);
      if (previous.digest !== digest) throw new Error('idempotency conflict');
      return previous.receipt;
    }
    const receipt = Object.freeze({id: key, cents, status: 'simulated'});
    records.set(key, {digest, receipt});
    return receipt;
  };
}
