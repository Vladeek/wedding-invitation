import { weddingConfig } from '@/content/wedding';

export default function Greeting() {
  const { lines, boldLine } = weddingConfig.greeting;

  return (
    <section className="py-12 md:py-20 px-8">
      <div className="max-w-[1280px] mx-auto">
        <div className="max-w-[600px] mx-auto text-center space-y-2 md:space-y-4">
          {lines.map((line, index) => (
            <p
              key={index}
              className={`text-[clamp(18px,2vw,27px)] leading-[1.5] ${
                index === boldLine ? 'font-body-bold' : 'font-body'
              }`}
            >
              {line}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
