import React from "react";
import SectionHeading from "@/components/site/SectionHeading";
import PhotoGallery from "@/components/site/PhotoGallery";
import { useLanguage } from "@/lib/LanguageContext";
import { RESTAURANT_COPY } from "@/lib/menu";
import { RESTAURANT_GALLERY } from "@/lib/restaurantGallery";

// The same gallery the front page carries, filled with the restaurant's own
// plates and dining room.
export default function RestaurantGallery() {
  const { language } = useLanguage();
  const copy = RESTAURANT_COPY[language] || RESTAURANT_COPY.en;
  const gallery = copy.gallery;

  return (
    <section id="gallery" className="border-t border-border/60 bg-secondary/50 py-20 md:py-28">
      <div className="section">
        <SectionHeading eyebrow={gallery.eyebrow} title={gallery.title} aside={gallery.aside} />
        <PhotoGallery
          label={gallery.title}
          photos={RESTAURANT_GALLERY.photos}
          captions={gallery.captions}
          credit={RESTAURANT_GALLERY.credit}
        />
      </div>
    </section>
  );
}