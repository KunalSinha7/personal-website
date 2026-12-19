import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import Image from 'next/image';
import type { ReactNode } from 'react';
import '../styles/globals.css';
import { Footer } from '@/components/footer';
import { SiteHeader } from '@/components/site-header';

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
  title: {
    template: '%s | Kunal Sinha',
    default: 'Kunal Sinha',
  },
  description:
    'Personal website of Kunal Sinha — software developer, tech enthusiast, and team lead at CarGurus in Boston.',
};

interface RootLayoutProps {
  readonly children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="icon" href="/favicon.svg" sizes="any" />
      </head>
      <body className="bg-[#060a13] font-sans text-[#faf8f4] antialiased">
        <div className="pointer-events-none fixed inset-0 z-0">
          <Image
            src="/images/bg2.webp"
            alt=""
            fill
            sizes="100vw"
            className="scale-[1.03] object-cover object-center opacity-50 blur-[2px]"
            preload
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
