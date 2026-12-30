/** Soft watercolor-like leaf accent for section corners. */
export default function CornerAccent({
  position = 'bottom-left',
  className = '',
}: {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}) {
  const positionClass = {
    'top-left': 'top-0 left-0 -translate-x-1/4 -translate-y-1/4',
    'top-right': 'top-0 right-0 translate-x-1/4 -translate-y-1/4 scale-x-[-1]',
    'bottom-left': 'bottom-0 left-0 -translate-x-1/4 translate-y-1/4',
    'bottom-right': 'bottom-0 right-0 translate-x-1/4 translate-y-1/4 scale-x-[-1]',
  }[position];

  return (
    <svg
      className={`pointer-events-none absolute ${positionClass} w-36 md:w-52 h-auto text-[color:var(--c-olive)] opacity-[0.12] ${className}`}
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M28 132c18-28 42-52 78-70"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <ellipse cx="48" cy="108" rx="10" ry="16" transform="rotate(-50 48 108)" fill="currentColor" opacity="0.55" />
      <ellipse cx="68" cy="90" rx="11" ry="17" transform="rotate(-40 68 90)" fill="currentColor" opacity="0.45" />
      <ellipse cx="88" cy="74" rx="10" ry="15" transform="rotate(-30 88 74)" fill="currentColor" opacity="0.4" />
      <ellipse cx="106" cy="60" rx="9" ry="14" transform="rotate(-22 106 60)" fill="currentColor" opacity="0.35" />
      <ellipse cx="58" cy="118" rx="8" ry="13" transform="rotate(-58 58 118)" fill="currentColor" opacity="0.35" />
      <ellipse cx="78" cy="98" rx="8" ry="12" transform="rotate(-48 78 98)" fill="currentColor" opacity="0.3" />
    </svg>
  );
}
