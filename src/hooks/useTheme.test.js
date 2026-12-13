import { act, renderHook, waitFor } from '@testing-library/react';
import { THEME_KEY, useTheme } from './useTheme';

let meta;

beforeEach(() => {
  meta = document.createElement('meta');
  meta.id = 'theme-color';
  meta.name = 'theme-color';
  meta.content = '#05060f';
  document.head.appendChild(meta);
});

afterEach(() => {
  meta.remove();
  document.documentElement.removeAttribute('data-theme');
  window.localStorage.clear();
});

describe('useTheme', () => {
  test('defaults to dark when no theme is set', () => {
    const { result } = renderHook(() => useTheme());
    expect(result.current.theme).toBe('dark');
  });

  test('setTheme applies, persists and updates the theme-color meta', async () => {
    const { result } = renderHook(() => useTheme());

    act(() => result.current.setTheme('light'));

    await waitFor(() => expect(result.current.theme).toBe('light'));
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(window.localStorage.getItem(THEME_KEY)).toBe('light');
    expect(meta.getAttribute('content')).toBe('#f4f2ff');
  });

  test('toggleTheme alternates between dark and light', async () => {
    const { result } = renderHook(() => useTheme());

    act(() => result.current.toggleTheme());
    await waitFor(() => expect(result.current.theme).toBe('light'));

    act(() => result.current.toggleTheme());
    await waitFor(() => expect(result.current.theme).toBe('dark'));
  });

  test('ignores unknown theme names', () => {
    const { result } = renderHook(() => useTheme());
    act(() => result.current.setTheme('neon'));
    expect(document.documentElement.dataset.theme).toBeUndefined();
  });
});
