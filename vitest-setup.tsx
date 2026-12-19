import '@testing-library/jest-dom/vitest';
import type { StaticImageData } from 'next/image';
import type { AnchorHTMLAttributes, ImgHTMLAttributes, ReactNode } from 'react';
import { vi } from 'vitest';

interface MockImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string | StaticImageData;
  fill?: boolean;
  priority?: boolean;
  preload?: boolean;
  sizes?: string;
  placeholder?: string;
  blurDataURL?: string;
}

interface MockLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children?: ReactNode;
  href: string;
}

vi.mock('next/image', () => ({
  __esModule: true,
  default: ({
    src,
    fill: _fill,
    priority: _priority,
    preload: _preload,
    sizes: _sizes,
    placeholder: _placeholder,
    blurDataURL: _blurDataURL,
    alt = '',
    ...props
  }: MockImageProps) => {
    const resolvedSrc = typeof src === 'string' ? src : src.src;
    return <img src={resolvedSrc} alt={alt} {...props} />;
  },
}));

vi.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href, ...props }: MockLinkProps) => {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  },
}));

vi.mock('next/navigation', () => ({
  usePathname: vi.fn(() => '/'),
}));

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});
