import { weddingConfig } from '@/content/wedding';

export default function Footer() {
  return (
    <footer className="bg-[color:var(--c-beige)] py-24 mt-32">
      <div className="max-w-[1280px] mx-auto px-8 text-center">
        <p className="font-body text-[clamp(14px,1.5vw,16px)] text-[color:var(--c-footer-text)] leading-relaxed">
          {weddingConfig.couple.displayNames}
        </p>
      </div>
    </footer>
  );
}
