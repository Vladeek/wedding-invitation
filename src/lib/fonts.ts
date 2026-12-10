/**
 * Font configuration for the wedding invitation
 * Based on the owner's mockup design
 */

import { Bellefair, EB_Garamond } from 'next/font/google';

/**
 * Display font for titles (Bellefair)
 * Thin, elegant serif with high contrast and small flared terminals
 * Matches the mockup's display typography
 * Note: Bellefair doesn't support Cyrillic, using Latin subset only
 */
export const bellefair = Bellefair({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
});

/**
 * Body text font (EB Garamond)
 * Regular, italic, and weight 600
 */
export const ebGaramond = EB_Garamond({
  weight: ['400', '600'],
  style: ['normal', 'italic'],
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-body',
});

/**
 * Combined className to apply all fonts
 */
export const fontsClassName = [
  bellefair.variable,
  ebGaramond.variable,
].join(' ');
