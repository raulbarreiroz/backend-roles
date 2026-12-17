import test from 'node:test';
import assert from 'node:assert/strict';
import { createLedger } from './idempotency.mjs';
test('retry returns the original receipt', () => {
  const charge = createLedger();
  assert.strictEqual(charge('a', 100), charge('a', 100));
});
test('key reuse for a different request fails', () => {
  const charge = createLedger();
  charge('a', 100);
  assert.throws(() => charge('a', 101), /conflict/);
});
test('invalid input does not reserve the key', () => {
  const charge = createLedger();
  assert.throws(() => charge('a', -1), TypeError);
  assert.equal(charge('a', 100).cents, 100);
});
