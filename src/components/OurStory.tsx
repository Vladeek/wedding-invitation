'use client';

import { useEffect, useRef } from 'react';
import { weddingConfig } from '@/content/wedding';

export default function OurStory() {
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
    <section id="story" ref={sectionRef} className="reveal py-16 md:py-24 px-6">
      {/* Centered container */}
      <div className="max-w-[1014px] mx-auto">
        {/* Header with polaroid photo */}
        <div className="flex justify-center mb-12 md:mb-16">
          <div className="relative w-[317px] h-[376px] md:w-[506px] md:h-[600px] rotate-[2.7deg]">
            <img
              src="/placeholder-photos/our-story-polaroid-couple-on-couch-unsplash-andrea-riondino.jpg"
              alt="Polaroid"
              className="w-full h-full object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-display text-center text-[24px] md:text-[28px] lg:text-[32px] mb-12 md:mb-16 tracking-[-0.03em] leading-[1.1]">
          {weddingConfig.story.title}
        </h2>

        {/* Story paragraphs - centered container, left-aligned text */}
        <div className="max-w-[806px] mx-auto space-y-12 md:space-y-16">
          {weddingConfig.story.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-body text-[26px] md:text-[28px] lg:text-[32px] leading-[1.2] text-left"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Two tilted polaroids */}
        <div className="relative h-[600px] md:h-[885px] my-16 md:my-24 max-w-[1014px] mx-auto">
          <div className="absolute left-[10%] md:left-[206px] top-[48px] w-[200px] h-[240px] md:w-[366px] md:h-[556px] -rotate-[2.5deg]">
            <img
              src="/placeholder-photos/our-story-polaroid-balloons-sunset-unsplash-roland-deason.jpg"
              alt="Polaroid 1"
              className="w-full h-full object-cover rounded-lg shadow-lg"
            />
          </div>
          <div className="absolute right-[10%] md:left-[389px] top-[200px] md:top-[341px] w-[220px] h-[260px] md:w-[420px] md:h-[496px] rotate-[5.4deg]">
            <img
              src="/placeholder-photos/our-story-polaroid-hand-with-flowers-unsplash-rochelle-lee.jpg"
              alt="Polaroid 2"
              className="w-full h-full object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>

        {/* Closing text */}
        <div className="max-w-[806px] mx-auto text-center mb-12 md:mb-16">
          <p className="text-body text-[26px] md:text-[28px] lg:text-[32px] leading-[1.2] mb-8 md:mb-12">
            Мы готовы начать новую главу нашей истории вместе с вами
          </p>
          <a
            href="#rsvp"
            className="inline-flex items-center justify-center w-full md:w-[511px] h-[68px] px-6 bg-[var(--c-olive)] text-[var(--c-nav-mobile)] rounded-full text-ui text-[16px] transition-colors hover:bg-[var(--c-olive-hover)]"
          >
            RSVP
          </a>
        </div>
      </div>
    </section>
  );
}
