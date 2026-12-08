import { weddingConfig } from '@/content/wedding';

export default function Footer() {
  return (
    <footer className="bg-[var(--c-beige)] h-[303px] flex flex-col items-center justify-center gap-6 text-center">
      {/* Monogram */}
      <div className="text-display text-[48px] md:text-[62px] leading-none">
        {weddingConfig.couple.monogram}
      </div>

      {/* Date */}
      <p className="text-display text-[24px] md:text-[32px] leading-[1.1] tracking-[-0.03em] uppercase">
        {weddingConfig.date.weekday},<br />
        {weddingConfig.date.displayDate}
      </p>

      {/* Optional credits */}
      <div className="mt-4 text-xs opacity-50">
        <p>© {weddingConfig.date.year} {weddingConfig.couple.displayNames}</p>
      </div>
    </footer>
  );
}
