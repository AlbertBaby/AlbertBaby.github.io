import { useCallback, useSyncExternalStore } from 'react';

const noop = () => {};

/** Live `matchMedia` value. Returns false where matchMedia is unavailable (SSR, jsdom). */
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return noop;
      const mql = window.matchMedia(query);
      if (mql.addEventListener) {
        mql.addEventListener('change', onChange);
        return () => mql.removeEventListener('change', onChange);
      }
      mql.addListener(onChange); // Safari < 14
      return () => mql.removeListener(onChange);
    },
    [query]
  );

  const getSnapshot = useCallback(
    () => (typeof window !== 'undefined' && typeof window.matchMedia === 'function' ? window.matchMedia(query).matches : false),
    [query]
  );

  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
