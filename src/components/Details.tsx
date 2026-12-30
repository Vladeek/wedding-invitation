import type { CSSProperties, ReactNode } from 'react';
import { weddingConfig } from '@/content/wedding';
import { withBasePath } from '@/lib/basePath';
import Image from 'next/image';
import HeadingOrnament from '@/components/HeadingOrnament';
import CornerAccent from '@/components/CornerAccent';

const dressCodePalette = [
  { bg: 'bg-[color:var(--c-dark-grey)]', stroke: false },
  { bg: 'bg-[color:var(--c-olive)]', stroke: false },
  { bg: 'bg-[color:var(--c-light-grey)]', stroke: true },
  { bg: 'bg-[color:var(--c-beige)]', stroke: true },
] as const;

function ParagraphBlock({ lines }: { lines: string[] }) {
  const paragraphs: string[][] = [];
  let current: string[] = [];

  for (const line of lines) {
    if (line === '') {
      if (current.length) {
        paragraphs.push(current);
        current = [];
      }
    } else {
      current.push(line);
    }
  }
  if (current.length) paragraphs.push(current);

  return (
    <div data-reveal>
      {paragraphs.map((para, pIndex) => (
        <p
          key={pIndex}
          className={`font-body text-[18px] md:text-[27px] leading-[1.35] md:leading-[34px] ${pIndex < paragraphs.length - 1 ? 'mb-6 md:mb-8' : ''}`}
        >
          {para.map((line, i) => (
            <span key={i}>
              {line}
              {i < para.length - 1 && (
                <>
                  <br className="hidden md:inline" />
                  <span className="md:hidden"> </span>
                </>
              )}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-7" fill="none" aria-hidden="true">
      <path
        d="M8 2v3M16 2v3M3 9h18"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-7" fill="none" aria-hidden="true">
      <path
        d="M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="8" r="2" stroke="currentColor" strokeWidth="1.1" />
      <path
        d="M8.714 14h-3.71a1 1 0 0 0-.948.683l-2.004 6A1 1 0 0 0 3 22h18a1 1 0 0 0 .948-1.316l-2-6a1 1 0 0 0-.949-.684h-3.712"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-7" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.1" />
      <path
        d="M12 6v6l4 2"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InfoCard({
  label,
  children,
  icon,
  delayMs = 0,
}: {
  label: string;
  children: ReactNode;
  icon: ReactNode;
  delayMs?: number;
}) {
  return (
    <div
      className="flex flex-col items-center text-center gap-4 p-6 md:p-7 w-full border border-[color:var(--c-beige)] bg-[color:var(--c-card-fill)] rounded-sm"
      data-reveal
      style={{ '--reveal-delay': `${delayMs}ms` } as CSSProperties}
    >
      <span className="flex size-12 md:size-14 shrink-0 items-center justify-center rounded-full border border-[color:var(--c-olive)]/25 bg-[color:var(--c-olive)]/10 text-[color:var(--c-olive)]">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="font-body text-[13px] md:text-[15px] tracking-[0.14em] uppercase text-[color:var(--c-olive)]">
          {label}
        </p>
        <div className="mt-2 font-body text-[17px] md:text-[22px] leading-[1.4]">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function Details() {
  const { title, venue, dressCode } = weddingConfig.details;
  const startTime = weddingConfig.programme.items[0]?.time ?? '14:00';

  return (
    <section className="relative overflow-hidden bg-[color:var(--c-section-alt)] pt-16 md:pt-20 pb-24 px-8">
      <CornerAccent position="top-right" />
      <div className="max-w-[1280px] mx-auto relative">
        <div className="mb-10 md:mb-14">
          <h2
            className="font-display text-[clamp(42px,11vw,140px)] md:text-[140px] leading-none tracking-tight text-center md:text-right text-[color:var(--c-olive)]"
            data-reveal
          >
            {title}
          </h2>
          <HeadingOrnament className="mt-4 md:mt-6 md:justify-end md:pr-[8%]" style={{ '--reveal-delay': '160ms' } as CSSProperties} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 mb-16 md:mb-24">
          <InfoCard label="Дата" icon={<CalendarIcon />} delayMs={0}>
            <p className="font-body-bold">{weddingConfig.date.display}</p>
          </InfoCard>
          <InfoCard label="Место" icon={<MapPinIcon />} delayMs={100}>
            <p className="font-body-bold">Экоусадьба «Малиновка»</p>
            <p className="font-body text-[15px] md:text-[17px] mt-1 opacity-90">
              д. Малиновка, Логойский район
            </p>
          </InfoCard>
          <InfoCard label="Время" icon={<ClockIcon />} delayMs={200}>
            <p className="font-body-bold">
              Начало торжества
              <br />
              {startTime}
            </p>
          </InfoCard>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-16 mb-20 md:mb-[120px] items-center">
          <div className="text-center max-w-[550px] mx-auto">
            <h3
              className="font-body-bold italic text-[18px] md:text-[27px] leading-[1.35] md:leading-[34px] mb-6 md:mb-8"
              data-reveal
            >
              {venue.title}
            </h3>
            <ParagraphBlock lines={venue.lines} />
          </div>

          <div className="flex justify-center items-center">
            <div className="relative w-full max-w-[260px] md:max-w-[402px] aspect-[402/289] overflow-hidden" data-reveal="image">
              <Image
                src={withBasePath('/images/malinovka-logo.png')}
                alt="Malinovka Event Hall"
                fill
                sizes="(max-width: 768px) 260px, 402px"
                className="object-contain"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8 md:gap-16 items-center">
          <div className="flex w-full md:w-auto justify-center md:justify-start md:pl-[9%] order-2 md:order-1 md:flex-shrink-0">
            <div className="relative w-full max-w-[326px] md:w-[319px] md:max-w-[319px] aspect-[319/566] overflow-hidden" data-reveal="image">
              <Image
                src={withBasePath('/images/fabric-collage.png')}
                alt="Dress code colors"
                fill
                sizes="(max-width: 768px) 326px, 319px"
                className="object-contain"
              />
            </div>
          </div>

          <div className="text-center w-full max-w-[650px] md:max-w-[640px] mx-auto md:mx-0 md:flex-1 order-1 md:order-2">
            <div className="mb-4 md:mb-6" data-reveal>
              <p className="font-body-bold text-[18px] md:text-[27px] leading-[1.35] md:leading-[34px]">
                {dressCode.title}
              </p>
              <p className="font-body-bold text-[18px] md:text-[27px] leading-[1.35] md:leading-[34px]">
                {dressCode.subtitle}
              </p>
            </div>
            <ParagraphBlock lines={dressCode.text} />
            <div
              className="mt-6 md:mt-8 flex justify-center items-center gap-3 md:gap-4"
              aria-label="Dress code palette"
            >
              {dressCodePalette.map((swatch, index) => (
                <span
                  key={index}
                  className={`inline-block size-7 md:size-10 shrink-0 rounded-full ${swatch.bg} ${
                    swatch.stroke
                      ? 'border border-[color:var(--c-dark-grey)]'
                      : ''
                  }`}
                  data-reveal="pop"
                  style={{ '--reveal-delay': `${index * 90}ms` } as CSSProperties}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
