import { Reveal } from '@/components/motion';

export default function Footer() {
  return (
    <Reveal as="footer" className="bg-[color:var(--c-beige)] py-24 md:py-[92px] mt-0 mb-0">
      <div className="max-w-[1280px] mx-auto px-8 text-center">
        <p className="font-body text-[15px] md:text-[17px] text-[color:var(--c-footer-text)] leading-[1.6]">
          Vladislav<br />& Daria
        </p>
      </div>
    </Reveal>
  );
}
