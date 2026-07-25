import { test } from 'node:test';
import assert from 'node:assert/strict';
import { shouldReveal } from './shouldReveal.ts';

test('shouldReveal is false when nothing intersects', () => {
  assert.equal(shouldReveal([{ isIntersecting: false }]), false);
});

test('shouldReveal is true when at least one entry intersects', () => {
  assert.equal(
    shouldReveal([{ isIntersecting: false }, { isIntersecting: true }]),
    true,
  );
});

test('shouldReveal is false for an empty entry list', () => {
  assert.equal(shouldReveal([]), false);
});
