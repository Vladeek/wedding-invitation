'use client';

import { weddingConfig } from '@/content/wedding';

export default function InfoCards() {
  // Filter out schedule items that are placeholders, or show them with "Время уточняется"
  const scheduleItems = weddingConfig.schedule.map((item) => ({
    label: item.title,
    value: item.time || 'Время уточняется',
  }));

  const venueInfo = [
    { label: 'Дата', value: weddingConfig.date.full },
    { label: 'Место', value: `${weddingConfig.venue.name}, ${weddingConfig.venue.country}` },
  ];

  const dressCodeInfo = [
    { label: 'Дресс-код', value: weddingConfig.dressCode.descriptionPlaceholder ? 'Уточняется' : weddingConfig.dressCode.description },
  ];

  return (
    <section className="py-6 px-6 md:px-32 md:py-12">
      {/* Image divider - rounded photo */}
      <div className="mb-6 md:mb-12 max-w-[1020px] mx-auto">
        <div
          className="h-[400px] md:h-[555px] rounded-[var(--radius-card)] bg-cover bg-center"
          style={{
            backgroundImage: 'url(/placeholder-photos/home-card-rsvp-and-details-image-divider-stone-roof.jpg)',
          }}
        />
      </div>

      {/* Two info cards side by side on desktop, stacked on mobile */}
      <div className="max-w-[1020px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1: Date, Venue, Schedule */}
        <div className="reveal bg-[var(--c-card)] rounded-[var(--radius-card)] p-16 md:py-16 md:px-12 flex flex-col items-center justify-center gap-12 text-center min-h-[400px] md:min-h-[600px]">
          {[...venueInfo, ...scheduleItems].map((item, index) => (
            <div key={index} className="flex flex-col gap-2">
              <div className="text-body-medium text-[22px] md:text-[24px] tracking-[-0.01em]">
                {item.label}
              </div>
              <div className="text-body text-[26px] md:text-[28px] tracking-[-0.01em] leading-[1.2]">
                {item.value}
              </div>
            </div>
          ))}
        </div>

        {/* Card 2: Dress code */}
        <div className="reveal bg-[var(--c-card)] rounded-[var(--radius-card)] p-16 md:py-16 md:px-12 flex flex-col items-center justify-center gap-12 text-center min-h-[400px] md:min-h-[600px]">
          {dressCodeInfo.map((item, index) => (
            <div key={index} className="flex flex-col gap-2">
              <div className="text-body-medium text-[22px] md:text-[24px] tracking-[-0.01em]">
                {item.label}
              </div>
              <div className="text-body text-[26px] md:text-[28px] tracking-[-0.01em] leading-[1.2]">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
