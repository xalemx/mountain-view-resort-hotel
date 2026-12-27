import React from "react";
import SectionHeading from "@/components/site/SectionHeading";
import PhotoGallery from "@/components/site/PhotoGallery";
import { useLanguage } from "@/lib/LanguageContext";
import { OWN_PHOTO_CREDIT } from "@/lib/siteContent";
import { ROOM_PHOTOS, roomGalleryCopy } from "@/lib/roomGallery";

// The bungalows from the inside: the beds, the rooms and the loft stairs, in the
// same gallery the rest of the site uses.
export default function RoomGallerySection() {
  const { language } = useLanguage();
  const copy = roomGalleryCopy(language);

  return (
    <section id="room-photos" className="border-t border-border/60 bg-secondary/50 py-20 md:py-28">
      <div className="section">
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} aside={copy.aside} />
        <PhotoGallery
          label={copy.title}
          photos={ROOM_PHOTOS}
          captions={copy.captions}
          credit={OWN_PHOTO_CREDIT}
        />
      </div>
    </section>
  );
}