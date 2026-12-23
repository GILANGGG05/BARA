import assert from 'node:assert/strict';
import test from 'node:test';
import { getBarStatus } from './barHours.js';

const atHour = (hour, minute = 0) => new Date(2026, 11, 23, hour, minute, 0);

test('getBarStatus handles overnight opening hours (17:00 - 01:00)', () => {
  assert.equal(getBarStatus(atHour(16, 59)).isOpen, false);
  assert.equal(getBarStatus(atHour(17, 0)).isOpen, true);
  assert.equal(getBarStatus(atHour(23, 30)).isOpen, true);
  assert.equal(getBarStatus(atHour(0, 45)).isOpen, true);
  assert.equal(getBarStatus(atHour(1, 0)).isOpen, false);
  assert.equal(getBarStatus(atHour(10, 0)).isOpen, false);
});
