import { weddingConfig } from '@/content/wedding';
import Image from 'next/image';

export default function Programme() {
  const { title, items } = weddingConfig.programme;
  const [line1, line2] = title.split('\n');

  return (
    <section className="pt-[78.5px] pb-20 px-8">
      <div className="max-w-[1280px] mx-auto">
        <h2 className="font-display text-[clamp(48px,12vw,105px)] leading-[1.05] tracking-tight mb-[12.5px] text-center max-w-[1100px] mx-auto">
          <span className="block">{line1}</span>
          <span className="block">{line2}</span>
        </h2>

        <div className="flex flex-col lg:flex-row lg:gap-12 items-start">
          <div className="relative pl-[6.25%] lg:flex-1">
            <div className="space-y-9">
              {items.map((item, index) => (
                <div key={index} className="relative">
                  {(index === 0 || index === 1 || index === 4) && (
                    <div className="absolute -left-12 top-2 w-8 hidden lg:flex flex-col items-center text-[color:var(--c-quote)]">
                      <div className="text-5xl leading-none font-serif">&ldquo;</div>
                      <div className="w-[3px] h-24 bg-[color:var(--c-quote)] mt-1"></div>
                    </div>
                  )}
                  <div className="text-center max-w-[696px] mx-auto">
                    <p className="font-body-italic text-[clamp(18px,2vw,28px)] leading-[1.5]">
                      <span className="font-body-bold not-italic">{item.time}</span>
                      {' | '}
                      {item.titleFr}
                    </p>
                    <p className="font-body-italic text-[clamp(18px,2vw,27px)] leading-[1.5] whitespace-pre-line mt-1">
                      {item.descriptionRu}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block lg:flex-shrink-0">
            <div className="relative w-[416px] h-[626px]">
              <Image
                src="/images/programme-photo.png"
                alt="Table setting"
                fill
                sizes="416px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
