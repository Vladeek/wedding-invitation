import { weddingConfig } from '@/content/wedding';

export default function Greeting() {
  const { lines } = weddingConfig.greeting;

  return (
    <section className="pt-[102px] pb-0 px-8">
      <div className="max-w-[1280px] mx-auto">
        <div className="max-w-[650px] mx-auto text-center">
          <p className="text-[18px] leading-[1.35] font-body mb-6">
            {lines[0]}
          </p>
          <p className="text-[18px] leading-[1.35] font-body-bold mb-6">
            {lines[1]}
          </p>
          <p className="text-[18px] leading-[1.35] font-body">
            {lines[2]}
            <br className="hidden md:inline" />
            <span className="md:hidden"> </span>
            {lines[3]}
            <br className="hidden md:inline" />
            <span className="md:hidden"> </span>
            {lines[4]}
          </p>
        </div>
      </div>
    </section>
  );
}
