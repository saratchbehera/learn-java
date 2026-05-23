import { pregnancyExercises, exercisesByTrimester, exercisesByCategory } from '../data/exercises';

describe('pregnancyExercises', () => {
  it('contains at least 10 exercises', () => {
    expect(pregnancyExercises.length).toBeGreaterThanOrEqual(10);
  });

  it('all exercises have required fields', () => {
    pregnancyExercises.forEach(ex => {
      expect(ex.id).toBeTruthy();
      expect(ex.name).toBeTruthy();
      expect(ex.description).toBeTruthy();
      expect(ex.duration).toBeTruthy();
      expect(ex.difficulty).toMatch(/Easy|Moderate|Light/);
      expect(ex.trimesterSafe.length).toBeGreaterThan(0);
      expect(ex.benefits.length).toBeGreaterThan(0);
      expect(ex.steps.length).toBeGreaterThan(0);
      expect(ex.precautions.length).toBeGreaterThan(0);
      expect(ex.category).toBeTruthy();
      expect(ex.targetArea.length).toBeGreaterThan(0);
    });
  });

  it('trimester safety is valid', () => {
    pregnancyExercises.forEach(ex => {
      ex.trimesterSafe.forEach(t => {
        expect([1, 2, 3]).toContain(t);
      });
    });
  });

  it('IDs are unique', () => {
    const ids = pregnancyExercises.map(e => e.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });
});

describe('exercisesByTrimester', () => {
  it('first trimester has exercises', () => {
    expect(exercisesByTrimester[1].length).toBeGreaterThan(0);
    exercisesByTrimester[1].forEach(ex => {
      expect(ex.trimesterSafe).toContain(1);
    });
  });

  it('second trimester has exercises', () => {
    expect(exercisesByTrimester[2].length).toBeGreaterThan(0);
    exercisesByTrimester[2].forEach(ex => {
      expect(ex.trimesterSafe).toContain(2);
    });
  });

  it('third trimester has exercises', () => {
    expect(exercisesByTrimester[3].length).toBeGreaterThan(0);
    exercisesByTrimester[3].forEach(ex => {
      expect(ex.trimesterSafe).toContain(3);
    });
  });
});

describe('exercisesByCategory', () => {
  it('filters Kegel exercises correctly', () => {
    const kegels = exercisesByCategory('Kegel');
    expect(kegels.length).toBeGreaterThan(0);
    kegels.forEach(ex => expect(ex.category).toBe('Kegel'));
  });

  it('returns empty for unknown category', () => {
    const results = exercisesByCategory('Unknown Category');
    expect(results.length).toBe(0);
  });
});
