import { babyNamesData, getNamesByFilter, getNumerologyNumber } from '../data/babyNames';

describe('babyNamesData', () => {
  it('contains at least 20 names', () => {
    expect(babyNamesData.length).toBeGreaterThanOrEqual(20);
  });

  it('all names have required fields', () => {
    babyNamesData.forEach(name => {
      expect(name.id).toBeTruthy();
      expect(name.name).toBeTruthy();
      expect(name.meaning).toBeTruthy();
      expect(name.origin).toBeTruthy();
      expect(name.pronunciation).toBeTruthy();
      expect(name.numerology).toBeGreaterThanOrEqual(1);
      expect(name.numerology).toBeLessThanOrEqual(9);
    });
  });

  it('includes different religions', () => {
    const religions = new Set(babyNamesData.map(n => n.religion));
    expect(religions.has('Hindu')).toBe(true);
    expect(religions.has('Muslim')).toBe(true);
    expect(religions.has('Christian')).toBe(true);
  });

  it('includes both genders', () => {
    const genders = new Set(babyNamesData.map(n => n.gender));
    expect(genders.has('Boy')).toBe(true);
    expect(genders.has('Girl')).toBe(true);
  });
});

describe('getNamesByFilter', () => {
  it('filters by gender correctly', () => {
    const boys = getNamesByFilter({ gender: 'Boy' });
    expect(boys.every(n => n.gender === 'Boy')).toBe(true);

    const girls = getNamesByFilter({ gender: 'Girl' });
    expect(girls.every(n => n.gender === 'Girl')).toBe(true);
  });

  it('filters by religion correctly', () => {
    const hindu = getNamesByFilter({ religion: 'Hindu' });
    expect(hindu.every(n => n.religion === 'Hindu')).toBe(true);
    expect(hindu.length).toBeGreaterThan(0);
  });

  it('filters by search query', () => {
    const arjun = getNamesByFilter({ searchQuery: 'arjun' });
    expect(arjun.some(n => n.name.toLowerCase() === 'arjun')).toBe(true);
  });

  it('returns empty array when no matches', () => {
    const results = getNamesByFilter({ searchQuery: 'zzznomatch' });
    expect(results.length).toBe(0);
  });

  it('combines multiple filters', () => {
    const results = getNamesByFilter({ religion: 'Muslim', gender: 'Girl' });
    expect(results.every(n => n.religion === 'Muslim' && n.gender === 'Girl')).toBe(true);
  });

  it('returns all names when no filter', () => {
    const all = getNamesByFilter({});
    expect(all.length).toBe(babyNamesData.length);
  });
});

describe('getNumerologyNumber', () => {
  it('returns a number between 1 and 9', () => {
    const names = ['Emma', 'Noah', 'Arjun', 'Zara', 'Liam'];
    names.forEach(name => {
      const num = getNumerologyNumber(name);
      expect(num).toBeGreaterThanOrEqual(1);
      expect(num).toBeLessThanOrEqual(9);
    });
  });

  it('is consistent for same input', () => {
    expect(getNumerologyNumber('Emma')).toBe(getNumerologyNumber('Emma'));
  });

  it('reduces to single digit', () => {
    const num = getNumerologyNumber('Elizabethmary');
    expect(num).toBeGreaterThanOrEqual(1);
    expect(num).toBeLessThanOrEqual(9);
  });
});
