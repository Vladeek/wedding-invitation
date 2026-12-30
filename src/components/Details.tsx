import { weddingConfig } from '@/content/wedding';
import { withBasePath } from '@/lib/basePath';
import Image from 'next/image';
import SectionDivider from '@/components/SectionDivider';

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
    <div>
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

export default function Details() {
  const { title, venue, dressCode } = weddingConfig.details;

  return (
    <section className="relative pt-12 md:pt-[34px] pb-24 px-8">
      <SectionDivider className="top-4 md:top-3.5" />
      <div className="max-w-[1280px] mx-auto">
        <h2 className="font-display text-[clamp(42px,11vw,140px)] md:text-[140px] leading-none tracking-tight text-center md:text-right mb-8 md:mb-[68px] text-[color:var(--c-olive)]">
          {title}
        </h2>

        <div className="grid md:grid-cols-2 gap-8 md:gap-16 mb-20 md:mb-[303px] items-center">
          <div className="text-center max-w-[550px] mx-auto">
            <h3 className="font-body-bold italic text-[18px] md:text-[27px] leading-[1.35] md:leading-[34px] mb-6 md:mb-8">
              {venue.title}
            </h3>
            <ParagraphBlock lines={venue.lines} />
          </div>

          <div className="flex justify-center items-center">
            <div className="relative w-full max-w-[260px] md:max-w-[402px] aspect-[402/289]">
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
            <div className="relative w-full max-w-[326px] md:w-[319px] md:max-w-[319px] aspect-[319/566]">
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
            <div className="mb-4 md:mb-6">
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
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
