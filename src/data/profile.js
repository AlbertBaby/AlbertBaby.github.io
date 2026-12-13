import { yearsSince } from '../utils/dates';

/** First day of professional QA/SDET work (Cognizant, Jan 2020). Drives the self-updating "years" figure. */
export const CAREER_START = new Date(2020, 0, 1);

export const yearsOfExperience = () => yearsSince(CAREER_START);

export const PROFILE = {
  name: 'Albert Baby',
  initials: 'AB',
  title: 'Software Developer Engineer in Test',
  eyebrow: 'Hello, I am',
};

/** Current focus areas: shown in the About card and cycled by the hero typing line. */
export const FOCUS_AREAS = [
  { label: 'Playwright & TypeScript automation', emoji: '🎭', icon: 'code' },
  { label: 'API & microservice testing', emoji: '🔌', icon: 'plug' },
  { label: 'CI/CD pipelines', emoji: '🔄', icon: 'cloud' },
  { label: 'Mobile & robotics (Appium, HiL)', emoji: '🤖', icon: 'flask' },
  { label: 'AI/LLM evaluation', emoji: '🧠', icon: 'sparkles' },
];

export const TYPING_PHRASES = FOCUS_AREAS.map((area) => `${area.label} ${area.emoji}`);

/** Hero stat tiles. `years` is computed at render time; the rest come from the Experience section. */
export const STATS = [
  { id: 'years', value: null, suffix: '+', label: 'Years in QA & SDET' },
  { id: 'regression', value: 80, suffix: '%', label: 'Faster regression cycles' },
  { id: 'coverage', value: 75, suffix: '%', label: 'More automation coverage' },
  { id: 'throughput', value: 3, suffix: 'x', label: 'Test execution throughput' },
];

export const ABOUT = {
  summary: (years) =>
    `Enthusiastic Quality Assurance professional with ${years}+ years of experience in crafting, developing, and executing test plans for web, mobile, and API applications.`,
  highlight:
    'Proven ability to leverage automation frameworks and apply testing methodologies to identify defects and ensure high-quality software releases.',
};

export const SITE = {
  url: 'https://albertbaby.github.io',
  description:
    'Portfolio of Albert Baby, a Software Developer Engineer in Test specialising in Playwright, API and mobile test automation, CI/CD and AI/LLM evaluation.',
};
