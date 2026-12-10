import { weddingConfig } from '@/content/wedding';

export default function Footer() {
  return (
    <footer className="bg-[color:var(--c-beige)] py-14 md:py-18 mt-10 md:mt-16">
      <div className="max-w-[1280px] mx-auto px-8 text-center">
        <p className="font-body text-[clamp(14px,1.5vw,16px)] text-[color:var(--c-footer-text)] leading-relaxed">
          {weddingConfig.couple.displayNames}
        </p>
      </div>
    </footer>
  );
}
