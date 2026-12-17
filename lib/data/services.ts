/**
 * Single source of truth for services.
 *
 * - Services with `slug` get their own page (`app/[locale]/[slug]/page.tsx`).
 *   `slug.sr` is also the internal route; `slug.en` is the English URL
 *   (mapped in `i18n/routing.ts` via next-intl `pathnames`).
 * - Text lives in `messages/*.json` under `services.<key>` (card) and
 *   `servicePages.<key>` (detail page).
 */

export type ServiceKey =
  | "chiropractic"
  | "manualTherapy"
  | "kinesitherapy"
  | "dryNeedling"
  | "hijama"
  | "cupping"
  | "flossing"
  | "massage"
  | "therapeuticMassage"
  | "sportsMassage"
  | "relaxMassage"
  | "pressureBoots"
  | "electrotherapy";

export type IconName =
  | "Bone"
  | "Hand"
  | "Dumbbell"
  | "Zap"
  | "Droplets"
  | "Circle"
  | "Link2"
  | "HandHeart"
  | "Trophy"
  | "Waves"
  | "Activity"
  | "Bolt";

export type TherapistKey = "luka" | "zile";

export interface Service {
  key: ServiceKey;
  icon: IconName;
  /** Shown as a card in the home-page services grid */
  onHome: boolean;
  /** Own page. Omit for services without a detail page. */
  slug?: { sr: string; en: string };
  /** Card links here when the service has no page of its own */
  linkTo?: ServiceKey;
  therapists?: TherapistKey[];
  related?: ServiceKey[];
}

export const services: Service[] = [
  {
    key: "chiropractic",
    icon: "Bone",
    onHome: true,
    slug: { sr: "kiropraktika-cacak", en: "chiropractic-cacak" },
    therapists: ["luka"],
    related: ["manualTherapy", "dryNeedling", "kinesitherapy"],
  },
  {
    key: "manualTherapy",
    icon: "Hand",
    onHome: true,
    slug: { sr: "manuelna-terapija-cacak", en: "manual-therapy-cacak" },
    therapists: ["luka"],
    related: ["chiropractic", "kinesitherapy", "flossing"],
  },
  {
    key: "kinesitherapy",
    icon: "Dumbbell",
    onHome: true,
    slug: { sr: "kineziterapija-cacak", en: "kinesitherapy-cacak" },
    therapists: ["luka"],
    related: ["manualTherapy", "flossing", "chiropractic"],
  },
  {
    key: "dryNeedling",
    icon: "Zap",
    onHome: true,
    slug: { sr: "dry-needling-cacak", en: "dry-needling-cacak" },
    therapists: ["luka"],
    related: ["manualTherapy", "therapeuticMassage", "cupping"],
  },
  {
    key: "hijama",
    icon: "Droplets",
    onHome: true,
    slug: { sr: "hidzama-cacak", en: "hijama-cacak" },
    therapists: ["luka"],
    related: ["cupping", "therapeuticMassage", "dryNeedling"],
  },
  {
    key: "cupping",
    icon: "Circle",
    onHome: true,
    slug: { sr: "cupping-terapija-cacak", en: "cupping-therapy-cacak" },
    therapists: ["luka", "zile"],
    related: ["hijama", "sportsMassage", "therapeuticMassage"],
  },
  {
    key: "flossing",
    icon: "Link2",
    onHome: true,
    slug: { sr: "flossing-terapija-cacak", en: "flossing-therapy-cacak" },
    therapists: ["luka"],
    related: ["kinesitherapy", "manualTherapy", "sportsMassage"],
  },
  {
    key: "massage",
    icon: "HandHeart",
    onHome: false,
    slug: { sr: "masaza-cacak", en: "massage-cacak" },
    therapists: ["luka", "zile"],
    related: ["therapeuticMassage", "sportsMassage", "cupping"],
  },
  {
    key: "therapeuticMassage",
    icon: "HandHeart",
    onHome: true,
    slug: { sr: "terapeutska-masaza-cacak", en: "therapeutic-massage-cacak" },
    therapists: ["luka", "zile"],
    related: ["massage", "sportsMassage", "dryNeedling"],
  },
  {
    key: "sportsMassage",
    icon: "Trophy",
    onHome: true,
    slug: { sr: "sportska-masaza-cacak", en: "sports-massage-cacak" },
    therapists: ["zile", "luka"],
    related: ["massage", "therapeuticMassage", "flossing"],
  },
  {
    key: "relaxMassage",
    icon: "Waves",
    onHome: true,
    linkTo: "massage",
  },
  {
    key: "pressureBoots",
    icon: "Activity",
    onHome: true,
  },
  {
    key: "electrotherapy",
    icon: "Bolt",
    onHome: true,
  },
];

export const servicePages = services.filter(
  (s): s is Service & { slug: { sr: string; en: string } } => !!s.slug,
);

export function getServiceBySlug(slug: string) {
  return servicePages.find((s) => s.slug.sr === slug);
}

export function getService(key: ServiceKey) {
  return services.find((s) => s.key === key);
}

/** Internal (sr) path of the page a card should link to, if any */
export function serviceHref(service: Service): string | undefined {
  const target = service.slug ? service : service.linkTo ? getService(service.linkTo) : undefined;
  return target?.slug ? `/${target.slug.sr}` : undefined;
}
