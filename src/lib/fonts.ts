import { Bellefair, EB_Garamond } from 'next/font/google';

export const bellefair = Bellefair({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
});

export const ebGaramond = EB_Garamond({
  weight: ['400', '600'],
  style: ['normal', 'italic'],
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-body',
});

export const fontsClassName = [
  bellefair.variable,
  ebGaramond.variable,
].join(' ');
