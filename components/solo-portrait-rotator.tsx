'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { PhotoLightbox } from '@/components/photo-lightbox';
import type { PhotoItem } from '@/data/photos';

const PORTRAIT_ROTATION_INTERVAL_MS = 4500;

export interface SoloPortraitRotatorProps {
  readonly photos: readonly PhotoItem[];
}

export function SoloPortraitRotator({ photos }: SoloPortraitRotatorProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<PhotoItem | null>(null);

  useEffect(() => {
    if (photos.length <= 1 || isPaused || lightboxPhoto !== null) {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % photos.length);
    }, PORTRAIT_ROTATION_INTERVAL_MS);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [photos.length, isPaused, lightboxPhoto]);

  const activePhoto = photos[activeIndex] ?? photos[0];
  if (!activePhoto) {
    return null;
  }

  return (
    <>
      <figure
        className="space-y-2.5"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
      >
        <button
          type="button"
          onClick={() => setLightboxPhoto(activePhoto)}
          aria-label={`Open portrait: ${activePhoto.location}`}
          className="group relative block aspect-[4/5] w-full overflow-hidden border border-white/20 bg-[#080d18] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 cursor-pointer"
        >
          {photos.map((photo, index) => {
            const isCurrent = index === activeIndex;
            return (
              <Image
                key={photo.id}
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 100vw, 340px"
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

        <figcaption className="flex items-center justify-between gap-2 text-xs text-[#d8d5ce]">
          <span className="font-mono text-xs text-[#d8d5ce]">{activePhoto.location}</span>
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Solo portraits">
            {photos.map((photo, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={photo.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Show portrait: ${photo.location}`}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    'h-1.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 cursor-pointer',
                    isSelected ? 'w-5 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/75'
                  )}
                />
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
