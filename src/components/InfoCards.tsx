'use client';

import { useEffect, useRef } from 'react';
import { weddingConfig } from '@/content/wedding';

export default function InfoCards() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el) => {
              el.classList.add('is-visible');
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (cardsRef.current) {
      observer.observe(cardsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Image Divider */}
      <section className="px-6 md:px-32 pb-6">
        <div className="max-w-[1020px] mx-auto">
          <div className="reveal h-[300px] md:h-[555px] rounded-[var(--radius-card)] bg-cover bg-center"
            style={{
              backgroundImage: 'url(/placeholder-photos/home-card-rsvp-and-details-image-divider-stone-roof.jpg)',
            }}
          />
        </div>
      </section>

      {/* Info Cards */}
      <section ref={cardsRef} className="py-6 md:py-12 px-6 md:px-32">
        <div className="max-w-[1020px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Schedule */}
          <div className="reveal rounded-[var(--radius-card)] bg-[var(--c-card)] p-8 md:p-12 flex flex-col items-center justify-center gap-8 md:gap-12 text-center min-h-[400px] md:min-h-[600px]">
            <div className="space-y-8 md:space-y-12 w-full">
              <InfoItem
                label="Дата"
                value={`${weddingConfig.date.weekday}, ${weddingConfig.date.displayDate}`}
              />
              <InfoItem
                label="Место"
                value={`${weddingConfig.venue.name}, ${weddingConfig.venue.country}`}
                placeholder={weddingConfig.venue.addressPlaceholder}
              />
              {weddingConfig.schedule.map((item, index) => (
                <InfoItem
                  key={index}
                  label={item.title}
                  value={`${item.time}${item.description ? ` — ${item.description}` : ''}`}
                  placeholder={item.placeholder}
                />
              ))}
            </div>
          </div>

          {/* Card 2: Dress Code */}
          <div className="reveal rounded-[var(--radius-card)] bg-[var(--c-card)] p-8 md:p-12 flex flex-col items-center justify-center gap-8 md:gap-12 text-center min-h-[400px] md:min-h-[600px]">
            <div className="space-y-8 md:space-y-12 w-full">
              <InfoItem
                label={weddingConfig.dressCode.title}
                value={weddingConfig.dressCode.description}
                placeholder={weddingConfig.dressCode.descriptionPlaceholder}
              />
              {weddingConfig.dressCode.colors.length > 0 && (
                <div className="pt-4">
                  <div className="flex justify-center gap-4">
                    {weddingConfig.dressCode.colors.map((color, index) => (
                      <div
                        key={index}
                        className="w-12 h-12 rounded-full border-2 border-black/10"
                        style={{ backgroundColor: color }}
                        aria-label={`Рекомендуемый цвет ${index + 1}`}
                      />
                    ))}
                  </div>
                  {weddingConfig.dressCode.colorsPlaceholder && (
                    <p className="mt-2 text-xs opacity-50">[PLACEHOLDER цвета]</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function InfoItem({
  label,
  value,
  placeholder,
}: {
  label: string;
  value: string;
  placeholder?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="text-body-medium text-[22px] md:text-[24px] leading-tight tracking-[-0.01em]">
        {label}
      </div>
      <div className="text-body text-[22px] md:text-[26px] lg:text-[28px] leading-[1.2] tracking-[-0.01em]">
        {value}
        {placeholder && (
          <span className="block mt-2 text-xs opacity-50">[PLACEHOLDER]</span>
        )}
      </div>
    </div>
  );
}
