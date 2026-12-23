import React from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { SOCIAL_LINKS } from "@/lib/siteContent";
import SocialIcon from "@/components/site/SocialIcon";

export default function SocialSection() {
  const { t } = useLanguage();

  return (
    <section className="border-t border-border/60 bg-secondary/50 py-20 md:py-28">
      <div className="section grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center">
        <div>
          <p className="eyebrow">{t.social.eyebrow}</p>
          <h2 className="mt-4 font-heading text-3xl text-primary md:text-[2.6rem]">{t.social.title}</h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">{t.social.text}</p>
        </div>

        <div className="grid gap-4">
          {SOCIAL_LINKS.map((channel) => (
            <a
              key={channel.key}
              href={channel.href}
              target="_blank"
              rel="noopener"
              className="group flex items-center justify-between rounded-sm border border-border/70 bg-card px-5 py-5 transition hover:border-primary"
            >
              <span className="flex items-center gap-3">
                <SocialIcon name={channel.key} className="h-5 w-5 text-primary" />
                <span className="font-heading text-lg text-primary">{channel.name}</span>
              </span>
              <span className="text-xs text-muted-foreground transition group-hover:text-primary">
                {channel.handle ? `${channel.handle} ↗` : "↗"}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}