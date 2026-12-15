import test from 'node:test';
import assert from 'node:assert/strict';
import { validateStep, enquiryMessage } from '../src/utils/planner.js';

const trip = {
  start: 'Sample City',
  destination: 'Munnar',
  departure: '2027-02-12',
  returnDate: '2027-02-14',
  type: 'Family',
};
test('travel dates and required fields are validated', () => {
  assert.deepEqual(validateStep(1, trip, '2026-12-16'), {});
  const errors = validateStep(
    1,
    { ...trip, start: '', departure: '2026-01-01', returnDate: '2025-01-01' },
    '2026-12-16',
  );
  assert.ok(errors.start && errors.departure && errors.returnDate);
});
test('passengers must be whole numbers within bounds', () => {
  assert.deepEqual(validateStep(2, { adults: '2', children: '0' }), {});
  assert.ok(validateStep(2, { adults: '0', children: '-1' }).adults);
  assert.ok(validateStep(2, { adults: '2.5', children: '-1' }).children);
});
test('contact validation and enquiry formatting', () => {
  assert.equal(
    Object.keys(validateStep(4, { name: '', phone: 'bad', email: 'bad' }))
      .length,
    3,
  );
  assert.deepEqual(
    validateStep(4, {
      name: 'Sample',
      phone: '0000000000',
      email: 'sample@example.com',
    }),
    {},
  );
  const message = enquiryMessage({
    ...trip,
    adults: 2,
    children: 0,
    vehicle: 'No preference',
    name: 'Sample',
    phone: '0000000000',
    email: 'sample@example.com',
  });
  assert.match(message, /Destination: Munnar/);
  assert.match(message, /2 adults, 0 children/);
});
