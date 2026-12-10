import { weddingConfig } from '@/content/wedding';

export default function Greeting() {
  const { lines, boldLine } = weddingConfig.greeting;

  return (
    <section className="py-24 px-8">
      <div className="max-w-2xl mx-auto text-center">
        {lines.map((line, index) => (
          <p
            key={index}
            className={`text-[clamp(18px,2vw,27px)] leading-relaxed mb-4 ${
              index === boldLine ? 'font-body-bold' : 'font-body'
            }`}
          >
            {line}
          </p>
        ))}
      </div>
    </section>
  );
}
