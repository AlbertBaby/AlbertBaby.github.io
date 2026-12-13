import { yearsSince } from './dates';

describe('yearsSince', () => {
  const start = new Date(2020, 0, 1);

  test('floors to whole years before the anniversary', () => {
    expect(yearsSince(start, new Date(2026, 11, 14))).toBe(6);
  });

  test('ticks over on the anniversary', () => {
    expect(yearsSince(start, new Date(2027, 0, 1))).toBe(7);
  });

  test('never goes negative', () => {
    expect(yearsSince(start, new Date(2019, 5, 1))).toBe(0);
  });
});
