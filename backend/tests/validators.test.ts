import { validateDates } from '../utils/validators';

// Jest type definitions
declare global {
  function test(name: string, fn: () => void): void;
  function expect(value: any): any;
}

test('validateDates rejects past start date', () => {
  const past = new Date();
  past.setDate(past.getDate() - 1);
  const future = new Date();
  future.setDate(future.getDate() + 2);
  expect(() => validateDates(past.toISOString().slice(0,10), future.toISOString().slice(0,10))).toThrow();
});

test('validateDates accepts valid range starting today or future', () => {
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  expect(() => validateDates(today.toISOString().slice(0,10), tomorrow.toISOString().slice(0,10))).not.toThrow();
});
