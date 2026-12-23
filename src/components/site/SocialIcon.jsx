import React from "react";
import { Facebook, Instagram } from "lucide-react";

// The icon set carries Instagram and Facebook; TikTok is drawn here so the
// three channels sit at the same weight.
const TikTok = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M16.5 3h-2.6v12.2a2.6 2.6 0 1 1-2.2-2.6v-2.7a5.3 5.3 0 1 0 4.8 5.3V8.9a6.5 6.5 0 0 0 3.6 1.1V7.3a3.9 3.9 0 0 1-3.6-4.3Z" />
  </svg>
);

const ICONS = { instagram: Instagram, facebook: Facebook, tiktok: TikTok };

export default function SocialIcon({ name, className = "h-5 w-5" }) {
  const Icon = ICONS[name];
  return Icon ? <Icon className={className} aria-hidden="true" /> : null;
}