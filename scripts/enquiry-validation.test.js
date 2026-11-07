import test from 'node:test';
import assert from 'node:assert/strict';
import { MAX_COUNT, dateInTimezone, validatePhone, validateCount, validatePreferredSchedule } from '../src/lib/enquiry-validation.js';

const now = new Date('2026-10-24T10:00:00Z');

test('optional phone/count values remain optional; common international formats work', () => {
  for (const value of ['', '   ']) {
    assert.equal(validatePhone(value), undefined);
    assert.equal(validateCount(value), undefined);
  }
  for (const value of ['+91 98765 43210', '+1 (212) 555-0100', '0044 20 7946 0958']) assert.equal(validatePhone(value), undefined);
  for (const value of ['not a phone', '123', '+1234567890123456', '1234<script>5678901']) assert.ok(validatePhone(value));
});

test('counts allow zero and safe integers but reject fractions, negative and unsafe values', () => {
  for (const value of ['0', '100', String(MAX_COUNT)]) assert.equal(validateCount(value), undefined);
  for (const value of ['-1', '1.5', 'Infinity', '999999999999999999999', 'NaN']) assert.ok(validateCount(value));
});

test('date input minimum follows the chosen timezone around midnight', () => {
  const instant = new Date('2026-10-24T01:00:00Z');
  assert.equal(dateInTimezone('Asia/Kolkata', instant), '2026-10-24');
  assert.equal(dateInTimezone('America/Los_Angeles', instant), '2026-10-23');
});

test('scheduling stays optional and requires both date and time when supplied', () => {
  assert.deepEqual(validatePreferredSchedule('', '', 'UTC', now), {});
  assert.ok(validatePreferredSchedule('2026-10-25', '', 'UTC', now).preferredTime);
  assert.ok(validatePreferredSchedule('', '12:00', 'UTC', now).preferredDate);
});

test('rejects earlier today and exact present, accepts a future time in the selected zone', () => {
  for (const time of ['00:01', '15:30']) assert.ok(validatePreferredSchedule('2026-10-24', time, 'Asia/Kolkata', now).preferredTime);
  assert.deepEqual(validatePreferredSchedule('2026-10-24', '15:31', 'Asia/Kolkata', now), {});
  assert.ok(validatePreferredSchedule('2026-10-23', '12:00', 'Asia/Kolkata', now).preferredDate);
});

test('a previous local calendar date may still be a future instant in another timezone', () => {
  const instant = new Date('2026-10-24T01:00:00Z');
  assert.deepEqual(validatePreferredSchedule('2026-10-23', '20:00', 'America/Los_Angeles', instant), {});
});

test('rejects invalid dates, clock values and timezone identifiers', () => {
  assert.ok(validatePreferredSchedule('2026-11-31', '12:00', 'UTC', now).preferredDate);
  assert.ok(validatePreferredSchedule('2026-10-25', '25:00', 'UTC', now).preferredTime);
  assert.ok(validatePreferredSchedule('2026-10-25', '12:00', 'invalid/zone', now).timezone);
});

test('spring DST gap is rejected; a valid summer time is accepted', () => {
  const before = new Date('2026-03-01T00:00:00Z');
  assert.match(validatePreferredSchedule('2026-03-08', '02:30', 'America/New_York', before).preferredTime, /clocks change/);
  assert.deepEqual(validatePreferredSchedule('2026-07-01', '12:00', 'America/New_York', before), {});
});

test('fall DST repeated time remains valid only if a matching future instant exists', () => {
  assert.deepEqual(validatePreferredSchedule('2026-11-01', '01:30', 'America/New_York', new Date('2026-11-01T06:00:00Z')), {});
  assert.ok(validatePreferredSchedule('2026-11-01', '01:30', 'America/New_York', new Date('2026-11-01T07:00:00Z')).preferredTime);
});
