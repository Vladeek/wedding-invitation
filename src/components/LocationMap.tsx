'use client';

import { weddingConfig, getMapUrl } from '@/content/wedding';

export default function LocationMap() {
  const mapUrl = getMapUrl();

  return (
    <section className="py-12 md:py-24 px-6 md:px-32">
      {/* Travel header - full-bleed photo with centered title */}
      <div
        className="relative h-[400px] md:h-[747px] flex items-center justify-center mb-12 md:mb-24 -mx-6 md:-mx-32 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/placeholder-photos/details-travel-header-green-hills.jpg)',
        }}
      >
        {/* Black overlay 30% */}
        <div
          className="absolute inset-0"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.30)' }}
        />
        
        <h2 className="relative z-10 text-white text-body text-[28px] md:text-[32px] uppercase tracking-[0em] leading-[1.2]">
          {weddingConfig.travel.title}
        </h2>
      </div>

      {/* Map embed or styled placeholder */}
      <div className="max-w-[1022px] mx-auto mb-12 md:mb-24">
        {mapUrl ? (
          <iframe
            src={mapUrl}
            className="w-full h-[400px] md:h-[500px] rounded-[var(--radius-card)] border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Карта местоположения"
          />
        ) : (
          // Placeholder card when coordinates are missing
          <div className="w-full h-[400px] md:h-[500px] rounded-[var(--radius-card)] bg-[var(--c-card)] flex flex-col items-center justify-center gap-6 p-8 text-center">
            <div className="text-body text-[24px] md:text-[28px] leading-[1.2]">
              {weddingConfig.venue.name}
            </div>
            <div className="text-body text-[20px] md:text-[24px] text-gray-600">
              {weddingConfig.venue.country}
            </div>
            <div className="text-body-medium text-[18px] md:text-[20px] text-gray-500 max-w-[500px]">
              Карта и точный адрес скоро добавим
            </div>
          </div>
        )}
      </div>

      {/* Travel cards - alternating text/image layout */}
      <div className="max-w-[1022px] mx-auto space-y-12 md:space-y-24">
        {weddingConfig.travel.cards.map((card, index) => {
          const isOdd = index % 2 === 0;
          
          return (
            <div
              key={index}
              className="reveal flex flex-col md:flex-row md:h-[554px] rounded-[var(--radius-card)] overflow-hidden"
            >
              {/* Text half - always on top on mobile */}
              <div
                className={`flex-1 bg-[var(--c-card)] flex items-center justify-center p-12 md:p-16 order-1 ${
                  isOdd ? 'md:order-1' : 'md:order-2'
                }`}
              >
                <div className="text-center text-body text-[22px] md:text-[28px] tracking-[-0.01em] leading-[1.2] max-w-[400px]">
                  {card.content}
                </div>
              </div>

              {/* Image half */}
              <div
                className={`flex-1 h-[300px] md:h-auto bg-cover bg-center order-2 ${
                  isOdd ? 'md:order-2' : 'md:order-1'
                }`}
                style={{
                  backgroundImage: index === 0
                    ? 'url(/placeholder-photos/details-travel-card1-dried-flowers-on-wall.jpg)'
                    : 'url(/placeholder-photos/details-travel-card2-bedroom-mirror.jpg)',
                }}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
