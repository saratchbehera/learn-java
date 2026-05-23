import { differenceInDays, differenceInWeeks, addDays, format, parseISO } from 'date-fns';
import { PregnancyProgress } from '../types';

export const calculatePregnancyProgress = (dueDate: string): PregnancyProgress => {
  const due = parseISO(dueDate);
  const today = new Date();

  // Pregnancy is 280 days (40 weeks) from LMP
  // Due date = LMP + 280 days, so LMP = due date - 280 days
  const lmp = addDays(due, -280);

  const totalDaysPregnant = differenceInDays(today, lmp);
  const daysRemaining = differenceInDays(due, today);
  const currentWeek = Math.min(Math.max(Math.floor(totalDaysPregnant / 7), 1), 42);
  const currentDay = totalDaysPregnant % 7;
  const currentMonth = Math.ceil(currentWeek / 4);

  let trimester: 1 | 2 | 3 = 1;
  if (currentWeek >= 28) trimester = 3;
  else if (currentWeek >= 14) trimester = 2;

  const percentComplete = Math.min(Math.max((totalDaysPregnant / 280) * 100, 0), 100);

  return {
    currentWeek: Math.min(currentWeek, 40),
    currentDay: Math.max(currentDay, 0),
    currentMonth: Math.min(currentMonth, 9),
    daysRemaining: Math.max(daysRemaining, 0),
    dueDate,
    trimester,
    percentComplete,
  };
};

export const formatDueDate = (dueDate: string): string => {
  try {
    return format(parseISO(dueDate), 'MMMM d, yyyy');
  } catch {
    return dueDate;
  }
};

export const getTrimesterLabel = (trimester: 1 | 2 | 3): string => {
  const labels = {
    1: '1st Trimester',
    2: '2nd Trimester',
    3: '3rd Trimester',
  };
  return labels[trimester];
};

export const getWeekRange = (week: number): string => {
  return `Week ${week}`;
};

export const getDaysUntilNextWeek = (currentDay: number): number => {
  return 7 - currentDay;
};

export const calculateDueDateFromLMP = (lmpDate: string): string => {
  const lmp = parseISO(lmpDate);
  const dueDate = addDays(lmp, 280);
  return format(dueDate, 'yyyy-MM-dd');
};

export const calculateDueDateFromConception = (conceptionDate: string): string => {
  const conception = parseISO(conceptionDate);
  const dueDate = addDays(conception, 266);
  return format(dueDate, 'yyyy-MM-dd');
};

export const getPregnancyStageLabel = (week: number): string => {
  if (week <= 0) return 'Pre-conception';
  if (week <= 13) return 'First Trimester';
  if (week <= 27) return 'Second Trimester';
  if (week <= 40) return 'Third Trimester';
  return 'Post-term';
};

export const getWeeksPregnant = (dueDate: string): number => {
  const progress = calculatePregnancyProgress(dueDate);
  return progress.currentWeek;
};

export const getDevelopmentEmoji = (week: number): string => {
  if (week <= 4) return '🌱';
  if (week <= 8) return '🫐';
  if (week <= 12) return '🍋';
  if (week <= 16) return '🥑';
  if (week <= 20) return '🍌';
  if (week <= 24) return '🌽';
  if (week <= 28) return '🥬';
  if (week <= 32) return '🍍';
  if (week <= 36) return '🥬';
  return '🍉';
};
