/** Short centered olive rule; absolute so section padding is unchanged. */
export default function SectionDivider({
  className = 'top-10 md:top-12',
}: {
  className?: string;
}) {
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 flex justify-center ${className}`}
      aria-hidden="true"
    >
      <span className="block h-px w-20 md:w-[100px] bg-[color:var(--c-olive)] opacity-45" />
    </div>
  );
}
