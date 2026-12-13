/**
 * Whole calendar years elapsed between `start` and `now`.
 * Floors on the anniversary, so 2020-01-01 -> 2026-12-14 is 6, and it becomes 7 on 2027-01-01.
 */
export function yearsSince(start, now = new Date()) {
  let years = now.getFullYear() - start.getFullYear();
  const monthDiff = now.getMonth() - start.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < start.getDate())) {
    years -= 1;
  }
  return Math.max(0, years);
}
