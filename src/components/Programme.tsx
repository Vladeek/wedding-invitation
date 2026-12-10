import { weddingConfig } from '@/content/wedding';
import Image from 'next/image';

export default function Programme() {
  const { title, items } = weddingConfig.programme;
  const [line1, line2] = title.split('\n');

  return (
    <section className="py-24 px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display text-[clamp(80px,10vw,150px)] leading-none tracking-tight text-center mb-24">
          <span className="block">{line1}</span>
          <span className="block">{line2}</span>
        </h2>

        <div className="grid lg:grid-cols-[1fr,416px] gap-12 items-start">
          <div className="relative">
            <div className="space-y-10">
              {items.map((item, index) => (
                <div key={index} className="relative">
                  {(index === 0 || index === 1 || index === 4) && (
                    <div className="absolute -left-12 top-0 w-8 flex flex-col items-center text-[color:var(--c-quote)]">
                      <div className="text-4xl leading-none">&ldquo;</div>
                      <div className="w-0.5 h-24 bg-[color:var(--c-quote)] mt-1"></div>
                    </div>
                  )}
                  <div className="text-center max-w-xl mx-auto">
                    <p className="font-body-italic text-[clamp(18px,2vw,27px)] leading-[1.4] mb-2">
                      <span className="font-body-bold">{item.time}</span>
                      {' | '}
                      {item.titleFr}
                    </p>
                    <p className="font-body-italic text-[clamp(18px,2vw,27px)] leading-[1.4] whitespace-pre-line">
                      {item.descriptionRu}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:sticky lg:top-8">
            <div className="relative aspect-[416/626] w-full max-w-[416px] mx-auto">
              <Image
                src="/images/programme-photo.png"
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
