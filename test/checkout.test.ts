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

import { fitsPackingStation, largestPickQuantity, needsSupervisorReview } from '../src/fulfillment.ts';

test('a pick wave reports its largest line and zero when empty', () => {
  assert.strictEqual(largestPickQuantity([{ quantity: 2 }, { quantity: 6 }]), 6);
  assert.strictEqual(largestPickQuantity([]), 0);
});

test('a packing station accepts its exact unit limit', () => {
  assert.strictEqual(fitsPackingStation(0), false);
  assert.strictEqual(fitsPackingStation(23), true);
  assert.strictEqual(fitsPackingStation(25), false);
  assert.strictEqual(fitsPackingStation(24), true);
});

test('a synthetic high-risk access request escalates to a supervisor', () => {
  assert.strictEqual(needsSupervisorReview('routine'), false);
  assert.strictEqual(needsSupervisorReview('critical'), true);
  assert.strictEqual(needsSupervisorReview('high'), true);
});
