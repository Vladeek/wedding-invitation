'use client';

import { useEffect, useRef } from 'react';

interface Card {
  id: string;
  label: string;
  image: string;
  overlay: number; // 0.1, 0.2, 0.3, 0.2
}

const cards: Card[] = [
  {
    id: 'story',
    label: 'Наша история',
    image: '/placeholder-photos/home-card-our-story-hands.jpg',
    overlay: 0.1,
  },
  {
    id: 'details',
    label: 'Детали',
    image: '/placeholder-photos/home-card-the-details-pear-plate.jpg',
    overlay: 0.2,
  },
  {
    id: 'rsvp',
    label: 'RSVP',
    image: '/placeholder-photos/home-card-rsvp-and-details-image-divider-stone-roof.jpg',
    overlay: 0.3,
  },
  {
    id: 'registry',
    label: 'Список желаний',
    image: '/placeholder-photos/home-card-registry-flower-on-linen.jpg',
    overlay: 0.2,
  },
];

export default function LinkCards() {
  const cardsRef = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, observerOptions);

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 73;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-12 px-6 md:px-0 flex flex-wrap justify-center gap-6">
      {cards.map((card, index) => (
        <a
          key={card.id}
          ref={(el) => {
            cardsRef.current[index] = el;
          }}
          href={`#${card.id}`}
          onClick={(e) => {
            e.preventDefault();
            scrollToSection(card.id);
          }}
          className="reveal relative w-[320px] h-[320px] md:w-[300px] md:h-[400px] lg:w-[500px] lg:h-[600px] rounded-[var(--radius-card)] overflow-hidden group cursor-pointer flex items-center justify-center"
          style={{
            backgroundImage: `url(${card.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Overlay with specific opacity per card */}
          <div
            className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-80"
            style={{ backgroundColor: `rgba(0, 0, 0, ${card.overlay})` }}
          />

          {/* Centered white label - uppercase */}
          <span className="relative z-10 text-white text-[28px] md:text-[32px] uppercase leading-tight text-center px-8">
            {card.label}
          </span>
        </a>
      ))}
    </section>
  );
}
