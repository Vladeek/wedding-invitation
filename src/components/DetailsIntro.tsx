'use client';

import { useEffect, useRef } from 'react';
import { weddingConfig } from '@/content/wedding';

export default function DetailsIntro() {
  const sectionRef = useRef<HTMLElement>(null);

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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="reveal py-12 md:py-24 px-6 md:px-32">
      {/* Centered container */}
      <div className="max-w-[1020px] mx-auto">
        {/* Large olive card */}
        <div className="bg-[var(--c-olive)] rounded-[var(--radius-card)] min-h-[445px] md:min-h-[696px] flex flex-col items-center justify-center gap-12 md:gap-24 p-12 md:p-16 text-center">
          <p className="text-body text-white max-w-[564px] text-[22px] md:text-[28px] lg:text-[32px] leading-[1.2]">
            {weddingConfig.detailsIntro.text}
          </p>
          <a
            href="#rsvp"
            className="inline-flex items-center justify-center w-full md:w-[511px] h-[68px] px-6 bg-[var(--c-beige)] text-black rounded-full text-ui text-[16px] transition-colors hover:bg-white"
          >
            RSVP
          </a>
        </div>
      </div>
    </section>
  );
}
