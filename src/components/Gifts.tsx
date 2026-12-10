import { weddingConfig } from '@/content/wedding';
import Image from 'next/image';

export default function Gifts() {
  const { title, text } = weddingConfig.gifts;

  return (
    <section className="py-16 md:py-24 px-8">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid lg:grid-cols-[1fr,488px] gap-8 lg:gap-12 items-center">
          <div className="text-center max-w-[650px] mx-auto lg:ml-[5%]">
            <h2 className="font-body text-[clamp(24px,3vw,29px)] mb-6 md:mb-8">
              {title}
            </h2>
            <div className="space-y-1">
              {text.map((line, index) => (
                <p key={index} className="font-body text-[clamp(18px,2vw,27px)] leading-[1.5]">
                  {line}
                </p>
              ))}
            </div>
          </div>

          <div className="flex justify-center lg:justify-end mt-8 lg:mt-0">
            <div className="relative w-full max-w-[488px] aspect-[488/650]">
              <Image
                src="/images/lilies.png"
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
