import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import { THEME_KEY } from './hooks/useTheme';
import { EMAIL } from './data/contact';
import { yearsOfExperience } from './data/profile';

// The real component types text on a timer; a static stand-in keeps the tests deterministic.
jest.mock('react-type-animation', () => ({
  TypeAnimation: ({ sequence }) => require('react').createElement('span', null, sequence[0]),
}));

afterEach(() => {
  document.documentElement.removeAttribute('data-theme');
  window.localStorage.clear();
});

describe('portfolio page', () => {
  test('shows the name as the page heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Albert Baby' })).toBeInTheDocument();
  });

  test('primary navigation links to every section', () => {
    render(<App />);
    const nav = screen.getByRole('navigation', { name: 'Primary' });
    ['About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'].forEach((label) => {
      const link = within(nav).getByRole('link', { name: label });
      expect(link).toHaveAttribute('href', `#${label.toLowerCase()}`);
    });
  });

  test('renders a heading for each section', () => {
    render(<App />);
    ['About Me', 'Skills', 'Professional Experience', 'Projects', 'Education', 'Contact'].forEach((title) => {
      expect(screen.getByRole('heading', { level: 2, name: title })).toBeInTheDocument();
    });
  });

  test('lists five projects including MachineLearningScripts', () => {
    render(<App />);
    expect(screen.getAllByRole('link', { name: /view on github/i })).toHaveLength(5);
    expect(screen.getByRole('heading', { level: 3, name: 'MachineLearningScripts' })).toBeInTheDocument();
    const hrefs = screen.getAllByRole('link', { name: /view on github/i }).map((link) => link.getAttribute('href'));
    expect(hrefs).toContain('https://github.com/AlbertBaby/MachineLearningScripts');
  });

  test('exposes a mailto contact link', () => {
    render(<App />);
    const mailLinks = screen.getAllByRole('link').filter((link) => link.getAttribute('href') === `mailto:${EMAIL}`);
    expect(mailLinks.length).toBeGreaterThan(0);
  });

  test('shows the computed years of experience', () => {
    render(<App />);
    const years = yearsOfExperience();
    expect(screen.getByText(`${years}+`, { selector: '.sr-only' })).toBeInTheDocument();
    expect(screen.getByText(new RegExp(`${years}\\+ years of experience`))).toBeInTheDocument();
  });

  test('theme toggle flips the theme and remembers it', async () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Switch to light theme' }));

    expect(document.documentElement.dataset.theme).toBe('light');
    expect(window.localStorage.getItem(THEME_KEY)).toBe('light');
    expect(await screen.findByRole('button', { name: 'Switch to dark theme' })).toBeInTheDocument();
  });
});
