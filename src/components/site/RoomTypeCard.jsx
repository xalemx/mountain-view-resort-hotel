import React, { useState } from "react";
import { Image } from "@/components/ui/image";
import GalleryLightbox from "@/components/site/GalleryLightbox";
import { useLanguage } from "@/lib/LanguageContext";

// One accommodation type: its name, the beds it holds and its approximate size,
// with our photographs of that bungalow when we have them. The cover picture
// opens the rest, full screen.
export default function RoomTypeCard({ room, photos = [] }) {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const cover = photos[0];

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-sm border border-border/70 bg-card">
      {cover ? (
        <button
          type="button"
          onClick={() => {
            setIndex(0);
            setIsOpen(true);
          }}
          aria-label={`${room.name} — ${t.gallery.open}`}
          className="relative block w-full"
        >
          <Image
            src={cover.src}
            alt={room.name}
            loading="lazy"
            className="h-48 w-full object-cover object-center"
          />
          <span className="absolute bottom-3 right-3 rounded-full bg-background/85 px-2.5 py-1 font-body text-[11px] text-primary">
            {photos.length}
          </span>
        </button>
      ) : null}

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-lg text-foreground">{room.name}</h3>
        <p className="mt-3 text-sm text-foreground">{room.beds}</p>
        <p className="mt-1 text-xs text-muted-foreground">{room.size}</p>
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