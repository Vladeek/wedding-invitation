'use client';

import { useEffect, useRef } from 'react';
import { weddingConfig } from '@/content/wedding';

export default function Registry() {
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

  if (!weddingConfig.registry.enabled) {
    return null;
  }

  return (
    <section
      id="registry"
      ref={sectionRef}
      className="reveal relative h-[544px] md:h-[747px] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/placeholder-photos/registry-bg-tulips-in-vase.jpg)',
        }}
      />

      {/* Content - centered */}
      <div className="relative z-10 max-w-[319px] md:max-w-[684px] px-6 text-center space-y-6 md:space-y-8">
        <h2 className="text-display text-white text-[24px] md:text-[32px] leading-[1.1] tracking-[-0.03em]">
          {weddingConfig.registry.title}
        </h2>
        <p className="text-body text-white text-[22px] md:text-[28px] leading-[1.2] tracking-[-0.01em]">
          {weddingConfig.registry.description}
        </p>
        
        {/* Only show button if URL is configured */}
        {!weddingConfig.registry.buttonUrlPlaceholder && weddingConfig.registry.buttonUrl ? (
          <a
            href={weddingConfig.registry.buttonUrl}
            className="inline-flex items-center justify-center w-full md:w-[511px] h-[68px] px-6 bg-[var(--c-olive)] text-[var(--c-nav-mobile)] rounded-full text-ui text-[16px] transition-colors hover:bg-[var(--c-olive-hover)]"
          >
            {weddingConfig.registry.buttonText}
          </a>
        ) : (
          <p className="text-white text-[18px] md:text-[20px] opacity-80">
            Ссылка скоро добавится
          </p>
        )}
      </div>
    </section>
  );
}
