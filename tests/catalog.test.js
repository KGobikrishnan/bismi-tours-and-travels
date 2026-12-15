import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { packages } from '../src/data/packages.js';
import { vehicles } from '../src/data/vehicles.js';
import { gallery } from '../src/data/gallery.js';

test('catalog contains six unique packages and seven unique vehicles', () => {
  assert.equal(packages.length, 6);
  assert.equal(vehicles.length, 7);
  for (const items of [packages, vehicles]) {
    assert.equal(new Set(items.map((item) => item.slug)).size, items.length);
  }
});
test('all catalog photographs exist locally', () => {
  for (const item of [...packages, ...vehicles, ...gallery]) {
    assert.ok(existsSync('public' + item.image), item.image);
  }
});
