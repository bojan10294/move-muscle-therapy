import { useTranslations } from "next-intl";
import Image from "next/image";
import InstagramIcon from "@/components/ui/InstagramIcon";
import { Link } from "@/i18n/navigation";
import { servicePages } from "@/lib/data/services";
import { INSTAGRAM_URL, PHONE_DISPLAY, PHONE_E164 } from "@/lib/site";

export default function Footer() {
  const t = useTranslations("footer");
  const tPages = useTranslations("servicePages");
  const tContact = useTranslations("contact");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-[#0f2a3f] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.2fr_2fr_1.2fr]">
          <div className="text-center md:text-left">
            <Image
              src="/images/mmtherapy-logo.png"
              alt="Move & Muscle Therapy"
              width={200}
              height={66}
              className="mx-auto mb-2 h-14 w-auto object-contain md:mx-0"
            />
            <p className="text-sm text-slate-400">{t("tagline")}</p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="mt-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 text-slate-400 transition-colors hover:border-teal-500 hover:text-teal-400"
            >
              <InstagramIcon size={18} />
            </a>
          </div>

          <nav aria-label={t("servicesTitle")}>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-teal-400">
              {t("servicesTitle")}
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {servicePages.map((s) => (
                <li key={s.key}>
                  <Link
                    href={`/${s.slug.sr}`}
                    className="text-slate-400 transition-colors hover:text-teal-400"
                  >
                    {tPages(`${s.key}.h1`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="text-sm">
            <p className="mb-3 font-semibold uppercase tracking-widest text-teal-400">
              {t("contactTitle")}
            </p>
            <p className="text-slate-400">{t("address")}</p>
            <a href={`tel:${PHONE_E164}`} className="mt-1 block text-slate-400 hover:text-teal-400">
              {PHONE_DISPLAY}
            </a>
            <p className="mt-3 whitespace-pre-line text-slate-400">{tContact("hoursValue")}</p>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
          {t("copyright", { year })}
        </div>
      </div>
    </footer>
  );
}
