import { Reveal } from '@/components/motion';

export default function HeadingOrnament({
  className = '',
  delay = 0,
  onMount = false,
}: {
  className?: string;
  delay?: number;
  onMount?: boolean;
}) {
  return (
    <Reveal
      type="ornament"
      delay={delay}
      onMount={onMount}
      className={`flex items-center justify-center gap-3 md:gap-4 ${className}`}
      aria-hidden="true"
    >
      <span className="hidden h-px w-12 md:w-16 bg-gradient-to-r from-transparent to-[color:var(--c-olive)]/50 sm:block" />
      <svg
        className="h-7 w-[88px] md:h-8 md:w-[100px] shrink-0 text-[color:var(--c-olive)] opacity-70"
        viewBox="0 0 100 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M50 14c-6-1-12-5-18-8M50 14c6-1 12-5 18-8M50 14c-7 1-14 4-20 9M50 14c7 1 14 4 20 9"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <ellipse cx="32" cy="6.5" rx="3.2" ry="4.5" transform="rotate(-35 32 6.5)" stroke="currentColor" strokeWidth="1" />
        <ellipse cx="68" cy="6.5" rx="3.2" ry="4.5" transform="rotate(35 68 6.5)" stroke="currentColor" strokeWidth="1" />
        <ellipse cx="28" cy="22" rx="3" ry="4.2" transform="rotate(40 28 22)" stroke="currentColor" strokeWidth="1" />
        <ellipse cx="72" cy="22" rx="3" ry="4.2" transform="rotate(-40 72 22)" stroke="currentColor" strokeWidth="1" />
        <ellipse cx="42" cy="10" rx="2.4" ry="3.4" transform="rotate(-20 42 10)" stroke="currentColor" strokeWidth="1" />
        <ellipse cx="58" cy="10" rx="2.4" ry="3.4" transform="rotate(20 58 10)" stroke="currentColor" strokeWidth="1" />
        <circle cx="50" cy="14" r="1.6" fill="currentColor" />
      </svg>
      <span className="hidden h-px w-12 md:w-16 bg-gradient-to-l from-transparent to-[color:var(--c-olive)]/50 sm:block" />
    </Reveal>
  );
}
