import { useEffect, useState } from 'react';

/**
 * Returns the id of the section currently crossing a thin band near the upper-middle of the viewport.
 * When the page is scrolled to the very bottom, the last id wins (a short final section may never reach the band).
 */
export function useScrollSpy(ids, rootMargin = '-40% 0px -55% 0px') {
  const [activeId, setActiveId] = useState(null);
  const idsKey = ids.join('|');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const orderedIds = idsKey.split('|');
    const elements = orderedIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const inBand = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) inBand.add(entry.target.id);
          else inBand.delete(entry.target.id);
        });
        const current = orderedIds.find((id) => inBand.has(id));
        if (current) setActiveId(current);
      },
      { rootMargin, threshold: 0 }
    );
    elements.forEach((element) => observer.observe(element));

    let frame = 0;
    const checkBottom = () => {
      frame = 0;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) setActiveId(orderedIds[orderedIds.length - 1]);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(checkBottom);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [idsKey, rootMargin]);

  return activeId;
}
