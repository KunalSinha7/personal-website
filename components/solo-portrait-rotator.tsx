'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { PhotoLightbox } from '@/components/photo-lightbox';
import type { PhotoItem } from '@/data/photos';

const PORTRAIT_ROTATION_INTERVAL_MS = 4500;
const PORTRAIT_PANEL_ID = 'solo-portrait-panel';
const PORTRAIT_IMAGE_SIZES = '(max-width: 767px) calc(100vw - 48px), 300px';

interface PortraitCarouselState {
  readonly activeIndex: number;
  readonly mountedIndices: readonly number[];
}

function selectPortraitIndex(
  state: PortraitCarouselState,
  nextIndex: number
): PortraitCarouselState {
  const mountedIndices = state.mountedIndices.includes(nextIndex)
    ? state.mountedIndices
    : [...state.mountedIndices, nextIndex];

  return {
    activeIndex: nextIndex,
    mountedIndices,
  };
}

export interface SoloPortraitRotatorProps {
  readonly photos: readonly PhotoItem[];
}

export function SoloPortraitRotator({ photos }: SoloPortraitRotatorProps) {
  const [carousel, setCarousel] = useState<PortraitCarouselState>({
    activeIndex: 0,
    mountedIndices: [0],
  });
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<PhotoItem | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { activeIndex, mountedIndices } = carousel;

  useEffect(() => {
    if (photos.length <= 1 || isPaused || lightboxPhoto !== null) {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setCarousel((current) =>
        selectPortraitIndex(current, (current.activeIndex + 1) % photos.length)
      );
    }, PORTRAIT_ROTATION_INTERVAL_MS);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [photos.length, isPaused, lightboxPhoto]);

  const activePhoto = photos[activeIndex] ?? photos[0];
  if (!activePhoto) {
    return null;
  }

  function handleSelectPortrait(nextIndex: number) {
    setCarousel((current) => selectPortraitIndex(current, nextIndex));
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % photos.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + photos.length) % photos.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = photos.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      handleSelectPortrait(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  }

  const activeTabId = `solo-portrait-tab-${activeIndex}`;

  return (
    <>
      <figure
        className="space-y-2.5"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
      >
        <div
          id={PORTRAIT_PANEL_ID}
          role="tabpanel"
          aria-labelledby={activeTabId}
        >
          <button
            type="button"
            onClick={() => setLightboxPhoto(activePhoto)}
            aria-label={`Open portrait: ${activePhoto.location}`}
            className="group relative block aspect-[4/5] w-full overflow-hidden border border-white/20 bg-[#080d18] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 cursor-pointer"
          >
            {photos.map((photo, index) => {
              if (!mountedIndices.includes(index)) {
                return null;
              }
              const isCurrent = index === activeIndex;
              return (
                <Image
                  key={photo.id}
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={PORTRAIT_IMAGE_SIZES}
                  placeholder="blur"
                  preload={index === 0}
                  fetchPriority={index === 0 ? 'high' : undefined}
                  className={cn(
                    'object-cover transition-opacity duration-700 ease-in-out group-hover:scale-[1.02]',
                    photo.objectPosition,
                    isCurrent ? 'opacity-100' : 'pointer-events-none opacity-0'
                  )}
                />
              );
            })}
          </button>
        </div>

        <figcaption className="flex items-center justify-between gap-2 text-xs text-[#d8d5ce]">
          <span className="font-mono text-xs text-[#d8d5ce]">{activePhoto.location}</span>
          <div className="flex items-center" role="tablist" aria-label="Solo portraits">
            {photos.map((photo, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={photo.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`solo-portrait-tab-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={PORTRAIT_PANEL_ID}
                  tabIndex={isSelected ? 0 : -1}
                  aria-label={`Show portrait: ${photo.location}`}
                  onClick={() => handleSelectPortrait(index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className="inline-flex h-6 min-w-6 items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'block h-1.5 rounded-full transition-all',
                      isSelected ? 'w-5 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/75'
                    )}
                  />
                </button>
              );
            })}
          </div>
        </figcaption>
      </figure>

      <PhotoLightbox
        photo={lightboxPhoto}
        onOpenChange={(open) => {
          if (!open) {
            setLightboxPhoto(null);
          }
        }}
      />
    </>
  );
}
