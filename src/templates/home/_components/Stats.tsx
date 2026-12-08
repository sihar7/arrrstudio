import { BoxIso, Calendar, Group, Planet } from "iconoir-react";
import type { CSSProperties } from "react";
import type { Dictionary } from "@/utils/i18n";

const icons = [Calendar, BoxIso, Planet, Group];
// Tahun dihitung dari angka dekat (bukan dari nol) supaya animasinya tidak berputar lama.
const from = (n: number) => (n > 1000 ? n - 26 : 0);

// Pita angka: empat fakta studio yang bisa dicek + satu kutipan pendiri.
export default function Stats({ t }: { t: Dictionary["stats"] }) {
  return (
    <section aria-label={t.by} data-reveal className="glass grid grid-cols-2 rounded-[24px] lg:grid-cols-[repeat(4,1fr)_1.35fr]">
      {t.items.map((s, i) => {
        const Icon = icons[i];
        return (
          <div
            key={s.label.join(" ")}
            className="flex flex-col gap-4 border-line p-6 max-lg:[&:nth-child(-n+2)]:border-b max-lg:odd:border-r sm:p-8 lg:border-r"
          >
            <Icon aria-hidden width={22} height={22} strokeWidth={1.4} className="text-accent" />
            <p className="flex flex-col gap-2">
              <span className="text-[clamp(2rem,4vw,2.6rem)] font-extralight leading-none tracking-tight text-ink tabular-nums">
                <span aria-hidden className="count" style={{ "--to": s.value, "--from": from(s.value) } as CSSProperties} />
                {s.suffix && <span aria-hidden>{s.suffix}</span>}
                <span className="sr-only">
                  {s.value}
                  {s.suffix}
                </span>
              </span>
              <span className="text-[11.5px] font-medium uppercase leading-snug tracking-[0.14em] text-ink-3">
                {s.label[0]}
                <br />
                {s.label[1]}
              </span>
            </p>
          </div>
        );
      })}
      <figure className="col-span-2 flex flex-col justify-center gap-3 border-t border-line p-6 sm:p-8 lg:col-span-1 lg:border-t-0">
        <blockquote className="text-[15px] leading-relaxed text-ink-2">
          {/* Kutip menempel ke kata pertama & terakhir (tanpa celah, tidak pernah jatuh sendirian). */}
          <p>
            <span aria-hidden className="mr-0.5 font-medium text-accent">“</span>
            {t.quote[0]} {t.quote[1]}{" "}
            <strong className="whitespace-nowrap font-medium text-ink">
              {t.quote[2]}
              <span aria-hidden className="ml-0.5 text-accent">”</span>
            </strong>
          </p>
        </blockquote>
        <figcaption className="text-[13px] text-ink-3">— {t.by}</figcaption>
      </figure>
    </section>
  );
}
