'use client';

import { useState } from 'react';
import { weddingConfig } from '@/content/wedding';

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { label: 'Главная', href: '#home' },
    { label: 'Наша история', href: '#story' },
    { label: 'Детали', href: '#details' },
    { label: 'RSVP', href: '#rsvp' },
  ];

  return (
    <>
      {/* Desktop nav - fixed, dark grey @ 80%, white text */}
      <nav className="fixed top-0 left-0 right-0 z-50 hidden md:block bg-[var(--c-nav)]">
        <div className="h-[73px] px-6 md:px-12 flex items-center justify-between max-w-full">
          {/* Left: Logo + Date */}
          <div className="flex items-center gap-6 md:gap-8">
            <span className="text-display text-white text-[32px] md:text-[36px]">
              {weddingConfig.couple.monogram}
            </span>
            <span className="text-caption text-white text-[14px] tracking-[0.1em]">
              {weddingConfig.date.displayDateShort}
            </span>
          </div>

          {/* Right: Nav links - uppercase Geist */}
          <div className="flex gap-10 md:gap-16">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-ui text-white text-[14px] hover:opacity-70 transition-opacity"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile nav - light grey bg, black text, MENU button only */}
      <nav className="md:hidden fixed top-0 left-0 right-0 z-50 bg-[var(--c-nav-mobile)]">
        <div className="h-[57px] px-6 flex items-center justify-between">
          {/* Left: Logo + Date */}
          <div className="flex items-center gap-4">
            <span className="text-display text-black text-[18px]">
              {weddingConfig.couple.monogram}
            </span>
            <span className="text-caption text-black text-[12px] tracking-[0.1em]">
              {weddingConfig.date.displayDateShort}
            </span>
          </div>

          {/* Right: MENU button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-ui text-black text-[12px]"
            aria-label="Menu"
          >
            {mobileMenuOpen ? 'ЗАКРЫТЬ' : 'МЕНЮ'}
          </button>
        </div>

        {/* Mobile dropdown - slides down */}
        {mobileMenuOpen && (
          <div className="bg-[var(--c-nav-mobile)] border-t border-black/10 px-6 py-8 space-y-12">
            {links.slice(0, 3).map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-body text-[32px] text-black border-b border-black/10 pb-3 hover:opacity-70"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#rsvp"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center h-[68px] leading-[68px] bg-[var(--c-olive)] text-[var(--c-nav-mobile)] rounded-full text-ui text-[16px] hover:bg-[var(--c-olive-hover)] transition-colors"
            >
              RSVP
            </a>
          </div>
        )}
      </nav>
    </>
  );
}
