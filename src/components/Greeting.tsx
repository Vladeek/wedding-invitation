import { weddingConfig } from '@/content/wedding';

export default function Greeting() {
  const { lines } = weddingConfig.greeting;

  return (
    <section className="pt-[102px] pb-0 px-8">
      <div className="max-w-[1280px] mx-auto">
        <div className="max-w-[680px] mx-auto text-center">
          <p className="text-[18px] md:text-[28px] leading-[1.35] md:leading-[37px] font-body mb-6 md:mb-[31px]">
            {lines[0]}
          </p>
          <p className="text-[18px] md:text-[28px] leading-[1.35] md:leading-[37px] font-body-bold mb-6 md:mb-[31px]">
            {lines[1]}
          </p>
          <p className="text-[18px] md:text-[28px] leading-[1.35] md:leading-[37px] font-body">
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
