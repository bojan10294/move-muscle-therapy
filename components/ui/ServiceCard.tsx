import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

interface Props {
  icon: LucideIcon;
  name: string;
  description: string;
  /** Internal path of the service page; the card becomes a link when set */
  href?: string;
  moreLabel?: string;
}

const cardClass =
  "group flex h-full flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-teal-200 hover:shadow-md hover:-translate-y-1 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-teal-700";

export default function ServiceCard({ icon: Icon, name, description, href, moreLabel }: Props) {
  const body = (
    <>
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600 transition-colors group-hover:bg-teal-100 dark:bg-teal-900/40 dark:text-teal-400 dark:group-hover:bg-teal-900/60">
        <Icon size={24} strokeWidth={1.75} />
      </div>
      <div className="flex flex-1 flex-col">
        <h3 className="mb-1.5 font-semibold text-[var(--color-dark)] dark:text-white">{name}</h3>
        <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">{description}</p>
        {href && moreLabel && (
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-600 dark:text-teal-400">
            {moreLabel}
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
          </span>
        )}
      </div>
    </>
  );

  return href ? (
    <Link href={href} className={cardClass}>
      {body}
    </Link>
  ) : (
    <div className={cardClass}>{body}</div>
  );
}
