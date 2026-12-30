import type { Metadata } from "next";
import Script from "next/script";
import { fontsClassName } from "@/lib/fonts";
import { weddingConfig } from "@/content/wedding";
import RevealObserver from "@/components/RevealObserver";
import "./globals.css";

export const metadata: Metadata = {
  title: weddingConfig.meta.title,
  description: weddingConfig.meta.description,
  openGraph: {
    title: weddingConfig.meta.title,
    description: weddingConfig.meta.description,
    locale: 'ru_RU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: weddingConfig.meta.title,
    description: weddingConfig.meta.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={fontsClassName} suppressHydrationWarning>
      <body>
        <Script
          id="enable-js-reveal"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `if('IntersectionObserver'in window)document.documentElement.classList.add('js-reveal');`,
          }}
        />
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}
