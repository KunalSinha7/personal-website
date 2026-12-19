import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { GALLERY_PHOTOS } from '@/data/photos';
import HomePage from './page';

describe('HomePage', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('renders the first-person Matchday Programme hero copy and navigation CTAs', () => {
    render(<HomePage />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Hi, I’m Kunal\. I’m a software developer, tech enthusiast, and team lead at CarGurus\./i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/full stack team of eight engineers/i)).toBeInTheDocument();
    expect(screen.getByText(/International Dealer Products/i)).toBeInTheDocument();
    expect(screen.getByText(/Purdue Hackers/i)).toBeInTheDocument();
    expect(screen.getByText(/my partner Lydia/i)).toBeInTheDocument();
    expect(screen.getByText(/#HALAMADRID/i)).toBeInTheDocument();

    expect(screen.getByRole('link', { name: /Work Experience/i })).toHaveAttribute('href', '/work');
    expect(screen.getByRole('link', { name: /Education/i })).toHaveAttribute('href', '/education');
  });

  it('rotates solo portraits manually via indicator tabs and respects prefers-reduced-motion', () => {
    vi.useFakeTimers();
    vi.spyOn(window, 'matchMedia').mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    render(<HomePage />);

    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(5);
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');

    act(() => {
      vi.advanceTimersByTime(10000);
    });
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');

    fireEvent.click(tabs[2]);
    expect(tabs[2]).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('Boston Harbor')).toBeInTheDocument();
  });

  it('provides accessible 24px+ touch targets, tabpanel linkage, and arrow-key navigation on solo portrait tabs', () => {
    render(<HomePage />);

    const tabs = screen.getAllByRole('tab');
    const panel = screen.getByRole('tabpanel');
    expect(panel).toHaveAttribute('id', 'solo-portrait-panel');
    expect(tabs[0]).toHaveAttribute('aria-controls', 'solo-portrait-panel');
    expect(tabs[0]).toHaveAttribute('tabindex', '0');
    expect(tabs[1]).toHaveAttribute('tabindex', '-1');
    expect(tabs[0].className).toMatch(/h-6/);
    expect(tabs[0].className).toMatch(/min-w-6/);

    fireEvent.keyDown(tabs[0], { key: 'ArrowRight' });
    expect(tabs[1]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[1]).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('button', { name: 'Open portrait: Tokyo, Japan' })).toBeInTheDocument();

    fireEvent.keyDown(tabs[1], { key: 'End' });
    expect(tabs[4]).toHaveAttribute('aria-selected', 'true');

    fireEvent.keyDown(tabs[4], { key: 'Home' });
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
  });

  it('mounts only the initial solo portrait on first render and lazily mounts others on demand', () => {
    render(<HomePage />);

    const panel = screen.getByRole('tabpanel');
    expect(panel.querySelectorAll('img')).toHaveLength(1);
    expect(
      screen.getByAltText(/Kunal Sinha smiling outdoors in Granada, Spain/i)
    ).toBeInTheDocument();
    expect(
      screen.queryByAltText(/Kunal Sinha in the Arashiyama Bamboo Grove in Kyoto/i)
    ).not.toBeInTheDocument();

    const tabs = screen.getAllByRole('tab');
    fireEvent.click(tabs[3]);

    expect(panel.querySelectorAll('img')).toHaveLength(2);
    expect(
      screen.getByAltText(/Kunal Sinha in the Arashiyama Bamboo Grove in Kyoto/i)
    ).toBeInTheDocument();
  });

  it('frames gallery-santorini rightward so both Kunal and Lydia remain uncropped in 4:5', () => {
    const santorini = GALLERY_PHOTOS.find((photo) => photo.id === 'gallery-santorini');
    expect(santorini?.objectPosition).toBe('object-[76%_24%]');
  });

  it('renders the 4-frame contact sheet with Lydia and opens/closes the lightbox dialog', () => {
    render(<HomePage />);

    expect(screen.getByText(/INDEX \/ 02 — AWAY FROM THE DESK WITH LYDIA/i)).toBeInTheDocument();
    expect(screen.getByText(/Getting engaged in Granada/i)).toBeInTheDocument();
    expect(screen.getByText(/Machu Picchu, Peru/i)).toBeInTheDocument();
    expect(screen.getByText(/Santorini, Greece/i)).toBeInTheDocument();

    const granadaTrigger = screen.getByRole('button', { name: /Open photo: Granada, Spain/i });
    fireEvent.click(granadaTrigger);

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveTextContent('Granada, Spain');

    fireEvent.click(screen.getByRole('button', { name: /Close dialog/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
