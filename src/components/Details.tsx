import { weddingConfig } from '@/content/wedding';
import Image from 'next/image';

export default function Details() {
  const { title, venue, dressCode } = weddingConfig.details;

  return (
    <section className="pt-32 pb-24 px-8">
      <div className="max-w-[1280px] mx-auto">
        <h2 className="font-display text-[clamp(48px,12vw,105px)] leading-none tracking-tight text-center md:text-right mb-8 md:mb-16 max-w-[750px] md:ml-auto">
          {title}
        </h2>

        <div className="grid md:grid-cols-2 gap-8 md:gap-16 mb-20 md:mb-32 items-center">
          <div className="text-center max-w-[550px] mx-auto">
            <h3 className="font-body-bold italic text-[clamp(18px,2vw,27px)] mb-6 md:mb-8">
              {venue.title}
            </h3>
            <div className="space-y-1">
              {venue.lines.map((line, index) => (
                <p key={index} className="font-body text-[clamp(18px,2vw,27px)] leading-[1.5]">
                  {line}
                </p>
              ))}
            </div>
          </div>

          <div className="flex justify-center items-center">
            <div className="relative w-full max-w-[402px] aspect-[402/289]">
              <Image
                src="/images/malinovka-logo.png"
                alt="Malinovka Event Hall"
                fill
                sizes="(max-width: 768px) 100vw, 402px"
                className="object-contain"
              />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <div className="flex justify-center md:justify-start md:pl-[9%] order-2 md:order-1">
            <div className="relative w-full max-w-[319px] aspect-[319/566]">
              <Image
                src="/images/fabric-collage.png"
                alt="Dress code colors"
                fill
                sizes="(max-width: 768px) 100vw, 319px"
                className="object-contain"
              />
            </div>
          </div>

          <div className="text-center max-w-[600px] mx-auto md:mr-0 order-1 md:order-2">
            <div className="mb-4 md:mb-6">
              <p className="font-body-bold text-[clamp(18px,2vw,27px)] leading-[1.5]">
                {dressCode.title}
              </p>
              <p className="font-body-bold text-[clamp(18px,2vw,27px)] leading-[1.5]">
                {dressCode.subtitle}
              </p>
            </div>
            <div className="space-y-1">
              {dressCode.text.map((line, index) => (
                <p key={index} className="font-body text-[clamp(18px,2vw,27px)] leading-[1.5]">
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
