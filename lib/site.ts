/** Business facts used across the site and in structured data. Keep in sync with the Google Business Profile. */
export const SITE_URL = "https://movemuscle.rs";
export const BUSINESS_NAME = "Move & Muscle Therapy";

export const PHONE_E164 = "+381616898101";
export const PHONE_DISPLAY = "061/689-8101";
export const WHATSAPP_URL = "https://wa.me/381616898101";
export const INSTAGRAM_URL = "https://www.instagram.com/movenmuscle";
export const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/AWfEMuo1KWudVXQw5";

export const ADDRESS = {
  street: "Đorđa Tomašević 245",
  city: "Čačak",
  country: "RS",
};
export const GEO = { lat: 43.9020031, lng: 20.3803448 };

/** Google reviews shown on the site. Update when the Google profile count changes. */
export const GOOGLE_RATING = "5.0";
export const GOOGLE_REVIEW_COUNT = 135;

export const OPENING_HOURS = [
  { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "14:00", closes: "21:00" },
  { days: ["Saturday"], opens: "09:00", closes: "15:00" },
];

export type Locale = "sr" | "en";

/** Absolute URL for an internal path in the given locale (sr has no prefix). */
export function localeUrl(locale: Locale, path: string) {
  const clean = path === "/" ? "" : path;
  return locale === "sr" ? `${SITE_URL}${clean || "/"}` : `${SITE_URL}/en${clean}`;
}
