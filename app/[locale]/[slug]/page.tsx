import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Check, ChevronDown, ChevronRight, Clock, MapPin, Phone } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import BackToTop from "@/components/ui/BackToTop";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import ServiceCard from "@/components/ui/ServiceCard";
import { routing } from "@/i18n/routing";
import { getService, getServiceBySlug, serviceHref, servicePages, type ServiceKey } from "@/lib/data/services";
import { team } from "@/lib/data/team";
import { serviceIcons } from "@/lib/serviceIcons";
import { BUSINESS_ID, alternatesFor, jsonLdString, openGraphFor } from "@/lib/seo";
import { PHONE_DISPLAY, PHONE_E164, WHATSAPP_URL, localeUrl, type Locale } from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };
type Faq = { q: string; a: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    servicePages.map((s) => ({ locale, slug: s.slug.sr })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  const t = await getTranslations({ locale, namespace: `servicePages.${service.key}` });
  const title = t("metaTitle");
  const description = t("metaDescription");
  const paths = { sr: `/${service.slug.sr}`, en: `/${service.slug.en}` };
  return {
    title,
    description,
    alternates: alternatesFor(locale as Locale, paths),
    openGraph: openGraphFor(
      locale as Locale,
      localeUrl(locale as Locale, paths[locale as Locale]),
      `${title} | Move & Muscle Therapy`,
      description,
    ),
  };
}

const MASSAGE_TYPES: ServiceKey[] = ["therapeuticMassage", "sportsMassage", "relaxMassage"];

export default async function ServicePage({ params }: Props) {
  const { locale, slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();
  setRequestLocale(locale);

  const loc = locale as Locale;
  const t = await getTranslations(`servicePages.${service.key}`);
  const tc = await getTranslations("servicePage");
  const tPages = await getTranslations("servicePages");
  const tCards = await getTranslations("services");
  const tTeam = await getTranslations("about.team.members");
  const tContact = await getTranslations("contact");

  const about = t.raw("about") as string[];
  const forWhom = t.raw("forWhom") as string[];
  const steps = t.raw("steps") as string[];
  const faq = t.raw("faq") as Faq[];

  const homeHref = loc === "sr" ? "/" : "/en";
  const pageUrl = localeUrl(loc, `/${service.slug[loc]}`);
  const therapists = team.filter((m) => service.therapists?.includes(m.key as "luka" | "zile"));
  const related = (service.related ?? []).map(getService).filter((s) => !!s);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: t("h1"),
      serviceType: t("name"),
      description: t("metaDescription"),
      url: pageUrl,
      provider: { "@id": BUSINESS_ID },
      areaServed: { "@type": "City", name: "Čačak" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: tc("home"), item: localeUrl(loc, "/") },
        { "@type": "ListItem", position: 2, name: tc("services"), item: `${localeUrl(loc, "/")}#services` },
        { "@type": "ListItem", position: 3, name: t("name"), item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  const h2 = "mb-4 text-2xl font-bold text-[var(--color-dark)] sm:text-3xl";
  const playfair = { fontFamily: "var(--font-playfair), serif" };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <Header />
      <main>
        <section className="relative overflow-hidden bg-[#0f2a3f]">
          <div
            className="absolute inset-0 opacity-30"
            style={{ background: "radial-gradient(ellipse 80% 60% at 70% 30%, #0d9488 0%, transparent 70%)" }}
          />
          <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-slate-400">
              <ol className="flex flex-wrap items-center gap-1">
                <li>
                  <a href={homeHref} className="hover:text-teal-300">{tc("home")}</a>
                </li>
                <ChevronRight size={14} aria-hidden />
                <li>
                  <a href={`${homeHref}#services`} className="hover:text-teal-300">{tc("services")}</a>
                </li>
                <ChevronRight size={14} aria-hidden />
                <li aria-current="page" className="text-slate-200">{t("name")}</li>
              </ol>
            </nav>
            <h1 className="mb-5 text-4xl font-bold leading-tight text-white sm:text-5xl" style={playfair}>
              {t("h1")}
            </h1>
            <p className="max-w-3xl text-lg leading-relaxed text-slate-300">{t("lead")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full bg-teal-600 px-6 py-3 font-semibold text-white shadow-lg shadow-teal-900/30 transition-all hover:bg-teal-500"
              >
                {tc("book")}
                <WhatsAppIcon size={18} className="shrink-0" />
              </a>
              <a
                href={`tel:${PHONE_E164}`}
                className="flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition-all hover:bg-white/10"
              >
                <Phone size={16} />
                {tc("call")} {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </section>

        <div className="mx-auto grid max-w-5xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_300px] lg:px-8">
          <article className="min-w-0">
            <section className="mb-12">
              <h2 className={h2} style={playfair}>{tc("aboutTitle")}</h2>
              {about.map((p) => (
                <p key={p} className="mb-4 leading-relaxed text-slate-600 dark:text-slate-300">{p}</p>
              ))}
            </section>

            {service.key === "massage" && (
              <section className="mb-12">
                <h2 className={h2} style={playfair}>{tc("massageTypesTitle")}</h2>
                <div className="grid gap-4 sm:grid-cols-3">
                  {MASSAGE_TYPES.map(getService).map((s) =>
                    s ? (
                      <ServiceCard
                        key={s.key}
                        icon={serviceIcons[s.icon]}
                        name={tCards(`${s.key}.name`)}
                        description={tCards(`${s.key}.description`)}
                        href={s.slug ? serviceHref(s) : undefined}
                        moreLabel={tCards("more")}
                      />
                    ) : null,
                  )}
                </div>
              </section>
            )}

            <section className="mb-12">
              <h2 className={h2} style={playfair}>{tc("forWhomTitle")}</h2>
              <ul className="grid gap-3">
                {forWhom.map((item) => (
                  <li key={item} className="flex gap-3 text-slate-600 dark:text-slate-300">
                    <Check size={20} className="mt-0.5 shrink-0 text-teal-600" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mb-12">
              <h2 className={h2} style={playfair}>{tc("stepsTitle")}</h2>
              <ol className="grid gap-4">
                {steps.map((step, i) => (
                  <li key={step} className="flex items-start gap-4 text-slate-600 dark:text-slate-300">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-50 text-sm font-bold text-teal-700 dark:bg-teal-900/40 dark:text-teal-300">
                      {i + 1}
                    </span>
                    <span className="pt-1">{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mb-8">
              <h2 className={h2} style={playfair}>{tc("faqTitle")}</h2>
              <div className="divide-y divide-slate-100 rounded-2xl border border-slate-100 dark:divide-slate-700 dark:border-slate-700">
                {faq.map((f) => (
                  <details key={f.q} className="group p-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[var(--color-dark)] dark:text-white [&::-webkit-details-marker]:hidden">
                      <h3>{f.q}</h3>
                      <ChevronDown size={18} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden />
                    </summary>
                    <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-300">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <p className="text-sm italic text-slate-500 dark:text-slate-400">{tc("disclaimer")}</p>
          </article>

          <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl bg-[#0f2a3f] p-6 text-slate-300">
              <h2 className="mb-2 text-xl font-bold text-white" style={playfair}>{tc("ctaTitle")}</h2>
              <p className="mb-5 text-sm">{tc("ctaText")}</p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mb-3 flex items-center justify-center gap-2 rounded-full bg-[#25d366] px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <WhatsAppIcon size={18} className="shrink-0" />
                {tc("book")}
              </a>
              <a
                href={`tel:${PHONE_E164}`}
                className="flex items-center justify-center gap-2 rounded-full border border-slate-600 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-teal-500 hover:text-teal-300"
              >
                <Phone size={16} />
                {PHONE_DISPLAY}
              </a>
              <div className="mt-5 grid gap-3 border-t border-slate-700 pt-5 text-sm">
                <p className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-teal-400" />{tContact("address")}</p>
                <p className="flex gap-2 whitespace-pre-line"><Clock size={16} className="mt-0.5 shrink-0 text-teal-400" />{tContact("hoursValue")}</p>
              </div>
            </div>

            {therapists.length > 0 && (
              <div className="rounded-2xl border border-slate-100 p-6 dark:border-slate-700">
                <h2 className="mb-4 font-semibold text-[var(--color-dark)] dark:text-white">{tc("therapistsTitle")}</h2>
                <ul className="grid gap-4">
                  {therapists.map((m) => (
                    <li key={m.id}>
                      <a href={`${homeHref}#about`} className="flex items-center gap-3 hover:opacity-80">
                        <Image
                          src={m.avatar}
                          alt={tTeam(`${m.key}.name`)}
                          width={56}
                          height={56}
                          className="h-14 w-14 rounded-full object-cover"
                        />
                        <span>
                          <span className="block font-semibold text-[var(--color-dark)] dark:text-white">{tTeam(`${m.key}.name`)}</span>
                          <span className="block text-xs text-slate-500 dark:text-slate-400">{tTeam(`${m.key}.role`)}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>

        {related.length > 0 && (
          <section className="bg-[var(--color-surface)] py-16">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <h2 className={h2} style={playfair}>{tc("relatedTitle")}</h2>
              <div className="grid gap-4 sm:grid-cols-3">
                {related.map((s) => (
                  <ServiceCard
                    key={s.key}
                    icon={serviceIcons[s.icon]}
                    name={s.slug ? tPages(`${s.key}.h1`) : tCards(`${s.key}.name`)}
                    description={s.onHome ? tCards(`${s.key}.description`) : tPages(`${s.key}.lead`)}
                    href={serviceHref(s)}
                    moreLabel={tCards("more")}
                  />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}
