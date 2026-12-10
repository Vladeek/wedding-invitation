import { weddingConfig } from '@/content/wedding';

export default function Hero() {
  return (
    <section className="relative px-4 md:px-8">
      <div className="h-[311px] hidden md:block"></div>
      <div className="h-16 md:hidden"></div>
      <div className="max-w-[1280px] mx-auto">
        <div className="relative pb-20 md:pb-48">
          <h1 className="font-display text-[52px] md:text-[150px] leading-none tracking-tight text-center md:text-right">
            <span className="block text-[color:var(--c-olive)] md:pr-[12.5%]">VLADISLAV</span>
            <span className="block text-[color:var(--c-olive)] md:pr-[12.5%] mt-2 md:mt-[19px]">&nbsp;DARIA</span>
          </h1>
          <div className="font-display text-[28px] md:text-[52px] text-[color:var(--c-olive)] leading-none tracking-tight text-center md:text-left mt-6 md:mt-0 md:absolute md:left-[9.4%] md:top-[266px]">
            {weddingConfig.date.display}
          </div>
        </div>
      </div>
    </section>
  );
}
