import test from 'node:test';
import assert from 'node:assert/strict';
import {
  generateBookingReference,
  isValidEmail,
  validateReservationForm,
} from './reservationValidation';

test('validateReservationForm rejects empty and invalid inputs', () => {
  const errors = validateReservationForm(
    {
      fullName: 'A',
      phone: '123',
      date: '2026-12-01',
      time: '',
      guests: '25',
      specialRequests: '',
    },
    '2026-12-28',
  );

  assert.ok(errors.fullName);
  assert.ok(errors.phone);
  assert.ok(errors.date);
  assert.ok(errors.time);
  assert.ok(errors.guests);
});

test('validateReservationForm passes valid booking payload', () => {
  const errors = validateReservationForm(
    {
      fullName: 'Elena Morozova',
      phone: '+1 (555) 204-8890',
      date: '2026-12-30',
      time: '19:30',
      guests: '4',
      specialRequests: 'Corner table near hearth',
    },
    '2026-12-28',
  );

  assert.deepEqual(errors, {});
  assert.equal(generateBookingReference('2026-12-30', 'Elena Morozova'), 'WF-1230-EM');
});

test('isValidEmail checks newsletter email formatting', () => {
  assert.equal(isValidEmail('guest@woodfood.com'), true);
  assert.equal(isValidEmail('not-an-email'), false);
  assert.equal(isValidEmail('guest@domain'), false);
});
