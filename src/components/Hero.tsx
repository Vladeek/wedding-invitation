import { weddingConfig } from '@/content/wedding';

export default function Hero() {
  return (
    <section className="pt-80 pb-32 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="relative">
          <h1 className="font-display text-[clamp(80px,12vw,155px)] leading-none tracking-tight text-center mb-8">
            <span className="block text-[color:var(--c-olive)]">VLADISLAV</span>
            <span className="block text-[color:var(--c-olive)]">& DARIA</span>
          </h1>
          <div className="text-[clamp(32px,4vw,55px)] font-display text-[color:var(--c-olive)] leading-none tracking-tight absolute left-0 bottom-0 translate-y-1/2">
            {weddingConfig.date.display}
          </div>
        </div>
      </div>
    </section>
  );
}
