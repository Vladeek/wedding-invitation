'use client';

import { useState, useEffect } from 'react';
import { getWeddingDateTime } from '@/content/wedding';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const calculateTimeLeft = (): TimeLeft => {
  const difference = +getWeddingDateTime() - +new Date();

  if (difference > 0) {
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }

  return { days: 0, hours: 0, minutes: 0, seconds: 0 };
};

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Mark as mounted to trigger re-render with client time
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);

    // Update countdown every second
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!mounted) {
    return (
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-[1020px] mx-auto text-center">
          <h2 className="text-display text-[24px] md:text-[32px] leading-[1.1] tracking-[-0.03em] mb-12">
            До свадьбы осталось
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {['Дней', 'Часов', 'Минут', 'Секунд'].map((label) => (
              <div key={label} className="flex flex-col items-center">
                <div className="text-[48px] md:text-[64px] lg:text-[80px] font-light text-[var(--c-olive)] leading-none">
                  00
                </div>
                <div className="text-ui text-sm mt-4">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 md:py-24 px-6">
      <div className="max-w-[1020px] mx-auto text-center">
        <h2 className="text-display text-[24px] md:text-[32px] leading-[1.1] tracking-[-0.03em] mb-12">
          До свадьбы осталось
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          <TimeUnit value={timeLeft.days} label="Дней" />
          <TimeUnit value={timeLeft.hours} label="Часов" />
          <TimeUnit value={timeLeft.minutes} label="Минут" />
          <TimeUnit value={timeLeft.seconds} label="Секунд" />
        </div>
      </div>
    </section>
  );
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="text-[48px] md:text-[64px] lg:text-[80px] font-light text-[var(--c-olive)] leading-none tabular-nums">
        {String(value).padStart(2, '0')}
      </div>
      <div className="text-ui text-sm mt-4">{label}</div>
    </div>
  );
}
