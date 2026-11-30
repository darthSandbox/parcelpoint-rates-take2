const test = require('node:test');
const assert = require('node:assert');
const { quote } = require('../src');

test('metro 1 kg parcel is base rate plus fuel', () => {
  const q = quote({ postalCode: 'B3H 1A1', weightKg: 1 });
  assert.strictEqual(q.zone, 'A');
  assert.strictEqual(q.subtotalCents, 899);
  assert.strictEqual(q.fuelCents, 76);
  assert.strictEqual(q.totalCents, 975);
});

test('weight above free allowance is charged per started kg', () => {
  const q = quote({ postalCode: 'B4N 2K3', weightKg: 4.2 });
  assert.strictEqual(q.zone, 'C');
  assert.strictEqual(q.subtotalCents, 1599 + 3 * 175);
});

test('postal code is case and space insensitive', () => {
  assert.strictEqual(quote({ postalCode: 'b3j2z4', weightKg: 1 }).zone, 'A');
});

test('rejects unknown postal codes', () => {
  assert.throws(() => quote({ postalCode: 'M5V 3L9', weightKg: 1 }), /No delivery zone/);
});

test('rejects parcels over 30 kg', () => {
  assert.throws(() => quote({ postalCode: 'B3H 1A1', weightKg: 31 }), /freight/);
});

test('express costs 1.6x and fuel applies to the express subtotal', () => {
  const q = quote({ postalCode: 'B3H 1A1', weightKg: 1, service: 'express' });
  assert.strictEqual(q.subtotalCents, 1438);
  assert.strictEqual(q.fuelCents, 122);
  assert.strictEqual(q.totalCents, 1560);
});

test('rejects unknown service levels', () => {
  assert.throws(() => quote({ postalCode: 'B3H 1A1', weightKg: 1, service: 'overnight' }), /Unknown service/);
});
