import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeLoopScrollLeft, stepAutoScroll } from './carouselLoop';

test('normalizeLoopScrollLeft wraps forward past halfWidth cleanly', () => {
  assert.equal(normalizeLoopScrollLeft(1050, 1000), 50);
  assert.equal(normalizeLoopScrollLeft(2000, 1000), 0);
});

test('normalizeLoopScrollLeft wraps backward past zero cleanly', () => {
  assert.equal(normalizeLoopScrollLeft(-40, 1000), 960);
  assert.equal(normalizeLoopScrollLeft(-1020, 1000), 980);
});

test('normalizeLoopScrollLeft handles zero or invalid halfWidth safely', () => {
  assert.equal(normalizeLoopScrollLeft(100, 0), 0);
  assert.equal(normalizeLoopScrollLeft(Number.NaN, 500), 0);
});

test('stepAutoScroll advances and wraps smoothly', () => {
  assert.equal(stepAutoScroll(995, 10, 1000), 5);
  assert.equal(stepAutoScroll(10, -25, 1000), 985);
});
