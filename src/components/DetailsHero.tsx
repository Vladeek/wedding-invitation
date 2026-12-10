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

      {/* Black overlay 40% */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.40)' }}
      />

      {/* Title - centered white text, larger size */}
      <h1 className="relative z-10 text-white text-hero text-[40px] md:text-[50px] font-normal leading-[1.2] text-center px-6">
        Детали дня
      </h1>
    </section>
  );
}
