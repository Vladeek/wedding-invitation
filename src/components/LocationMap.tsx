'use client';

import { useEffect, useRef } from 'react';
import { weddingConfig, getMapUrl } from '@/content/wedding';

export default function LocationMap() {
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
    <>
      {/* Travel Header */}
      <section className="relative h-[400px] md:h-[747px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(/placeholder-photos/details-travel-header-green-hills.jpg)',
          }}
        />
        <div className="absolute inset-0 bg-black/30" />
        <h2 className="relative z-10 text-body text-white text-[28px] md:text-[32px] uppercase leading-[1.2]">
          {weddingConfig.travel.title}
        </h2>
      </section>

      {/* Map & Travel Info */}
      <section ref={sectionRef} className="py-12 md:py-24 px-6 md:px-32">
        <div className="max-w-[1022px] mx-auto space-y-12 md:space-y-24">
          {/* Map Embed */}
          <div className="reveal rounded-[var(--radius-card)] overflow-hidden">
            <div className="w-full h-[400px] md:h-[500px] bg-gray-200 relative">
              {weddingConfig.venue.coordinatesPlaceholder ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <svg
                    className="w-16 h-16 mb-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <p className="text-gray-600 text-lg font-medium mb-2">
                    {weddingConfig.venue.name}
                  </p>
                  <p className="text-gray-500 text-sm">
                    PLACEHOLDER: Координаты и адрес для карты<br />
                    {weddingConfig.venue.country}
                  </p>
                </div>
              ) : (
                <iframe
                  src={getMapUrl()}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Карта: ${weddingConfig.venue.name}`}
                />
              )}
            </div>
          </div>

          {/* Travel Cards */}
          {weddingConfig.travel.cards.map((card, index) => (
            <div
              key={index}
              className={`reveal grid grid-cols-1 md:grid-cols-2 rounded-[var(--radius-card)] overflow-hidden min-h-[400px] md:min-h-[554px] ${
                index % 2 === 0 ? '' : 'md:grid-flow-dense'
              }`}
            >
              {/* Text */}
              <div
                className={`bg-[var(--c-card)] flex items-center justify-center p-8 md:p-16 ${
                  index % 2 === 0 ? 'md:col-start-1' : 'md:col-start-2'
                }`}
              >
                <div className="max-w-[400px] text-center">
                  <h3 className="text-body-medium text-[24px] md:text-[28px] mb-6">
                    {card.title}
                  </h3>
                  <p className="text-body text-[20px] md:text-[24px] lg:text-[28px] leading-[1.2] tracking-[-0.01em]">
                    {card.content}
                    {card.contentPlaceholder && (
                      <span className="block mt-4 text-xs opacity-50">[PLACEHOLDER]</span>
                    )}
                  </p>
                </div>
              </div>

              {/* Image */}
              <div
                className={`bg-cover bg-center min-h-[300px] md:min-h-full ${
                  index % 2 === 0 ? 'md:col-start-2' : 'md:col-start-1'
                }`}
                style={{
                  backgroundImage: `url(/placeholder-photos/${
                    index === 0
                      ? 'details-travel-card1-dried-flowers-on-wall.jpg'
                      : 'details-travel-card2-bedroom-mirror.jpg'
                  })`,
                }}
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
