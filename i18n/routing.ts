import { defineRouting } from "next-intl/routing";
import { servicePages } from "@/lib/data/services";

// Internal route = Serbian slug; English gets its own URL (e.g. /en/chiropractic-cacak).
const servicePathnames: Record<string, { sr: string; en: string }> = Object.fromEntries(
  servicePages.map((s) => [`/${s.slug.sr}`, { sr: `/${s.slug.sr}`, en: `/${s.slug.en}` }]),
);
const pathnames: Record<string, string | { sr: string; en: string }> = {
  "/": "/",
  ...servicePathnames,
};

export const routing = defineRouting({
  locales: ["sr", "en"],
  defaultLocale: "sr",
  localePrefix: "as-needed",
  localeDetection: false,
  pathnames,
});
