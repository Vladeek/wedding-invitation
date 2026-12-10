import { weddingConfig } from '@/content/wedding';
import Image from 'next/image';

export default function Programme() {
  const { title, items } = weddingConfig.programme;
  const [line1, line2] = title.split('\n');

  return (
    <section className="py-16 md:py-24 px-8">
      <div className="max-w-[1280px] mx-auto">
        <h2 className="font-display text-[clamp(50px,10vw,150px)] leading-[1.05] tracking-tight mb-12 md:mb-24 text-left md:pl-[9%]">
          <span className="block">{line1}</span>
          <span className="block md:ml-[10%]">{line2}</span>
        </h2>

        <div className="grid lg:grid-cols-[1fr,416px] gap-8 lg:gap-12 items-start">
          <div className="relative md:pl-[9%]">
            <div className="space-y-8 md:space-y-10">
              {items.map((item, index) => (
                <div key={index} className="relative">
                  {(index === 0 || index === 1 || index === 4) && (
                    <div className="absolute -left-12 top-0 w-8 hidden lg:flex flex-col items-center text-[color:var(--c-quote)]">
                      <div className="text-4xl leading-none">&ldquo;</div>
                      <div className="w-0.5 h-24 bg-[color:var(--c-quote)] mt-1"></div>
                    </div>
                  )}
                  <div className="text-center max-w-[696px]">
                    <p className="font-body-italic text-[clamp(18px,2vw,27px)] leading-[1.5]">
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

          <div className="hidden lg:block">
            <div className="relative aspect-[416/626] w-[416px]">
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
