import { useTranslations } from "next-intl";
import SectionWrapper from "@/components/ui/SectionWrapper";
import ServiceCard from "@/components/ui/ServiceCard";
import { services, serviceHref } from "@/lib/data/services";
import { serviceIcons } from "@/lib/serviceIcons";

export default function Services() {
  const t = useTranslations("services");

  return (
    <SectionWrapper id="services" className="bg-white dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-teal-600">
            {t("subtitle")}
          </p>
          <h2
            className="text-3xl font-bold text-[var(--color-dark)] sm:text-4xl"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            {t("title")}
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services
            .filter((s) => s.onHome)
            .map((s) => (
              <ServiceCard
                key={s.key}
                icon={serviceIcons[s.icon]}
                name={t(`${s.key}.name`)}
                description={t(`${s.key}.description`)}
                href={serviceHref(s)}
                moreLabel={t("more")}
              />
            ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
