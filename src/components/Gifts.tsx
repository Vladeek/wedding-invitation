import type { CSSProperties } from 'react';
import { weddingConfig } from '@/content/wedding';
import { withBasePath } from '@/lib/basePath';
import Image from 'next/image';
import HeadingOrnament from '@/components/HeadingOrnament';
import CornerAccent from '@/components/CornerAccent';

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
    <div data-reveal style={{ '--reveal-delay': '120ms' } as CSSProperties}>
      {paragraphs.map((para, pIndex) => (
        <p
          key={pIndex}
          className={`font-body text-[18px] md:text-[26px] leading-[1.35] md:leading-[33px] ${pIndex < paragraphs.length - 1 ? 'mb-6 md:mb-8' : ''}`}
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

export default function Gifts() {
  const { title, text } = weddingConfig.gifts;

  return (
    <section className="relative overflow-hidden bg-[color:var(--c-ivory)] pt-32 md:pt-[105px] pb-24 px-8">
      <CornerAccent position="bottom-right" />
      <div className="max-w-[1280px] mx-auto relative">
        <div className="flex flex-col lg:flex-row lg:gap-12 lg:items-center">
          <div className="text-center max-w-[650px] mx-auto lg:ml-[5%] lg:flex-1 mb-8 lg:mb-0">
            <h2
              className="font-body text-[clamp(24px,3vw,29px)] md:text-[26px] leading-[1.35] md:leading-[33px] text-[color:var(--c-olive)]"
              data-reveal
            >
              {title}
            </h2>
            <HeadingOrnament className="mt-4 mb-6 md:mb-8" style={{ '--reveal-delay': '100ms' } as CSSProperties} />
            <ParagraphBlock lines={text} />
          </div>

          <div className="lg:flex-shrink-0 w-full max-w-full lg:w-[488px]">
            <div className="relative w-full aspect-[488/650] lg:w-[488px] lg:h-[650px] overflow-hidden" data-reveal="image">
              <Image
                src={withBasePath('/images/lilies.png')}
                alt="White lilies"
                fill
                sizes="(max-width: 1024px) 100vw, 488px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
