'use client';

import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import type { PhotoItem } from '@/data/photos';

export interface PhotoLightboxProps {
  readonly photo: PhotoItem | null;
  readonly onOpenChange: (open: boolean) => void;
}

export function PhotoLightbox({ photo, onOpenChange }: PhotoLightboxProps) {
  return (
    <Dialog open={photo !== null} onOpenChange={onOpenChange}>
      {photo ? (
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{photo.location}</DialogTitle>
            <DialogDescription>{photo.caption}</DialogDescription>
          </DialogHeader>
          <div className="relative mt-3 h-[68vh] w-full overflow-hidden border border-white/15 bg-black/70">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 95vw, 896px"
              placeholder="blur"
              className="object-contain"
            />
          </div>
        </DialogContent>
      ) : null}
    </Dialog>
  );
}
