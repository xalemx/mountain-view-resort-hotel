import React from "react";
import { MessageCircle } from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import SectionHeading from "@/components/site/SectionHeading";
import PhotoGallery from "@/components/site/PhotoGallery";
import { useLanguage } from "@/lib/LanguageContext";
import { usePageSeo } from "@/lib/seo";
import { propertyById } from "@/lib/propertyDetails";
import { trackEvent } from "@/lib/analytics";
import {
  MINI_ZOO_ANIMALS,
  MINI_ZOO_CREDIT,
  MINI_ZOO_PHOTOS,
  miniZooCopy,
} from "@/lib/miniZoo";

// The animals that live on the resort grounds. Nothing here is booked: the zoo
// is part of the place, so the page only introduces who is there.
export default function MiniZoo() {
  const { language } = useLanguage();
  const copy = miniZooCopy(language);
  const resort = propertyById("resort");

  usePageSeo("minizoo");

  return (
    <div id="top" className="min-h-screen bg-background font-body text-foreground">
      <SiteHeader />

      <main>
        <section className="bg-primary py-16 text-primary-foreground md:py-24">
          <div className="section">
            <p className="eyebrow text-primary-foreground/60">{copy.eyebrow}</p>
            <h1 className="mt-5 max-w-3xl font-display text-[2.4rem] leading-[1.04] md:text-[3.6rem]">
              {copy.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/85">{copy.intro}</p>

            <div className="mt-8 max-w-2xl rounded-sm border border-primary-foreground/20 bg-primary-foreground/5 p-5">
              <p className="font-heading text-lg text-primary-foreground">{copy.noBookingTitle}</p>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/80">{copy.noBooking}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={resort.whatsapp}
                target="_blank"
                rel="noopener"
                onClick={() => trackEvent("property_whatsapp_tap", { property: resort.value })}
                className="btn-cream"
              >
                <MessageCircle className="h-4 w-4" />
                {copy.askAction}
              </a>
            </div>
          </div>
        </section>

        <section id="gallery" className="border-t border-border/60 bg-secondary/50 py-20 md:py-28">
          <div className="section">
            <SectionHeading eyebrow={copy.galleryEyebrow} title={copy.galleryTitle} aside={copy.galleryAside} />
            <PhotoGallery
              label={copy.galleryTitle}
              photos={MINI_ZOO_PHOTOS}
              captions={copy.captions}
              credit={MINI_ZOO_CREDIT}
            />
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="section">
            <SectionHeading eyebrow={copy.eyebrow} title={copy.animalsTitle} aside={copy.animalsAside} />

            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {MINI_ZOO_ANIMALS.map((key) => {
                const animal = copy.animals[key];
                if (!animal) return null;
                return (
                  <li key={key} className="rounded-sm border border-border/70 bg-card p-6">
                    <h3 className="font-heading text-xl leading-tight text-primary">{animal.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{animal.text}</p>
                  </li>
                );
              })}
            </ul>

            <p className="mt-10 text-sm leading-relaxed text-muted-foreground">
              {copy.askNote}{" "}
              <a
                href={resort.whatsapp}
                target="_blank"
                rel="noopener"
                onClick={() => trackEvent("property_whatsapp_tap", { property: resort.value })}
                className="link-quiet"
              >
                {resort.phone} ↗
              </a>
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}