import { addDays, format } from 'date-fns';
import {
  calculatePregnancyProgress,
  formatDueDate,
  getTrimesterLabel,
  calculateDueDateFromLMP,
  getPregnancyStageLabel,
  getDevelopmentEmoji,
} from '../utils/pregnancy';

describe('calculatePregnancyProgress', () => {
  it('returns correct week for a known due date', () => {
    // Due date = today + 280 - (7*20) days = today + 140 days → 20 weeks pregnant
    const dueDate = format(addDays(new Date(), 140), 'yyyy-MM-dd');
    const progress = calculatePregnancyProgress(dueDate);
    expect(progress.currentWeek).toBe(20);
    expect(progress.trimester).toBe(2);
    expect(progress.daysRemaining).toBeCloseTo(140, -1);
  });

  it('returns trimester 1 for early weeks', () => {
    const dueDate = format(addDays(new Date(), 260), 'yyyy-MM-dd');
    const progress = calculatePregnancyProgress(dueDate);
    expect(progress.trimester).toBe(1);
  });

  it('returns trimester 3 for late weeks', () => {
    const dueDate = format(addDays(new Date(), 30), 'yyyy-MM-dd');
    const progress = calculatePregnancyProgress(dueDate);
    expect(progress.trimester).toBe(3);
  });

  it('returns 0 days remaining when past due date', () => {
    const dueDate = format(addDays(new Date(), -5), 'yyyy-MM-dd');
    const progress = calculatePregnancyProgress(dueDate);
    expect(progress.daysRemaining).toBe(0);
  });

  it('calculates percent complete', () => {
    const dueDate = format(addDays(new Date(), 140), 'yyyy-MM-dd');
    const progress = calculatePregnancyProgress(dueDate);
    expect(progress.percentComplete).toBeGreaterThan(40);
    expect(progress.percentComplete).toBeLessThan(60);
  });
});

describe('formatDueDate', () => {
  it('formats a valid date string', () => {
    const result = formatDueDate('2025-09-15');
    expect(result).toBe('September 15, 2025');
  });

  it('returns input unchanged for invalid date', () => {
    const result = formatDueDate('invalid-date');
    expect(result).toBe('invalid-date');
  });
});

describe('getTrimesterLabel', () => {
  it('returns correct labels', () => {
    expect(getTrimesterLabel(1)).toBe('1st Trimester');
    expect(getTrimesterLabel(2)).toBe('2nd Trimester');
    expect(getTrimesterLabel(3)).toBe('3rd Trimester');
  });
});

describe('calculateDueDateFromLMP', () => {
  it('adds 280 days from LMP date', () => {
    const lmp = '2024-01-01';
    const dueDate = calculateDueDateFromLMP(lmp);
    const expected = format(addDays(new Date('2024-01-01'), 280), 'yyyy-MM-dd');
    expect(dueDate).toBe(expected);
  });
});

describe('getPregnancyStageLabel', () => {
  it('returns correct stage labels', () => {
    expect(getPregnancyStageLabel(0)).toBe('Pre-conception');
    expect(getPregnancyStageLabel(8)).toBe('First Trimester');
    expect(getPregnancyStageLabel(20)).toBe('Second Trimester');
    expect(getPregnancyStageLabel(35)).toBe('Third Trimester');
    expect(getPregnancyStageLabel(42)).toBe('Post-term');
  });
});

describe('getDevelopmentEmoji', () => {
  it('returns seed emoji for early weeks', () => {
    expect(getDevelopmentEmoji(4)).toBe('🌱');
  });
  it('returns watermelon emoji for 40 weeks', () => {
    expect(getDevelopmentEmoji(40)).toBe('🍉');
  });
});
