import { weddingConfig } from '@/content/wedding';
import { withBasePath } from '@/lib/basePath';
import Image from 'next/image';
import HeadingOrnament from '@/components/HeadingOrnament';
import CornerAccent from '@/components/CornerAccent';
import { Reveal, Stagger, StaggerItem } from '@/components/motion';

export default function Programme() {
  const { title, items } = weddingConfig.programme;
  const [line1, line2] = title.split('\n');

  return (
    <section className="relative overflow-hidden bg-[color:var(--c-ivory)] pt-[103px] pb-0 px-8">
      <CornerAccent position="bottom-left" />
      <div className="max-w-[1280px] mx-auto relative">
        <div className="mb-[12.5px] md:mb-[72px]">
          <Reveal
            as="h2"
            className="font-display text-[clamp(36px,9.5vw,145px)] md:text-[145px] leading-[0.85] tracking-tight text-center text-[color:var(--c-olive)]"
          >
            <span className="block">{line1}</span>
            <span className="block">{line2}</span>
          </Reveal>
          <HeadingOrnament className="mt-4 md:mt-6" delay={0.16} />
        </div>

        <div className="flex flex-col lg:flex-row lg:gap-12 items-start">
          <div className="lg:flex-1 w-full min-w-0">
            <Stagger
              as="ol"
              className="relative max-w-[640px] mx-auto list-none p-0 m-0"
            >
              {items.map((item, index) => {
                const isLast = index === items.length - 1;
                return (
                  <StaggerItem
                    key={index}
                    as="li"
                    className="grid grid-cols-[4.75rem_12px_minmax(0,1fr)] sm:grid-cols-[6.75rem_12px_minmax(0,1fr)] gap-x-3 sm:gap-x-5"
                  >
                    <div
                      className={`font-body-bold text-right text-[15px] sm:text-[16px] md:text-[20px] leading-[1.35] text-[color:var(--c-olive)] tabular-nums whitespace-nowrap ${
                        isLast ? 'pb-0' : 'pb-8 md:pb-10'
                      }`}
                    >
                      {item.time}
                    </div>

                    <div className="relative flex justify-center" aria-hidden="true">
                      <span className="absolute top-[0.55rem] size-[9px] rounded-full bg-[color:var(--c-olive)] shadow-[0_0_0_4px_var(--c-ivory)] z-[1]" />
                      {!isLast && (
                        <span className="absolute top-[1.1rem] bottom-[-0.35rem] w-px bg-[color:var(--c-olive)]/45" />
                      )}
                    </div>

                    <div className={isLast ? 'pb-0' : 'pb-8 md:pb-10'}>
                      <p className="font-body-bold text-[16px] md:text-[22px] leading-[1.35]">
                        {item.titleFr}
                      </p>
                      <p className="font-body-italic text-[16px] md:text-[22px] leading-[1.4] mt-1">
                        {item.descriptionRu.replace(/\n+/g, ' ').replace(/[ \t]{2,}/g, ' ').trim()}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>

          <div className="mt-10 lg:mt-0 w-full min-w-0 lg:w-auto lg:flex-shrink-0">
            <Reveal
              type="image"
              className="relative w-full aspect-[416/626] lg:w-[416px] lg:h-[626px] lg:aspect-auto overflow-hidden"
            >
              <Image
                src={withBasePath('/images/programme-photo.png')}
                alt="Table setting"
                fill
                sizes="(max-width: 1024px) 100vw, 416px"
                className="object-cover"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
