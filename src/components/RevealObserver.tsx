'use client';

import { useEffect } from 'react';

export default function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    if (!('IntersectionObserver' in window)) {
      return;
    }

    root.classList.add('js-reveal');

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

    if (reduceMotion) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    items.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        io.observe(el);
      }
    });

    return () => io.disconnect();
  }, []);

  return null;
}
