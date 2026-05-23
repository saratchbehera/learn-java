import {
  babySizeByWeek,
  weeklyDevelopmentData,
  monthlyData,
  pregnancyProblems,
  dailyInsights,
} from '../data/pregnancyData';

describe('babySizeByWeek', () => {
  it('contains entries for weeks 4 through 40', () => {
    [4, 8, 12, 16, 20, 24, 28, 32, 36, 40].forEach(week => {
      expect(babySizeByWeek[week]).toBeDefined();
    });
  });

  it('fruit comparison for week 40 is watermelon', () => {
    expect(babySizeByWeek[40].fruitComparison).toBe('Watermelon');
  });

  it('each entry has required fields', () => {
    Object.values(babySizeByWeek).forEach(entry => {
      expect(entry.fruitComparison).toBeTruthy();
      expect(entry.weightGrams).toBeGreaterThan(0);
      expect(entry.heightCm).toBeGreaterThan(0);
      expect(entry.emoji).toBeTruthy();
    });
  });

  it('weight increases as weeks progress', () => {
    expect(babySizeByWeek[20].weightGrams).toBeGreaterThan(babySizeByWeek[10].weightGrams);
    expect(babySizeByWeek[30].weightGrams).toBeGreaterThan(babySizeByWeek[20].weightGrams);
  });
});

describe('weeklyDevelopmentData', () => {
  it('contains data for key weeks', () => {
    expect(weeklyDevelopmentData[4]).toBeDefined();
    expect(weeklyDevelopmentData[12]).toBeDefined();
    expect(weeklyDevelopmentData[20]).toBeDefined();
    expect(weeklyDevelopmentData[40]).toBeDefined();
  });

  it('week 4 data has all required fields', () => {
    const w4 = weeklyDevelopmentData[4]!;
    expect(w4.week).toBe(4);
    expect(w4.weekOverview).toBeTruthy();
    expect(w4.babyDevelopment).toBeTruthy();
    expect(w4.motherBodyChanges).toBeTruthy();
    expect(w4.symptoms.length).toBeGreaterThan(0);
    expect(w4.keyMilestones.length).toBeGreaterThan(0);
    expect(w4.babySize).toBeDefined();
  });
});

describe('monthlyData', () => {
  it('contains 9 months of data', () => {
    expect(monthlyData.length).toBe(9);
  });

  it('each month has required fields', () => {
    monthlyData.forEach(month => {
      expect(month.month).toBeTruthy();
      expect(month.summary).toBeTruthy();
      expect(month.babyChanges).toBeTruthy();
      expect(month.majorMilestones.length).toBeGreaterThan(0);
    });
  });
});

describe('pregnancyProblems', () => {
  it('contains at least 10 problems', () => {
    expect(pregnancyProblems.length).toBeGreaterThanOrEqual(10);
  });

  it('each problem has complete information', () => {
    pregnancyProblems.forEach(problem => {
      expect(problem.name).toBeTruthy();
      expect(problem.whyItHappens).toBeTruthy();
      expect(problem.safeSolution).toBeTruthy();
      expect(problem.prevention).toBeTruthy();
      expect(problem.homeRemedies.length).toBeGreaterThan(0);
      expect(problem.whenToSeeDoctor).toBeTruthy();
      expect(['mild', 'moderate', 'severe']).toContain(problem.severity);
    });
  });
});

describe('dailyInsights', () => {
  it('contains multiple insights', () => {
    expect(dailyInsights.length).toBeGreaterThanOrEqual(5);
  });

  it('all insights are non-empty strings', () => {
    dailyInsights.forEach(insight => {
      expect(typeof insight).toBe('string');
      expect(insight.length).toBeGreaterThan(10);
    });
  });
});
