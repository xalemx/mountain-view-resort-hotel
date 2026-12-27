import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { Image } from "@/components/ui/image";
import GalleryLightbox from "@/components/site/GalleryLightbox";
import { useLanguage } from "@/lib/LanguageContext";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useSwipe } from "@/hooks/use-swipe";

const AUTOPLAY_MS = 5000;

const CONTROL_CLASS =
  "flex h-9 w-9 items-center justify-center rounded-full bg-background/85 text-primary transition hover:bg-background motion-reduce:transition-none";

// One accommodation type: its name, the beds it holds and its approximate size,
// with our photographs of that bungalow when we have them. The pictures slide on
// the card itself, and the corner button opens them full screen.
export default function RoomTypeCard({ room, photos = [] }) {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const total = photos.length;

  const go = (step) => setIndex((current) => (current + step + total) % total);
  const swipe = useSwipe({ onLeft: () => go(1), onRight: () => go(-1) });

  // The same gentle advance as the site's galleries, and never while the card is
  // being read or the full screen view is open.
  const isPlaying = total > 1 && !isOpen && !isHovered && !prefersReducedMotion;

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = window.setTimeout(() => go(1), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [index, isPlaying, total]);

  const active = total ? photos[Math.min(index, total - 1)] : null;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-sm border border-border/70 bg-card md:flex-row">
      {active ? (
        <div
          {...swipe}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative md:w-1/2 md:self-stretch lg:w-[55%]"
        >
          <Image
            src={active.src}
            alt={room.name}
            loading="lazy"
            className="h-64 w-full object-cover object-center md:h-full md:min-h-[280px]"
          />

          {total > 1 ? (
            <>
              <button
                type="button"
                aria-label={t.gallery.prev}
                onClick={() => go(-1)}
                className={`${CONTROL_CLASS} absolute left-2 top-1/2 -translate-y-1/2`}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label={t.gallery.next}
                onClick={() => go(1)}
                className={`${CONTROL_CLASS} absolute right-2 top-1/2 -translate-y-1/2`}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <span className="absolute bottom-3 left-3 rounded-full bg-background/85 px-2.5 py-1 font-body text-[11px] text-primary">
                {index + 1} / {total}
              </span>
            </>
          ) : null}

          <button
            type="button"
            aria-label={`${room.name} — ${t.gallery.open}`}
            onClick={() => setIsOpen(true)}
            className={`${CONTROL_CLASS} absolute bottom-3 right-3`}
          >
            <Maximize2 className="h-4 w-4" />
          </button>
        </div>
      ) : null}

      <div className="flex flex-1 flex-col justify-center p-6 md:p-8">
        <h3 className="font-heading text-xl text-foreground md:text-2xl">{room.name}</h3>
        <p className="mt-3 text-sm text-foreground md:text-base">{room.beds}</p>
        <p className="mt-1 text-xs text-muted-foreground md:text-sm">{room.size}</p>
      </div>

      {isOpen ? (
        <GalleryLightbox
          label={room.name}
          photos={photos}
          captions={{}}
          index={index}
          onIndexChange={setIndex}
          onClose={() => setIsOpen(false)}
        />
      ) : null}
    </article>
  );
}