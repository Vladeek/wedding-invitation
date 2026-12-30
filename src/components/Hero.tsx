import { weddingConfig } from '@/content/wedding';
import HeadingOrnament from '@/components/HeadingOrnament';
import CornerAccent from '@/components/CornerAccent';
import { Stagger, StaggerItem } from '@/components/motion';

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-8 bg-[color:var(--c-ivory)]">
      <CornerAccent position="top-right" />
      <div className="h-[311px] hidden md:block"></div>
      <div className="h-16 md:hidden"></div>
      <div className="max-w-[1280px] mx-auto relative">
        <div className="relative pb-12 md:pb-28">
          <Stagger onMount stagger={0.14}>
            <h1 className="font-display text-[clamp(40px,12vw,150px)] md:text-[150px] leading-none tracking-tight text-center md:text-right">
              <StaggerItem
                as="span"
                className="block text-[color:var(--c-olive)] md:pr-[12.5%]"
              >
                VLADISLAV
              </StaggerItem>
              <StaggerItem
                as="span"
                className="block text-[color:var(--c-olive)] md:pr-[12.5%] md:mt-[19px]"
              >
                &amp;&nbsp;DARIA
              </StaggerItem>
            </h1>
            <StaggerItem
              className="font-display text-[28px] md:text-[52px] text-[color:var(--c-olive)] leading-none tracking-tight text-center md:absolute md:left-[9.4%] md:top-[266px] mt-4 md:mt-0"
            >
              {weddingConfig.date.display}
            </StaggerItem>
          </Stagger>
          <div className="mt-8 md:mt-10 md:absolute md:left-1/2 md:-translate-x-1/2 md:bottom-8">
            <HeadingOrnament onMount delay={0.48} />
          </div>
        </div>
      </div>
    </section>
  );
}
