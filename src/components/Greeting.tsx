import { weddingConfig } from '@/content/wedding';
import CornerAccent from '@/components/CornerAccent';
import { Reveal } from '@/components/motion';

export default function Greeting() {
  const { lines } = weddingConfig.greeting;

  return (
    <section className="relative overflow-hidden bg-[color:var(--c-section-alt)] pt-[102px] pb-16 md:pb-20 px-8">
      <CornerAccent position="top-left" />
      <div className="max-w-[1280px] mx-auto relative">
        <div className="max-w-[680px] mx-auto text-center">
          <Reveal
            as="p"
            className="text-[18px] md:text-[28px] leading-[1.35] md:leading-[37px] font-body mb-6 md:mb-[31px]"
          >
            {lines[0]}
          </Reveal>
          <Reveal
            as="p"
            delay={0.1}
            className="text-[18px] md:text-[28px] leading-[1.35] md:leading-[37px] font-body-bold mb-6 md:mb-[31px]"
          >
            {lines[1]}
          </Reveal>
          <Reveal
            as="p"
            delay={0.2}
            className="text-[18px] md:text-[28px] leading-[1.35] md:leading-[37px] font-body"
          >
            {lines[2]}
            <br className="hidden md:inline" />
            <span className="md:hidden"> </span>
            {lines[3]}
            <br className="hidden md:inline" />
            <span className="md:hidden"> </span>
            {lines[4]}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
