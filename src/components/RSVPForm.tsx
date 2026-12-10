'use client';

import { useState, FormEvent, useEffect, useRef } from 'react';
import { weddingConfig } from '@/content/wedding';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error' | 'not-configured';

interface FormData {
  name: string;
  attending: 'yes' | 'no' | '';
  plusOne: boolean;
  plusOneName: string;
  children: string;
  dietary: string;
  transport: 'yes' | 'no' | '';
  accommodation: 'yes' | 'no' | '';
  comments: string;
}

export default function RSVPForm() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [formData, setFormData] = useState<FormData>({
    name: '',
    attending: 'yes', // Default to 'yes' to show expanded state
    plusOne: false,
    plusOneName: '',
    children: '',
    dietary: '',
    transport: '',
    accommodation: '',
    comments: '',
  });
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!weddingConfig.rsvp.submitEndpoint) {
      setStatus('not-configured');
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch(weddingConfig.rsvp.submitEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          timestamp: new Date().toISOString(),
        }),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({
          name: '',
          attending: '',
          plusOne: false,
          plusOneName: '',
          children: '',
          dietary: '',
          transport: '',
          accommodation: '',
          comments: '',
        });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('RSVP submission error:', error);
      setStatus('error');
    }
  };

  const inputClassName =
    'w-full px-6 py-4 rounded-xl border-2 border-gray-300 focus:border-[var(--c-olive)] focus:outline-none transition-colors bg-white text-body text-[16px] md:text-[18px]';
  const labelClassName = 'block text-body-medium text-[18px] md:text-[20px] mb-3';

  return (
    <section
      id="rsvp"
      ref={sectionRef}
      className="reveal py-16 md:py-24 px-6 bg-gray-50"
    >
      {/* Centered container */}
      <div className="max-w-[800px] mx-auto">
        <h2 className="text-display text-center text-[28px] md:text-[36px] lg:text-[40px] mb-16 tracking-[-0.03em]">
          {weddingConfig.rsvp.title}
        </h2>

        {status === 'success' && (
          <div className="mb-8 p-6 bg-green-50 border-2 border-green-200 rounded-lg text-center">
            <p className="text-body text-green-800 text-[18px]">
              {weddingConfig.rsvp.successMessage}
            </p>
          </div>
        )}

        {status === 'not-configured' && (
          <div className="mb-8 p-6 bg-gray-200 border-2 border-gray-300 rounded-lg text-center">
            <p className="text-body text-gray-600 text-[18px]">
              {weddingConfig.rsvp.notConfiguredMessage}
            </p>
          </div>
        )}

        {status === 'error' && (
          <div className="mb-8 p-6 bg-red-50 border-2 border-red-200 rounded-lg text-center">
            <p className="text-body text-red-800 text-[18px]">
              {weddingConfig.rsvp.errorMessage}
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 md:p-12 shadow-lg space-y-8">
          {/* Name */}
          <div>
            <label htmlFor="name" className={labelClassName}>
              Имя и фамилия *
            </label>
            <input
              type="text"
              id="name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={inputClassName}
              placeholder="Иван Иванов"
            />
          </div>

          {/* Attending */}
          <div>
            <label className={labelClassName}>Присутствие *</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="attending"
                  value="yes"
                  checked={formData.attending === 'yes'}
                  onChange={(e) =>
                    setFormData({ ...formData, attending: e.target.value as 'yes' })
                  }
                  className="w-5 h-5"
                />
                <span className="text-body text-[16px]">Приду</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="attending"
                  value="no"
                  checked={formData.attending === 'no'}
                  onChange={(e) =>
                    setFormData({ ...formData, attending: e.target.value as 'no' })
                  }
                  className="w-5 h-5"
                />
                <span className="text-body text-[16px]">Не смогу</span>
              </label>
            </div>
          </div>

          {/* Conditional fields - only show if attending */}
          {formData.attending === 'yes' && (
            <>
              {/* Plus One */}
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.plusOne}
                    onChange={(e) =>
                      setFormData({ ...formData, plusOne: e.target.checked })
                    }
                    className="w-5 h-5"
                  />
                  <span className={labelClassName}>Приду с +1</span>
                </label>
              </div>

              {/* Plus One Name - conditional */}
              {formData.plusOne && (
                <div>
                  <label htmlFor="plusOneName" className={labelClassName}>
                    Имя +1
                  </label>
                  <input
                    type="text"
                    id="plusOneName"
                    value={formData.plusOneName}
                    onChange={(e) =>
                      setFormData({ ...formData, plusOneName: e.target.value })
                    }
                    className={inputClassName}
                    placeholder="Имя гостя"
                  />
                </div>
              )}

              {/* Children */}
              <div>
                <label htmlFor="children" className={labelClassName}>
                  Дети (имена и возраст)
                </label>
                <input
                  type="text"
                  id="children"
                  value={formData.children}
                  onChange={(e) =>
                    setFormData({ ...formData, children: e.target.value })
                  }
                  className={inputClassName}
                  placeholder="Например: Маша 5 лет, Петя 8 лет"
                />
              </div>

              {/* Dietary */}
              <div>
                <label htmlFor="dietary" className={labelClassName}>
                  Меню / Аллергии
                </label>
                <textarea
                  id="dietary"
                  rows={3}
                  value={formData.dietary}
                  onChange={(e) =>
                    setFormData({ ...formData, dietary: e.target.value })
                  }
                  className={inputClassName + ' resize-none'}
                  placeholder="Особые пожелания по меню или аллергии"
                />
              </div>

              {/* Transport */}
              <div>
                <label className={labelClassName}>Нужен ли трансфер?</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="transport"
                      value="yes"
                      checked={formData.transport === 'yes'}
                      onChange={(e) =>
                        setFormData({ ...formData, transport: e.target.value as 'yes' })
                      }
                      className="w-5 h-5"
                    />
                    <span className="text-body text-[16px]">Да</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="transport"
                      value="no"
                      checked={formData.transport === 'no'}
                      onChange={(e) =>
                        setFormData({ ...formData, transport: e.target.value as 'no' })
                      }
                      className="w-5 h-5"
                    />
                    <span className="text-body text-[16px]">Нет</span>
                  </label>
                </div>
              </div>

              {/* Accommodation */}
              <div>
                <label className={labelClassName}>Нужна ли ночёвка?</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="accommodation"
                      value="yes"
                      checked={formData.accommodation === 'yes'}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          accommodation: e.target.value as 'yes',
                        })
                      }
                      className="w-5 h-5"
                    />
                    <span className="text-body text-[16px]">Да</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="accommodation"
                      value="no"
                      checked={formData.accommodation === 'no'}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          accommodation: e.target.value as 'no',
                        })
                      }
                      className="w-5 h-5"
                    />
                    <span className="text-body text-[16px]">Нет</span>
                  </label>
                </div>
              </div>

              {/* Comments */}
              <div>
                <label htmlFor="comments" className={labelClassName}>
                  Комментарий
                </label>
                <textarea
                  id="comments"
                  rows={4}
                  value={formData.comments}
                  onChange={(e) =>
                    setFormData({ ...formData, comments: e.target.value })
                  }
                  className={inputClassName + ' resize-none'}
                  placeholder="Любые дополнительные пожелания или вопросы"
                />
              </div>
            </>
          )}

          {/* Submit button */}
          <div className="flex justify-center pt-4">
            <button
              type="submit"
              disabled={status === 'submitting' || !formData.attending}
              className="w-full md:w-auto min-w-[280px] h-[68px] px-12 bg-[var(--c-olive)] text-[var(--c-nav-mobile)] rounded-full text-ui text-[14px] md:text-[16px] transition-colors hover:bg-[var(--c-olive-hover)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'submitting' ? 'Отправка...' : 'Отправить'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
