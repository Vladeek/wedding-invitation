'use client';

import { useEffect, useRef } from 'react';
import { weddingConfig } from '@/content/wedding';

export default function DetailsIntro() {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToRsvp = () => {
    const element = document.getElementById('rsvp');
    if (element) {
      const offset = 73;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-16 md:py-24 px-6 md:px-32">
      <div className="max-w-[1020px] mx-auto">
        <div
          ref={cardRef}
          className="reveal rounded-[var(--radius-card)] bg-[var(--c-olive)] text-white p-8 md:p-16 flex flex-col items-center justify-center gap-12 md:gap-16 text-center min-h-[445px] md:min-h-[696px]"
        >
          <p className="text-body max-w-[564px] text-[22px] md:text-[28px] lg:text-[32px] leading-[1.2]">
            {weddingConfig.detailsIntro.text}
            {weddingConfig.detailsIntro.textPlaceholder && (
              <span className="block mt-4 text-xs opacity-70">[DRAFT PLACEHOLDER]</span>
            )}
          </p>
          <button
            onClick={scrollToRsvp}
            className="inline-flex items-center justify-center w-full md:w-[511px] h-[68px] px-6 bg-[var(--c-nav-mobile)] text-black rounded-full text-ui text-base transition-colors hover:bg-white"
          >
            RSVP
          </button>
        </div>
      </div>
    </section>
  );
}
