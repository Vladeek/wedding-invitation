/**
 * Font configuration
 * 
 * ВАЖНО / IMPORTANT:
 * - Оригинальный шаблон использует Aboreto и Marcellus, но они НЕ поддерживают кириллицу
 * - Original template uses Aboreto and Marcellus, but they DON'T support Cyrillic
 * 
 * Выбранные замены для русского текста / Chosen Cyrillic-capable substitutes:
 * - Forum (вместо Aboreto) — элегантный засечный шрифт с капителью / elegant serif with capitals
 * - Cormorant (вместо Marcellus) — классический засечный / classic serif
 * - EB Garamond — поддерживает кириллицу (основной текст) / supports Cyrillic (body text)
 * - Cormorant Garamond — поддерживает кириллицу / supports Cyrillic
 * - Geist — поддерживает кириллицу (навигация, кнопки) / supports Cyrillic (nav, buttons)
 */

import { 
  Forum,
  Cormorant, 
  EB_Garamond,
  Cormorant_Garamond,
  Geist
} from 'next/font/google';

/**
 * Display font для заголовков / Display font for headings
 * Замена Aboreto → Forum (с кириллицей)
 */
export const forum = Forum({
  weight: '400',
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-display',
});

/**
 * Hero titles font
 * Замена Marcellus → Cormorant (с кириллицей)
 */
export const cormorant = Cormorant({
  weight: ['400', '500', '600'],
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-hero',
});

/**
 * Body text font
 * EB Garamond поддерживает кириллицу
 */
export const ebGaramond = EB_Garamond({
  weight: ['400', '500'],
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-body',
});

/**
 * Caption font
 * Cormorant Garamond поддерживает кириллицу
 */
export const cormorantGaramond = Cormorant_Garamond({
  weight: ['400', '500'],
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-caption',
});

/**
 * UI font (навигация, кнопки)
 * Geist поддерживает кириллицу
 */
export const geist = Geist({
  weight: ['400', '500'],
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-ui',
});

/**
 * Combined className для применения всех шрифтов
 * Combined className to apply all fonts
 */
export const fontsClassName = [
  forum.variable,
  cormorant.variable,
  ebGaramond.variable,
  cormorantGaramond.variable,
  geist.variable,
].join(' ');
