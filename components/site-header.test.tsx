import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { usePathname } from 'next/navigation';
import { SiteHeader } from './site-header';

const mockUsePathname = vi.mocked(usePathname);

describe('SiteHeader', () => {
  beforeEach(() => {
    mockUsePathname.mockReturnValue('/');
  });

  it('renders brand link, navigation items, and Boston coordinate marker', () => {
    render(<SiteHeader />);

    const brand = screen.getByRole('link', { name: /Kunal Sinha/i });
    expect(brand).toHaveAttribute('href', '/');

    expect(screen.getByRole('link', { name: /01 Home/i })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: /02 Work/i })).toHaveAttribute('href', '/work');
    expect(screen.getByRole('link', { name: /03 Education/i })).toHaveAttribute('href', '/education');
    expect(screen.getByText(/BOS · 42\.36° N/)).toBeInTheDocument();
  });

  it('marks only the active route with aria-current="page"', () => {
    mockUsePathname.mockReturnValue('/work');
    render(<SiteHeader />);

    expect(screen.getByRole('link', { name: /02 Work/i })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: /01 Home/i })).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('link', { name: /03 Education/i })).not.toHaveAttribute('aria-current');
  });

  it('prevents wrapping on narrow mobile viewports with whitespace-nowrap and sm-only numeric prefixes', () => {
    render(<SiteHeader />);

    const brand = screen.getByRole('link', { name: /Kunal Sinha/i });
    const homeLink = screen.getByRole('link', { name: /Home/i });
    expect(brand.className).toMatch(/whitespace-nowrap/);
    expect(homeLink.className).toMatch(/whitespace-nowrap/);

    const prefix = homeLink.querySelector('span');
    expect(prefix).toHaveTextContent('01');
    expect(prefix?.className).toMatch(/hidden/);
    expect(prefix?.className).toMatch(/sm:inline/);
  });
});
