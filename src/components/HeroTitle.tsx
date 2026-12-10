'use client';

import { weddingConfig } from '@/content/wedding';

export default function HeroTitle() {
  return (
    <header
      id="home"
      className="pt-[120px] md:pt-[150px] pb-12 md:pb-16 px-6 flex items-center justify-center min-h-[217px] md:min-h-[278px] lg:min-h-[337px] bg-white"
    >
      <h1 className="text-display text-center whitespace-nowrap text-[42px] md:text-[94px] lg:text-[144px] leading-[1.17] tracking-[-0.03em]">
        {weddingConfig.couple.displayNames}
      </h1>
    </header>
  );
}
