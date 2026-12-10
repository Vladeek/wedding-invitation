/**
 * Font configuration for the wedding invitation
 * Based on the owner's mockup design
 */

import { Forum, EB_Garamond } from 'next/font/google';

/**
 * Display font for titles (Forum)
 */
export const forum = Forum({
  weight: '400',
  subsets: ['latin', 'cyrillic'],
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
  forum.variable,
  ebGaramond.variable,
].join(' ');
