import { weddingConfig } from '@/content/wedding';

export default function Hero() {
  return (
    <section className="relative px-8">
      <div className="h-[220px] hidden md:block"></div>
      <div className="h-12 md:hidden"></div>
      <div className="max-w-[1280px] mx-auto">
        <div className="relative pb-12 md:pb-16">
          <h1 className="font-display text-[clamp(60px,12vw,155px)] leading-[0.95] tracking-tight mb-4 md:mb-12">
            <span className="block text-[color:var(--c-olive)] text-center">VLADISLAV</span>
            <span className="block text-[color:var(--c-olive)] text-center md:ml-[10%]">& DARIA</span>
          </h1>
          <div className="font-display text-[clamp(28px,4vw,55px)] text-[color:var(--c-olive)] leading-none tracking-tight text-center md:text-left md:absolute md:left-[9%] md:bottom-0">
            {weddingConfig.date.display}
          </div>
        </div>
      </div>
    </section>
  );
}
