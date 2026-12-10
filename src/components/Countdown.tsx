'use client';

import { useEffect, useState } from 'react';
import { getWeddingDateTime } from '@/content/wedding';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = (): TimeLeft => {
      const difference = getWeddingDateTime().getTime() - new Date().getTime();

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

    // Initial calculation
    setTimeLeft(calculateTimeLeft());

    // Update every second
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { value: timeLeft.days, label: 'дней' },
    { value: timeLeft.hours, label: 'часов' },
    { value: timeLeft.minutes, label: 'минут' },
    { value: timeLeft.seconds, label: 'секунд' },
  ];

  return (
    <section className="py-12 px-6">
      <div className="max-w-[1020px] mx-auto">
        <h2 className="text-display text-center text-[28px] md:text-[32px] mb-8 md:mb-12 tracking-[-0.03em]">
          До свадьбы осталось
        </h2>

        {/* 4 numbers in a single centered row */}
        <div className="flex justify-center items-center gap-6 md:gap-12">
          {timeUnits.map((unit, index) => (
            <div key={index} className="flex flex-col items-center gap-2">
              {/* Number */}
              <div className="text-display text-[40px] md:text-[62px] lg:text-[80px] tabular-nums leading-none">
                {unit.value.toString().padStart(2, '0')}
              </div>
              {/* Label underneath */}
              <div className="text-caption text-[14px] md:text-[16px] uppercase tracking-[0.1em] text-gray-600">
                {unit.label}
              </div>
            </div>
          ))}
        </div>

        <p className="text-body text-center text-[18px] md:text-[20px] mt-8 md:mt-12 text-gray-500">
          Подтвердите, пожалуйста, ваше присутствие до {'{DATA PLACEHOLDER}'}
        </p>
      </div>
    </section>
  );
}
