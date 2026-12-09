'use client';

export default function DetailsHero() {
  return (
    <section
      id="details"
      className="relative h-[480px] md:h-[720px] flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/placeholder-photos/details-hero-cottage-garden-layer2.jpg)',
        }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Title */}
      <h2 className="relative z-10 text-hero text-white text-[40px] md:text-[50px] leading-[1.2]">
        Детали дня
      </h2>
    </section>
  );
}
