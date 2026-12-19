import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { HomeGallery } from '@/components/home-gallery';
import { SoloPortraitRotator } from '@/components/solo-portrait-rotator';
import { GALLERY_PHOTOS, SOLO_PORTRAITS } from '@/data/photos';

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-12 px-6 py-10">
      <section className="grid grid-cols-1 border-t border-b border-white/20 md:grid-cols-12">
        <div className="flex flex-col justify-center space-y-5 py-8 md:col-span-8 md:border-r md:border-white/20 md:pr-8">
          <div className="flex items-center gap-3 font-mono text-xs text-[#d8d5ce]">
            <span>INDEX / 01</span>
            <span className="h-px w-8 bg-white/30" aria-hidden="true" />
            <span>TEAM LEAD · CARGURUS</span>
          </div>

          <h1 className="text-3xl font-semibold leading-[1.12] tracking-[-0.025em] text-white sm:text-4xl">
            Hi, I’m Kunal. I’m a software developer, tech enthusiast, and team lead at CarGurus.
          </h1>

          <div className="max-w-xl space-y-3 text-sm leading-relaxed text-[#e6e3dc]">
            <p>
              In Boston, I lead a full stack team of eight engineers working on International Dealer
              Products — from financing funnels to dealership analytics. Before moving here, I spent four
              years at Purdue studying Computer Science and serving as President of Purdue Hackers.
            </p>
            <p className="text-[#d8d5ce]">
              Away from the keyboard, you’ll usually find me exploring the city, traveling somewhere
              new with my partner Lydia, hacking on projects, or watching soccer on Champions League
              nights (<span className="text-white">#HALAMADRID</span>).
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Button asChild>
              <Link href="/work" className="no-underline">
                WORK EXPERIENCE
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/education" className="no-underline">
                EDUCATION
              </Link>
            </Button>
          </div>
        </div>

        <div className="border-t border-white/20 py-8 md:col-span-4 md:border-t-0 md:pl-8">
          <SoloPortraitRotator photos={SOLO_PORTRAITS} />
        </div>
      </section>

      <HomeGallery photos={GALLERY_PHOTOS} />
    </div>
  );
}
