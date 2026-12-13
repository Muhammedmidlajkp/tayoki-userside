import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ShopProvider } from '@/components/ShopProvider';
import { Suspense } from 'react';
import { QuerySync } from '@/lib/query';
import { SITE_URL, asset } from '@/lib/format';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL + '/'),
  title: { default: 'TAYOKI — Knitted T-shirts and knit polos', template: '%s — TAYOKI' },
  description: 'Jacquard knit tees and knit polos for warm days. Floral and leopard jacquards, striped polos and colour-block knits. Free shipping across India over ₹999.',
  openGraph: {
    type: 'website',
    siteName: 'TAYOKI',
    locale: 'en_IN',
    images: [{ url: asset('/images/og-image.jpg'), width: 1200, height: 630, alt: 'TAYOKI knitted T-shirts' }],
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: asset('/images/brand/logo-240.png') },
  alternates: { canonical: './' },
};

export const viewport: Viewport = { themeColor: '#f3f0e8', width: 'device-width', initialScale: 1 };

const FONTS = [
  { family: 'Bodoni Moda', file: 'bodoni-moda-opsz.woff2', weight: '400 900', style: 'normal', preload: true },
  { family: 'Bodoni Moda', file: 'bodoni-moda-opsz-italic.woff2', weight: '400 900', style: 'italic', preload: false },
  { family: 'Switzer', file: 'switzer-400.woff2', weight: '400', style: 'normal', preload: true },
  { family: 'Switzer', file: 'switzer-500.woff2', weight: '500', style: 'normal', preload: false },
  { family: 'Switzer', file: 'switzer-600.woff2', weight: '600', style: 'normal', preload: false },
  { family: 'Anton', file: 'anton-400.woff2', weight: '400', style: 'normal', preload: false }, // preloaded by the home hero only
];
const fontCss = FONTS.map(
  (f) => `@font-face{font-family:'${f.family}';src:url('${asset('/fonts/' + f.file)}') format('woff2');font-weight:${f.weight};font-style:${f.style};font-display:swap}`
).join('');

const org = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'TAYOKI',
  url: SITE_URL + '/',
  logo: SITE_URL + '/images/brand/logo-480.png',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        {FONTS.filter((f) => f.preload).map((f) => (
          <link key={f.file} rel="preload" href={asset('/fonts/' + f.file)} as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
        <style dangerouslySetInnerHTML={{ __html: fontCss }} />
      </head>
      <body>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <ShopProvider />
        <Suspense>
          <QuerySync />
        </Suspense>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      </body>
    </html>
  );
}
