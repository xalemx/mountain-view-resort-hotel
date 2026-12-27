import React, { useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { useOfferRequest } from "@/lib/OfferRequestContext";
import { useProperty } from "@/lib/PropertyContext";
import { PROPERTIES } from "@/lib/siteContent";
import { trackEvent } from "@/lib/analytics";

// The bar at the bottom of a phone. The offer button goes to the request form of
// the house being read about, and the WhatsApp button follows the same house.
export default function MobileActionBar() {
  const { t } = useLanguage();
  const { selectedProperty } = useProperty();
  const { openOffer } = useOfferRequest();

  const house = PROPERTIES.find((property) => property.value === selectedProperty) || PROPERTIES[0];

  useEffect(() => {
    document.body.classList.add("has-mobile-bar");
    return () => document.body.classList.remove("has-mobile-bar");
  }, []);

  return (
    <div className="mobile-action-bar fixed inset-x-0 bottom-0 z-40 border-t border-border/60 bg-background/95 backdrop-blur lg:hidden">
      <div className="grid grid-cols-2 gap-2 px-4 py-2">
        <button
          type="button"
          onClick={() => openOffer({ property: selectedProperty })}
          className="btn-pill px-3 text-center"
        >
          {t.nav.offer}
        </button>
        <a
          href={house.whatsapp}
          target="_blank"
          rel="noopener"
          onClick={() => trackEvent("property_whatsapp_tap", { property: house.value })}
          aria-label={`${t.contact.whatsapp} — ${house.name}`}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-border px-3 py-3 font-body text-sm font-semibold text-foreground transition hover:border-primary hover:text-primary"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}