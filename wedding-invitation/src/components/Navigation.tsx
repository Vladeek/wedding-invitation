'use client';

import { useState, useEffect } from 'react';
import { weddingConfig } from '@/content/wedding';

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 73; // Nav height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setMobileMenuOpen(false);
    }
  };

  const navItems = [
    { id: 'home', label: 'Главная' },
    { id: 'story', label: 'Наша история' },
    { id: 'details', label: 'Детали' },
    { id: 'rsvp', label: 'RSVP' },
  ];

  return (
    <>
      {/* Desktop & Tablet Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 hidden md:block ${
          isScrolled ? 'bg-[var(--c-nav)] backdrop-blur-sm' : 'bg-[var(--c-nav)]'
        }`}
      >
        <div className="h-[73px] px-6 md:px-12 flex items-center justify-between">
          {/* Left: Monogram + Date */}
          <div className="flex items-center gap-6 md:gap-8">
            <div className="text-white text-xl md:text-2xl font-serif">
              {weddingConfig.couple.monogram}
            </div>
            <span className="text-caption text-white text-sm tracking-[0.1em]">
              {weddingConfig.date.displayDateShort}
            </span>
          </div>

          {/* Right: Nav Links */}
          <div className="flex gap-10 md:gap-16">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-ui text-white text-sm hover:opacity-80 transition-opacity"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 md:hidden bg-[var(--c-nav-mobile)]">
        <div className="h-[57px] px-6 flex items-center justify-between">
          {/* Left: Monogram + Date */}
          <div className="flex items-center gap-4">
            <div className="text-black text-lg font-serif">
              {weddingConfig.couple.monogram}
            </div>
            <span className="text-caption text-black text-xs tracking-[0.1em]">
              {weddingConfig.date.displayDateShort}
            </span>
          </div>

          {/* Right: Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-ui text-black text-sm"
            aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? 'Закрыть' : 'Меню'}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        <div
          className={`absolute top-[57px] left-0 right-0 bg-[var(--c-nav-mobile)] overflow-hidden transition-all duration-300 ease-out-cubic ${
            mobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-6 py-8 flex flex-col gap-12">
            {navItems.slice(0, 3).map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-left text-body text-black text-[32px] leading-tight border-b border-black/10 pb-3 hover:opacity-70 transition-opacity"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('rsvp')}
              className="inline-flex items-center justify-center h-[68px] px-6 bg-[var(--c-olive)] text-[var(--c-nav-mobile)] rounded-full text-ui text-base transition-colors hover:bg-[var(--c-olive-hover)]"
            >
              RSVP
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
