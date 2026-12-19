import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import Image from 'next/image';
import type { ReactNode } from 'react';
import '../styles/globals.css';
import { Footer } from '@/components/footer';
import { SiteHeader } from '@/components/site-header';
import stadiumBg from '@/public/images/bg2.webp';
import {
  buildPersonJsonLd,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from '@/lib/site';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: `%s | ${SITE_NAME}`,
    default: SITE_NAME,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@sinhaRMA',
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
};

const PERSON_JSON_LD = JSON.stringify(buildPersonJsonLd()).replace(/</g, '\\u003c');

interface RootLayoutProps {
  readonly children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="icon" href="/favicon.svg" sizes="any" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: PERSON_JSON_LD }}
        />
      </head>
      <body className="bg-[#060a13] font-sans text-[#faf8f4] antialiased">
        <div className="pointer-events-none fixed inset-0 z-0">
          <Image
            src={stadiumBg}
            alt=""
            fill
            sizes="100vw"
            quality={55}
            placeholder="blur"
            className="scale-[1.03] object-cover object-center opacity-50 blur-[2px]"
          />
          <div className="a11y-stadium-scrim absolute inset-0" />
        </div>

        <div className="relative z-10 flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex grow flex-col">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
