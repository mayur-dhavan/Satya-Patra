import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeBoxCenterNorm,
  computeLoupePosition,
  computeLoupeSourceCrop,
  filterBoxesByCategory,
} from './loupeMath.ts';

test('computeBoxCenterNorm returns clamped midpoint and falls back to center', () => {
  assert.deepEqual(computeBoxCenterNorm([200, 100, 400, 500]), {
    normX: 300,
    normY: 300,
  });
  assert.deepEqual(computeBoxCenterNorm([-20, 900, 1100, 1200]), {
    normX: 950,
    normY: 500,
  });
  assert.deepEqual(computeBoxCenterNorm(null), { normX: 500, normY: 500 });
});

test('computeLoupeSourceCrop clamps source window safely within image bounds', () => {
  const centerCrop = computeLoupeSourceCrop(1000, 1600, 500, 500, 220, 2.2);
  assert.equal(centerCrop.sw, 100);
  assert.equal(centerCrop.sh, 100);
  assert.equal(centerCrop.sx, 450);
  assert.equal(centerCrop.sy, 750);

  const cornerCrop = computeLoupeSourceCrop(1000, 1600, 0, 1000, 220, 2.2);
  assert.equal(cornerCrop.sx, 0);
  assert.equal(cornerCrop.sy, 1500);
  assert.equal(cornerCrop.sx + cornerCrop.sw <= 1000, true);
  assert.equal(cornerCrop.sy + cornerCrop.sh <= 1600, true);
});

test('computeLoupePosition offsets above anchor when space permits and flips near top edge', () => {
  const middle = computeLoupePosition(360, 520, 500, 600, 132, 24);
  // anchorY = 312 -> 312 - 132 - 24 = 156
  assert.equal(middle.top, 156);
  assert.equal(middle.left, 114);

  const topEdge = computeLoupePosition(360, 520, 50, 50, 132, 24);
  // anchorY = 26 -> cannot place above -> 26 + 24 = 50
  assert.equal(topEdge.top, 50);
  assert.equal(topEdge.left, 8);
});

test('filterBoxesByCategory returns all or matching category boxes', () => {
  const sample = [
    { id: '1', kind: 'red_flag' },
    { id: '2', kind: 'key_fact' },
    { id: '3', kind: 'identifier' },
  ];
  assert.equal(filterBoxesByCategory(sample, 'all').length, 3);
  assert.deepEqual(filterBoxesByCategory(sample, 'red_flag'), [{ id: '1', kind: 'red_flag' }]);
  assert.deepEqual(filterBoxesByCategory(sample, 'identifier'), [{ id: '3', kind: 'identifier' }]);
});
