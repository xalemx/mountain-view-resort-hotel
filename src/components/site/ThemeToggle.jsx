import React, { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

// A preview switch, not a saved setting: it paints the site in the dark palette
// while it is on and forgets the choice on the next visit, so a guest always
// arrives on the light site.
export default function ThemeToggle() {
  const { t } = useLanguage();
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));

  const toggle = () => {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    setIsDark(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t.nav.theme}
      aria-pressed={isDark}
      className="hidden h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition hover:border-primary hover:text-primary sm:flex"
    >
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}