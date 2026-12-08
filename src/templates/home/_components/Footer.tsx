import { ArrowUp } from "iconoir-react";
import { Studio } from "@/config/studio";
import type { Dictionary } from "@/utils/i18n";

export default function Footer({ t }: { t: Dictionary["footer"] }) {
  return (
    <footer className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-2 px-4 pb-8 pt-4 text-[12px] text-ink-3 sm:grid-cols-3 sm:px-7">
      <p>
        © {Studio.foundedYear} {Studio.name}. {t.rights}
      </p>
      <a href="#studio" className="group flex min-h-11 items-center gap-2 uppercase tracking-[0.16em] text-ink-2 transition-colors hover:text-ink sm:justify-self-center">
        <ArrowUp aria-hidden width={15} height={15} strokeWidth={1.6} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
        {t.top}
      </a>
      <p className="uppercase tracking-[0.16em] sm:justify-self-end">{t.tagline}</p>
    </footer>
  );
}
