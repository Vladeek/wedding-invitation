import { weddingConfig } from '@/content/wedding';

export default function Hero() {
  return (
    <section className="relative px-8">
      <div className="h-[311px] hidden md:block"></div>
      <div className="h-16 md:hidden"></div>
      <div className="max-w-[1280px] mx-auto">
        <div className="relative pb-40">
          <h1 className="font-display text-[150px] leading-none tracking-tight">
            <span className="block text-[color:var(--c-olive)] text-right pr-[12.5%]">VLADISLAV</span>
            <span className="block text-[color:var(--c-olive)] text-right pr-[12.5%] mt-[19px]">& DARIA</span>
          </h1>
          <div className="font-display text-[52px] text-[color:var(--c-olive)] leading-none tracking-tight absolute left-[9.4%] top-[266px]">
            {weddingConfig.date.display}
          </div>
        </div>
      </div>
    </section>
  );
}
