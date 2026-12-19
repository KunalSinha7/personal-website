'use client';

import { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { PhotoLightbox } from '@/components/photo-lightbox';
import type { PhotoItem } from '@/data/photos';

export interface HomeGalleryProps {
  readonly photos: readonly PhotoItem[];
}

export function HomeGallery({ photos }: HomeGalleryProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);

  return (
    <section aria-labelledby="away-from-desk-heading" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#d8d5ce]">
        <h2 id="away-from-desk-heading" className="font-mono text-xs font-normal tracking-normal">
          INDEX / 02 — AWAY FROM THE DESK WITH LYDIA
        </h2>
        <span>{String(photos.length).padStart(2, '0')} FRAMES</span>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {photos.map((photo, index) => {
          const frameNumber = String(index + 1).padStart(2, '0');
          return (
            <figure key={photo.id} className="space-y-2">
              <button
                type="button"
                onClick={() => setSelectedPhoto(photo)}
                aria-label={`Open photo: ${photo.location} — ${photo.caption}`}
                className="group relative block aspect-[4/5] w-full overflow-hidden border border-white/20 bg-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 cursor-pointer"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  placeholder="blur"
                  className={cn(
                    'object-cover transition-transform duration-500 group-hover:scale-[1.03]',
                    photo.objectPosition
                  )}
                />
              </button>
              <figcaption className="space-y-0.5">
                <div className="flex justify-between gap-2 font-mono text-[11px] text-[#faf8f4]">
                  <span className="truncate">{photo.location}</span>
                  <span className="shrink-0 text-[#c8c4bc]">{frameNumber}</span>
                </div>
                <p className="truncate text-xs text-[#d8d5ce]">{photo.caption}</p>
              </figcaption>
            </figure>
          );
        })}
      </div>

      <PhotoLightbox
        photo={selectedPhoto}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedPhoto(null);
          }
        }}
      />
    </section>
  );
}
