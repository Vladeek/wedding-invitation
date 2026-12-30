import { weddingConfig } from '@/content/wedding';
import { withBasePath } from '@/lib/basePath';
import Image from 'next/image';
import SectionDivider from '@/components/SectionDivider';

export default function Programme() {
  const { title, items } = weddingConfig.programme;
  const [line1, line2] = title.split('\n');

  return (
    <section className="relative pt-[103px] pb-0 px-8">
      <SectionDivider />
      <div className="max-w-[1280px] mx-auto">
        <h2 className="font-display text-[clamp(36px,9.5vw,145px)] md:text-[145px] leading-[0.85] tracking-tight mb-[12.5px] md:mb-[96px] text-center text-[color:var(--c-olive)]">
          <span className="block">{line1}</span>
          <span className="block">{line2}</span>
        </h2>

        <div className="flex flex-col lg:flex-row lg:gap-12 items-start">
          <div className="relative max-md:pl-0 pl-[6.25%] lg:flex-1 w-full min-w-0">
            <div className="space-y-9 md:space-y-8">
              {items.map((item, index) => (
                <div key={index} className="relative">
                  {(index === 0 || index === 1 || index === 4) && (
                    <div className="absolute -left-12 top-2 w-8 hidden lg:flex flex-col items-center text-[color:var(--c-olive)] opacity-40">
                      <div className="text-5xl leading-none font-serif">&ldquo;</div>
                      <div className="w-[3px] h-24 bg-[color:var(--c-olive)] mt-1"></div>
                    </div>
                  )}
                  <div className="text-center max-w-[696px] mx-auto">
                    {index === 4 ? (
                      <>
                        <p className="font-body-bold text-[18px] md:text-[26px] leading-[1.35] md:leading-[34px] text-[color:var(--c-olive)]">
                          {item.time}
                        </p>
                        <p className="font-body-bold text-[18px] md:text-[26px] leading-[1.35] md:leading-[34px]">
                          {item.titleFr}
                        </p>
                      </>
                    ) : (
                      <p className="font-body-bold text-[18px] md:text-[26px] leading-[1.35] md:leading-[34px]">
                        <span className="text-[color:var(--c-olive)]">{item.time}</span>
                        {' | '}
                        {item.titleFr}
                      </p>
                    )}
                    <p className="font-body-italic text-[19px] md:text-[27px] leading-[1.35] md:leading-[34px] mt-1">
                      {item.descriptionRu.split('\n').map((line, i) => (
                        <span key={i}>
                          {line}
                          {i < item.descriptionRu.split('\n').length - 1 && (
                            <>
                              <br className="hidden md:inline" />
                              <span className="md:hidden"> </span>
                            </>
                          )}
                        </span>
                      ))}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 lg:mt-0 w-full min-w-0 lg:w-auto lg:flex-shrink-0">
            <div className="relative w-full aspect-[416/626] lg:w-[416px] lg:h-[626px] lg:aspect-auto">
              <Image
                src={withBasePath('/images/programme-photo.png')}
                alt="Table setting"
                fill
                sizes="(max-width: 1024px) 100vw, 416px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
