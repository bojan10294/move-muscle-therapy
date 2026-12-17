import type { Metadata } from "next";
import {
  ADDRESS,
  BUSINESS_NAME,
  GEO,
  GOOGLE_MAPS_URL,
  INSTAGRAM_URL,
  OPENING_HOURS,
  PHONE_E164,
  SITE_URL,
  localeUrl,
  type Locale,
} from "@/lib/site";

export const BUSINESS_ID = `${SITE_URL}/#business`;

/** Canonical + hreflang for a page. Paths are without locale prefix. */
export function alternatesFor(locale: Locale, paths: { sr: string; en: string }): Metadata["alternates"] {
  const sr = localeUrl("sr", paths.sr);
  const en = localeUrl("en", paths.en);
  return {
    canonical: locale === "sr" ? sr : en,
    languages: { sr, en, "x-default": sr },
  };
}

export function openGraphFor(locale: Locale, url: string, title: string, description: string): Metadata["openGraph"] {
  return {
    type: "website",
    url,
    title,
    description,
    siteName: BUSINESS_NAME,
    locale: locale === "sr" ? "sr_RS" : "en_US",
    alternateLocale: locale === "sr" ? ["en_US"] : ["sr_RS"],
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: BUSINESS_NAME }],
  };
}

export function businessJsonLd(locale: Locale, description: string, serviceNames: string[]) {
  return {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    "@id": BUSINESS_ID,
    name: BUSINESS_NAME,
    description,
    url: localeUrl(locale, "/"),
    image: `${SITE_URL}/og-image.jpg`,
    logo: `${SITE_URL}/images/mmtherapy-logo.png`,
    telephone: PHONE_E164,
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESS.street,
      addressLocality: ADDRESS.city,
      addressCountry: ADDRESS.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: GEO.lat, longitude: GEO.lng },
    hasMap: GOOGLE_MAPS_URL,
    areaServed: { "@type": "City", name: "Čačak" },
    openingHoursSpecification: OPENING_HOURS.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: [INSTAGRAM_URL],
    knowsLanguage: ["sr", "en"],
    makesOffer: serviceNames.map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  };
}

/** Escape "<" so JSON-LD can't break out of its script tag */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
