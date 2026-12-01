import assert from 'node:assert/strict';
import { test } from 'node:test';
import { business } from '../content/business.ts';
import { DAYS, openingLabel, openingStatus, parseOpeningHours, validateHours } from '../lib/hours.ts';

const zone = 'America/Chicago';
const sampleHours = parseOpeningHours('Mo-Fr 08:00–17:30; Sa 10:00–14:00');
const at = (iso: string, tz = zone) => openingLabel(sampleHours, tz, new Date(iso));

test('configured counter hours form a valid schedule when supplied, and blank schedule parses empty', () => {
  if (business.hours.length > 0) assert.doesNotThrow(() => validateHours(business.hours));
  assert.deepEqual(parseOpeningHours(''), []);
});

test('weekday 08:00 open inclusive and 17:30 close exclusive in America/Chicago', () => {
  // 2026-11-17 is a Tuesday in CST (UTC-6): 08:00 CST = 14:00Z, 17:30 CST = 23:30Z
  assert.equal(at('2026-11-17T13:59:00Z'), 'Counter closed · opens today 8:00 am');
  assert.equal(at('2026-11-17T14:00:00Z'), 'Counter open now · closes 5:30 pm');
  assert.equal(at('2026-11-17T23:29:00Z'), 'Counter open now · closes 5:30 pm');
  assert.equal(at('2026-11-17T23:30:00Z'), 'Counter closed · opens Wednesday 8:00 am');
});

test('Saturday 10:00–14:00 close and Sunday closed wrap cleanly to Monday', () => {
  // 2026-11-21 is Saturday in CST (UTC-6): 10:00 CST = 16:00Z, 14:00 CST = 20:00Z
  assert.equal(at('2026-11-21T15:59:00Z'), 'Counter closed · opens today 10:00 am');
  assert.equal(at('2026-11-21T16:00:00Z'), 'Counter open now · closes 2:00 pm');
  assert.equal(at('2026-11-21T19:59:00Z'), 'Counter open now · closes 2:00 pm');
  assert.equal(at('2026-11-21T20:00:00Z'), 'Counter closed · opens Monday 8:00 am');

  // 2026-11-22 is Sunday (closed)
  assert.equal(at('2026-11-22T18:00:00Z'), 'Counter closed · opens Monday 8:00 am');
});

test('March and November DST changes in America/Chicago preserve local counter hours', () => {
  // 2026-03-08 is DST spring-forward Sunday in America/Chicago; Monday 2026-03-09 is CDT (UTC-5): 08:00 CDT = 13:00Z
  assert.equal(at('2026-03-09T12:59:00Z'), 'Counter closed · opens today 8:00 am');
  assert.equal(at('2026-03-09T13:00:00Z'), 'Counter open now · closes 5:30 pm');

  // 2026-11-01 is DST fall-back Sunday in America/Chicago; Monday 2026-11-02 is CST (UTC-6): 08:00 CST = 14:00Z
  assert.equal(at('2026-11-02T13:59:00Z'), 'Counter closed · opens today 8:00 am');
  assert.equal(at('2026-11-02T14:00:00Z'), 'Counter open now · closes 5:30 pm');
});

test('missing/invalid zones stay neutral and structured status works', () => {
  assert.equal(at('2026-11-17T15:00:00Z', ''), 'See counter hours');
  assert.equal(at('2026-11-17T15:00:00Z', 'Mars/Base'), 'See counter hours');
  assert.equal(openingLabel(DAYS.map(day => ({ day })), 'UTC'), 'Counter closed · see counter hours');
  assert.deepEqual(openingStatus(sampleHours, zone, new Date('2026-11-17T14:00:00Z')), {
    state: 'open',
    closes: '5:30 pm',
    closes24: '17:30',
  });
});

test('invalid/incomplete/overnight intervals name the weekday to fix', () => {
  assert.doesNotThrow(() => validateHours(sampleHours));
  for (const opens of ['24:00', '8:00', '18:00']) {
    assert.throws(
      () => validateHours(sampleHours.map(x => x.day === 'Tuesday' ? { ...x, opens } : x)),
      /Tuesday/,
    );
  }
  assert.throws(() => validateHours(sampleHours.slice(1)), /Monday/);
  assert.throws(
    () => validateHours(sampleHours.map(x => x.day === 'Tuesday' ? { ...x, closes: undefined } : x)),
    /Tuesday/,
  );
});
