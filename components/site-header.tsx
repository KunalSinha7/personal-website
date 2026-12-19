'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

interface NavItem {
  readonly href: string;
  readonly index: string;
  readonly label: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { href: '/', index: '01', label: 'Home' },
  { href: '/work', index: '02', label: 'Work' },
  { href: '/education', index: '03', label: 'Education' },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-white/15 bg-[#060a13]/75 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3.5 text-xs sm:gap-4 sm:px-6">
        <Link
          href="/"
          className="whitespace-nowrap font-mono font-semibold uppercase tracking-[0.14em] text-white no-underline transition-colors hover:text-[#faf8f4] sm:tracking-[0.2em]"
        >
          Kunal Sinha
        </Link>

        <nav
          aria-label="Primary"
          className="flex items-center gap-3.5 font-mono uppercase tracking-wider sm:gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'whitespace-nowrap no-underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70',
                  isActive
                    ? 'text-white underline underline-offset-8 decoration-white'
                    : 'text-[#c8c4bc] hover:text-white'
                )}
              >
                <span className="hidden sm:inline">{item.index}</span>{' '}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <span className="hidden whitespace-nowrap font-mono text-[#d8d5ce] sm:inline">
          BOS · 42.36° N
        </span>
      </div>
    </header>
  );
}
