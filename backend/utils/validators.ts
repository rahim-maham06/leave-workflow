import { isValid, isBefore, isAfter, startOfDay, areIntervalsOverlapping, parseISO } from 'date-fns';

import { LeaveRequest } from '../types/leave';

export function validateDates(startDate: string, endDate: string): void {
  const s = parseISO(startDate);
  const e = parseISO(endDate);
  const today = startOfDay(new Date());

  if (!isValid(s) || !isValid(e)) throw new Error('Invalid date format');
  if (isBefore(s, today)) throw new Error('Start date cannot be in the past');
  if (isBefore(e, s)) throw new Error('End date cannot be before start date');
}

export function validateNoOverlap(currentStart: string, currentEnd: string, previousStart: string, previousEnd: string): boolean {  
  return areIntervalsOverlapping(
    { start: parseISO(currentStart), end: parseISO(currentEnd) },
    { start: parseISO(previousStart), end: parseISO(previousEnd) }
  );
}
