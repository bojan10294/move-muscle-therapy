import { useTranslations } from "next-intl";
import Image from "next/image";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { team } from "@/lib/data/team";

export default function About() {
  const t = useTranslations("about");

  const stats = [
    { label: t("yearsLabel"), value: t("yearsValue") },
    { label: t("certLabel"), value: t("certValue") },
    { label: t("clientsLabel"), value: t("clientsValue") },
  ];

  return (
    <SectionWrapper id="about" className="bg-[var(--color-surface)] dark:bg-[var(--color-surface)]">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-teal-600">
              {t("subtitle")}
            </p>
            <h2
              className="mb-6 text-3xl font-bold text-[var(--color-dark)] sm:text-4xl"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              {t("title")}
            </h2>
            <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t("body")}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl bg-white p-4 text-center shadow-sm border border-slate-100 dark:bg-slate-800 dark:border-slate-700"
              >
                <p
                  className="text-2xl font-bold text-teal-600 dark:text-teal-400"
                  style={{ fontFamily: "var(--font-playfair), serif" }}
                >
                  {s.value}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <h3
            className="mb-8 text-2xl font-bold text-[var(--color-dark)] sm:text-3xl"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            {t("team.title")}
          </h3>

          <div className="grid gap-8 md:grid-cols-2">
            {team.map((member, i) => {
              const base = `team.members.${member.key}`;
              const name = t(`${base}.name`);
              const tags = t.raw(`${base}.tags`) as string[];

              return (
                <article
                  key={member.id}
                  className="flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800"
                >
                  <div className="relative aspect-[4/3] shrink-0">
                    <Image
                      src={member.image}
                      alt={`${name} — ${t(`${base}.role`)}`}
                      fill
                      className={`object-cover ${member.imagePosition}`}
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 600px"
                      priority={i === 0}
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-teal-600 dark:text-teal-400">
                      {t(`${base}.role`)}
                    </p>
                    <h4
                      className="text-xl font-bold text-[var(--color-dark)]"
                      style={{ fontFamily: "var(--font-playfair), serif" }}
                    >
                      {name}
                      {t.has(`${base}.nickname`) && (
                        <span className="ml-2 text-base font-normal italic text-slate-500 dark:text-slate-400">
                          {t(`${base}.nickname`)}
                        </span>
                      )}
                    </h4>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {t(`${base}.bio`)}
                    </p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700 dark:bg-teal-900/40 dark:text-teal-300"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
