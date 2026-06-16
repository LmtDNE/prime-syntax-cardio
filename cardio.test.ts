import { describe, expect, it } from 'vitest';
import {
  exercise1,
  exercise2,
  exercise3,
  exercise4,
  exercise5,
  exercise6,
  exercise7,
  exercise8,
  inventors,
  parisBoulevards,
  people,
  transportData,
  type Inventor,
} from './cardio';

describe('Array cardio exercises', () => {
  it("exercise1 filters inventors born in the 1500's", () => {
    const result = exercise1(inventors);
    expect(result).toEqual([
      { first: 'Galileo', last: 'Galilei', year: 1564, passed: 1642 },
      { first: 'Johannes', last: 'Kepler', year: 1571, passed: 1630 },
    ]);
  });

  it('exercise2 maps inventors to first and last names', () => {
    expect(exercise2(inventors.slice(0, 3))).toEqual([
      'Albert Einstein',
      'Isaac Newton',
      'Galileo Galilei',
    ]);
    expect(exercise2([])).toEqual([]);
  });

  it('exercise3 sorts inventors by birth year oldest to youngest', () => {
    const input = [...inventors];
    const result = exercise3(input);
    expect(result.map((inventor) => inventor.year).slice(0, 3)).toEqual([1473, 1564, 1571]);
    expect(result.at(-1)?.year).toBe(1898);
  });

  it('exercise4 sums all years lived', () => {
    expect(exercise4(inventors)).toBe(861);
    expect(exercise4([])).toBe(0);
  });

  it('exercise5 sorts inventors by years lived descending', () => {
    const sample: Inventor[] = [
      { first: 'A', last: 'One', year: 1900, passed: 1950 },
      { first: 'B', last: 'Two', year: 1800, passed: 1900 },
      { first: 'C', last: 'Three', year: 1910, passed: 1950 },
    ];
    expect(exercise5(sample).map((inventor) => inventor.last)).toEqual(['Two', 'One', 'Three']);
  });

  it("exercise6 filters Paris boulevards containing 'de'", () => {
    expect(exercise6(parisBoulevards)).toEqual([
      'Boulevard de la Madeleine',
      'Boulevard de Sébastopol',
      'Boulevard des Capucines',
    ]);
    expect(exercise6([])).toEqual([]);
  });

  it('exercise7 sorts people by last name', () => {
    expect(exercise7(['Last, Zed', 'Alpha, Bob', 'Bravo, Amy'])).toEqual([
      'Alpha, Bob',
      'Bravo, Amy',
      'Last, Zed',
    ]);
    expect(exercise7(people).slice(0, 3)).toEqual([
      'Beck, Glenn',
      'Becker, Carl',
      'Beckett, Samuel',
    ]);
  });

  it('exercise8 counts instances by transport type', () => {
    expect(exercise8(transportData)).toEqual({
      bike: 2,
      car: 5,
      truck: 3,
      van: 2,
      walk: 2,
    });
    expect(exercise8([])).toEqual({});
  });
});
