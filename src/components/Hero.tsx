import { weddingConfig } from '@/content/wedding';

export default function Hero() {
  return (
    <section className="relative px-8">
      <div className="h-[258px] hidden md:block"></div>
      <div className="h-16 md:hidden"></div>
      <div className="max-w-[1280px] mx-auto">
        <div className="relative pb-20 md:pb-24">
          <h1 className="font-display text-[clamp(60px,12vw,155px)] leading-[0.9] tracking-tight">
            <span className="block text-[color:var(--c-olive)] text-right md:pr-[29%]">VLADISLAV</span>
            <span className="block text-[color:var(--c-olive)] text-right md:pr-[29%]">& DARIA</span>
          </h1>
          <div className="font-display text-[clamp(28px,4vw,55px)] text-[color:var(--c-olive)] leading-none tracking-tight text-center md:text-left md:absolute md:left-[7.4%] md:bottom-[88px]">
            {weddingConfig.date.display}
          </div>
        </div>
      </div>
    </section>
  );
}
