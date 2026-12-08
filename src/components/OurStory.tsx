'use client';

import { useEffect, useRef } from 'react';
import { weddingConfig } from '@/content/wedding';

export default function OurStory() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.reveal').forEach((el) => {
            el.classList.add('is-visible');
          });
        }
      });
    }, observerOptions);

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="bg-white py-16 md:py-24 px-6 md:px-12"
    >
      <div className="max-w-[1014px] mx-auto">
        {/* Title */}
        <div className="reveal text-center mb-12 md:mb-16">
          <h2 className="text-display text-[24px] md:text-[28px] lg:text-[32px] leading-[1.1] tracking-[-0.03em]">
            {weddingConfig.story.title}
          </h2>
        </div>

        {/* Story Paragraphs */}
        <div className="max-w-[806px] mx-auto space-y-8 md:space-y-12">
          {weddingConfig.story.paragraphs.map((paragraph, index) => (
            <div key={index} className="reveal">
              <p className="text-body text-[26px] md:text-[28px] lg:text-[32px] leading-[1.2] text-left">
                {paragraph}
              </p>
              {weddingConfig.story.paragraphsPlaceholder && index === 0 && (
                <p className="mt-4 text-xs opacity-50 text-center">
                  [DRAFT PLACEHOLDER — требует редактирования]
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Decorative Polaroid Placeholder */}
        <div className="mt-16 md:mt-24 relative h-[300px] md:h-[400px] flex items-center justify-center">
          <div className="reveal">
            <div className="relative w-[280px] md:w-[400px] h-[280px] md:h-[400px] bg-[var(--c-card)] rounded-lg shadow-lg p-4 rotate-2 hover:rotate-0 transition-transform duration-300">
              <div className="w-full h-full bg-gray-200 rounded flex items-center justify-center">
                <span className="text-gray-400 text-sm text-center px-4">
                  PLACEHOLDER<br />Фото пары
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
