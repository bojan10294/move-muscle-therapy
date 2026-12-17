import type { MetadataRoute } from "next";
import { servicePages } from "@/lib/data/services";
import { localeUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { sr: "/", en: "/", priority: 1 },
    ...servicePages.map((s) => ({ sr: `/${s.slug.sr}`, en: `/${s.slug.en}`, priority: 0.8 })),
  ];
  const lastModified = new Date();

  return pages.flatMap(({ sr, en, priority }) => {
    const languages = { sr: localeUrl("sr", sr), en: localeUrl("en", en) };
    return [
      { url: languages.sr, lastModified, changeFrequency: "monthly", priority, alternates: { languages } },
      { url: languages.en, lastModified, changeFrequency: "monthly", priority: priority * 0.8, alternates: { languages } },
    ] satisfies MetadataRoute.Sitemap;
  });
}
