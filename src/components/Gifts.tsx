import { weddingConfig } from '@/content/wedding';
import Image from 'next/image';

export default function Gifts() {
  const { title, text } = weddingConfig.gifts;

  return (
    <section className="py-16 md:py-16 px-8">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:gap-12 lg:items-start">
          <div className="text-center max-w-[650px] mx-auto lg:ml-[5%] lg:flex-1 mb-8 lg:mb-0">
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

          <div className="lg:flex-shrink-0 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[300px] lg:w-[488px] aspect-[488/650]">
              <Image
                src="/images/lilies.png"
                alt="White lilies"
                fill
                sizes="(max-width: 1024px) 300px, 488px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
