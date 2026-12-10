'use client';

import { weddingConfig } from '@/content/wedding';

export default function HeroImage() {
  return (
    <section className="relative w-full h-[480px] md:h-[660px] flex items-center justify-center overflow-hidden">
      {/* Background photo - full bleed */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/placeholder-photos/home-hero-wildflowers.jpg)',
        }}
      />
      
      {/* Black overlay 10% */}
      <div 
        className="absolute inset-0" 
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.10)' }} 
      />

      {/* Centered white text overlay */}
      <div className="relative z-10 max-w-[335px] md:max-w-[500px] px-6 text-center">
        <p className="text-white text-[26px] md:text-[32px] leading-[1.2] animate-reveal font-body">
          {weddingConfig.invitation.text}
        </p>
        <div className="mt-8 md:mt-12 text-white text-[26px] md:text-[32px] leading-[1.2] space-y-1">
          <p>{weddingConfig.date.full}</p>
          <p>{weddingConfig.venue.name},</p>
          <p>{weddingConfig.venue.country}</p>
        </div>
      </div>
    </section>
  );
}
