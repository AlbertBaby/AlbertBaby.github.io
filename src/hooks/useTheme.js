import { useCallback, useSyncExternalStore } from 'react';

/** Must match the key used by the inline script in public/index.html. */
export const THEME_KEY = 'ab-theme';
const THEME_COLORS = { dark: '#05060f', light: '#f4f2ff' };

const isTheme = (value) => value === 'dark' || value === 'light';

/** Applies a theme to <html> (the single source of truth) without persisting it. */
function applyTheme(theme) {
  const root = document.documentElement;
  root.classList.add('theme-transition');
  root.dataset.theme = theme;
  const meta = document.getElementById('theme-color');
  if (meta) meta.setAttribute('content', THEME_COLORS[theme]);
  window.setTimeout(() => root.classList.remove('theme-transition'), 450);
}

function subscribe(onChange) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  // Keep several open tabs in sync.
  const onStorage = (event) => {
    if (event.key === THEME_KEY && isTheme(event.newValue)) applyTheme(event.newValue);
  };
  window.addEventListener('storage', onStorage);

  return () => {
    observer.disconnect();
    window.removeEventListener('storage', onStorage);
  };
}

const getSnapshot = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
const getServerSnapshot = () => 'dark';

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setTheme = useCallback((next) => {
    if (!isTheme(next)) return;
    applyTheme(next);
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch (error) {
      // Storage can be unavailable (private mode, blocked cookies); the theme still applies for this visit.
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(getSnapshot() === 'dark' ? 'light' : 'dark');
  }, [setTheme]);

  return { theme, setTheme, toggleTheme };
}
