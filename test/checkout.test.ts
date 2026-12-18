import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculateTotalCents } from '../src/checkout.ts';

test('multiplies unit price by quantity', () => {
  assert.equal(calculateTotalCents([{ unitPriceCents: 125, quantity: 2 }]), 250);
});

test('adds the totals for multiple items', () => {
  assert.equal(calculateTotalCents([
    { unitPriceCents: 125, quantity: 2 },
    { unitPriceCents: 399, quantity: 1 },
  ]), 649);
});

test('an empty cart totals zero cents', () => {
  assert.equal(calculateTotalCents([]), 0);
});
