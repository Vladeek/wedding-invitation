'use client';

import { weddingConfig } from '@/content/wedding';

export default function HeroImage() {
  return (
    <section className="relative h-[480px] md:h-[660px] flex items-center justify-center overflow-hidden">
      {/* Background Image with parallax placeholder */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/placeholder-photos/home-hero-wildflowers.jpg)',
        }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/10" />

      {/* Hero Text */}
      <div className="relative z-10 max-w-[335px] md:max-w-[500px] px-6 text-center">
        <p className="text-white text-[26px] md:text-[32px] leading-[1.2] animate-reveal">
          {weddingConfig.invitation.text}
          {weddingConfig.invitation.textPlaceholder && (
            <span className="block mt-4 text-xs opacity-50">[DRAFT PLACEHOLDER]</span>
          )}
        </p>
        <div className="mt-8 md:mt-12 space-y-2">
          <p className="text-white text-[26px] md:text-[32px] leading-[1.2]">
            {weddingConfig.date.weekday}, {weddingConfig.date.displayDate}
          </p>
          <p className="text-white text-[26px] md:text-[32px] leading-[1.2]">
            {weddingConfig.venue.name}
          </p>
          <p className="text-white text-[26px] md:text-[32px] leading-[1.2]">
            {weddingConfig.venue.country}
          </p>
        </div>
      </div>
    </section>
  );
}
