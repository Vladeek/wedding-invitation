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
    attending: '',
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

  return (
    <section
      id="rsvp"
      ref={sectionRef}
      className="reveal py-16 md:py-24 px-6 md:px-12 bg-white"
    >
      <div className="max-w-[800px] mx-auto">
        <h2 className="text-display text-center text-[28px] md:text-[36px] leading-[1.1] tracking-[-0.03em] mb-4">
          {weddingConfig.rsvp.title}
        </h2>
        <p className="text-body text-center text-[18px] md:text-[20px] leading-[1.4] mb-12 opacity-80">
          Пожалуйста, подтвердите ваше присутствие до [ДАТА PLACEHOLDER]
        </p>

        {status === 'not-configured' && (
          <div className="bg-[var(--c-beige)] rounded-[var(--radius-card)] p-8 text-center">
            <p className="text-body text-[18px] md:text-[20px] leading-[1.4]">
              {weddingConfig.rsvp.notConfiguredMessage}
            </p>
            {weddingConfig.contacts.contactsPlaceholder && (
              <p className="mt-4 text-sm opacity-70">
                [PLACEHOLDER: контакты — {weddingConfig.contacts.email}]
              </p>
            )}
          </div>
        )}

        {status === 'success' && (
          <div className="bg-green-50 border-2 border-green-200 rounded-[var(--radius-card)] p-8 text-center">
            <p className="text-body text-green-800 text-[18px] md:text-[20px] leading-[1.4]">
              {weddingConfig.rsvp.successMessage}
            </p>
          </div>
        )}

        {status === 'error' && (
          <div className="bg-red-50 border-2 border-red-200 rounded-[var(--radius-card)] p-8 text-center mb-8">
            <p className="text-body text-red-800 text-[18px] md:text-[20px] leading-[1.4]">
              {weddingConfig.rsvp.errorMessage}
            </p>
          </div>
        )}

        {(status === 'idle' || status === 'submitting' || status === 'error') && (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-body-medium text-[16px] md:text-[18px] mb-2">
                Имя и фамилия *
              </label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-[16px] md:text-[18px] focus:border-[var(--c-olive)] focus:outline-none transition-colors"
                disabled={status === 'submitting'}
              />
            </div>

            {/* Attending */}
            <div>
              <label className="block text-body-medium text-[16px] md:text-[18px] mb-3">
                Присутствие *
              </label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="attending"
                    value="yes"
                    required
                    checked={formData.attending === 'yes'}
                    onChange={() => setFormData({ ...formData, attending: 'yes' })}
                    disabled={status === 'submitting'}
                    className="w-5 h-5 text-[var(--c-olive)] focus:ring-[var(--c-olive)]"
                  />
                  <span className="text-body text-[16px] md:text-[18px]">Приду</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="attending"
                    value="no"
                    required
                    checked={formData.attending === 'no'}
                    onChange={() => setFormData({ ...formData, attending: 'no' })}
                    disabled={status === 'submitting'}
                    className="w-5 h-5 text-[var(--c-olive)] focus:ring-[var(--c-olive)]"
                  />
                  <span className="text-body text-[16px] md:text-[18px]">Не смогу</span>
                </label>
              </div>
            </div>

            {formData.attending === 'yes' && (
              <>
                {/* Plus One */}
                <div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.plusOne}
                      onChange={(e) => setFormData({ ...formData, plusOne: e.target.checked })}
                      disabled={status === 'submitting'}
                      className="w-5 h-5 text-[var(--c-olive)] rounded focus:ring-[var(--c-olive)]"
                    />
                    <span className="text-body-medium text-[16px] md:text-[18px]">
                      Приду с +1
                    </span>
                  </label>
                  {formData.plusOne && (
                    <input
                      type="text"
                      placeholder="Имя и фамилия гостя"
                      value={formData.plusOneName}
                      onChange={(e) => setFormData({ ...formData, plusOneName: e.target.value })}
                      className="w-full mt-3 px-4 py-3 border-2 border-gray-300 rounded-lg text-[16px] md:text-[18px] focus:border-[var(--c-olive)] focus:outline-none transition-colors"
                      disabled={status === 'submitting'}
                    />
                  )}
                </div>

                {/* Children */}
                <div>
                  <label htmlFor="children" className="block text-body-medium text-[16px] md:text-[18px] mb-2">
                    Дети (количество и возраст)
                  </label>
                  <input
                    type="text"
                    id="children"
                    placeholder="Например: 2 (5 и 8 лет)"
                    value={formData.children}
                    onChange={(e) => setFormData({ ...formData, children: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-[16px] md:text-[18px] focus:border-[var(--c-olive)] focus:outline-none transition-colors"
                    disabled={status === 'submitting'}
                  />
                </div>

                {/* Dietary */}
                <div>
                  <label htmlFor="dietary" className="block text-body-medium text-[16px] md:text-[18px] mb-2">
                    Предпочтения в меню / аллергии
                  </label>
                  <textarea
                    id="dietary"
                    rows={3}
                    value={formData.dietary}
                    onChange={(e) => setFormData({ ...formData, dietary: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-[16px] md:text-[18px] focus:border-[var(--c-olive)] focus:outline-none transition-colors resize-none"
                    disabled={status === 'submitting'}
                  />
                </div>

                {/* Transport */}
                <div>
                  <label className="block text-body-medium text-[16px] md:text-[18px] mb-3">
                    Нужен ли трансфер?
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="transport"
                        value="yes"
                        checked={formData.transport === 'yes'}
                        onChange={() => setFormData({ ...formData, transport: 'yes' })}
                        disabled={status === 'submitting'}
                        className="w-5 h-5 text-[var(--c-olive)] focus:ring-[var(--c-olive)]"
                      />
                      <span className="text-body text-[16px] md:text-[18px]">Да</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="transport"
                        value="no"
                        checked={formData.transport === 'no'}
                        onChange={() => setFormData({ ...formData, transport: 'no' })}
                        disabled={status === 'submitting'}
                        className="w-5 h-5 text-[var(--c-olive)] focus:ring-[var(--c-olive)]"
                      />
                      <span className="text-body text-[16px] md:text-[18px]">Нет</span>
                    </label>
                  </div>
                </div>

                {/* Accommodation */}
                <div>
                  <label className="block text-body-medium text-[16px] md:text-[18px] mb-3">
                    Нужна ли ночевка?
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="accommodation"
                        value="yes"
                        checked={formData.accommodation === 'yes'}
                        onChange={() => setFormData({ ...formData, accommodation: 'yes' })}
                        disabled={status === 'submitting'}
                        className="w-5 h-5 text-[var(--c-olive)] focus:ring-[var(--c-olive)]"
                      />
                      <span className="text-body text-[16px] md:text-[18px]">Да</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="accommodation"
                        value="no"
                        checked={formData.accommodation === 'no'}
                        onChange={() => setFormData({ ...formData, accommodation: 'no' })}
                        disabled={status === 'submitting'}
                        className="w-5 h-5 text-[var(--c-olive)] focus:ring-[var(--c-olive)]"
                      />
                      <span className="text-body text-[16px] md:text-[18px]">Нет</span>
                    </label>
                  </div>
                </div>

                {/* Comments */}
                <div>
                  <label htmlFor="comments" className="block text-body-medium text-[16px] md:text-[18px] mb-2">
                    Комментарий
                  </label>
                  <textarea
                    id="comments"
                    rows={4}
                    value={formData.comments}
                    onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg text-[16px] md:text-[18px] focus:border-[var(--c-olive)] focus:outline-none transition-colors resize-none"
                    disabled={status === 'submitting'}
                  />
                </div>
              </>
            )}

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full md:w-auto md:min-w-[300px] h-[68px] px-8 bg-[var(--c-olive)] text-[var(--c-nav-mobile)] rounded-full text-ui text-base transition-colors hover:bg-[var(--c-olive-hover)] disabled:opacity-50 disabled:cursor-not-allowed mx-auto block"
              >
                {status === 'submitting' ? 'Отправка...' : 'Отправить'}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
