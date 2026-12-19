'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

interface NavItem {
  readonly href: string;
  readonly label: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { href: '/', label: '01 Home' },
  { href: '/work', label: '02 Work' },
  { href: '/education', label: '03 Education' },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-white/15 bg-[#060a13]/75 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-3.5 text-xs">
        <Link
          href="/"
          className="font-mono font-semibold uppercase tracking-[0.2em] text-white no-underline transition-colors hover:text-[#faf8f4]"
        >
          Kunal Sinha
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-5 sm:gap-6 font-mono uppercase tracking-wider">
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
                  'no-underline transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70',
                  isActive
                    ? 'text-white underline underline-offset-8 decoration-white'
                    : 'text-[#c8c4bc] hover:text-white'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <span className="hidden sm:inline font-mono text-[#d8d5ce]">
          BOS · 42.36° N
        </span>
      </div>
    </header>
  );
}
