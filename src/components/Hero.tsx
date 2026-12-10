import { weddingConfig } from '@/content/wedding';

export default function Hero() {
  return (
    <section className="relative px-8">
      <div className="h-[322px]"></div>
      <div className="max-w-[1280px] mx-auto">
        <div className="relative">
          <h1 className="font-display text-[clamp(80px,12vw,155px)] leading-[0.95] tracking-tight mb-20">
            <span className="block text-[color:var(--c-olive)] text-center">VLADISLAV</span>
            <span className="block text-[color:var(--c-olive)] text-center ml-[10%]">& DARIA</span>
          </h1>
          <div className="font-display text-[clamp(32px,4vw,55px)] text-[color:var(--c-olive)] leading-none tracking-tight absolute left-[9%] bottom-0">
            {weddingConfig.date.display}
          </div>
        </div>
      </div>
    </section>
  );
}
