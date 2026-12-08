import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "iconoir-react";
import type { CSSProperties } from "react";
import { Team } from "@/config/studio";
import { Url } from "@/Url/Url";
import type { Dictionary } from "@/utils/i18n";

const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

// Panel kaca besar: teks kiri, potret avatar Roblox pendiri di kanan yang menembus tepi atas panel.
// Cincin "gulir" menempel di sudut kanan bawah, setengah keluar panel.
export default function Hero({ t }: { t: Dictionary["hero"] }) {
  const arrr = Team.arrr;
  return (
    <section id="studio" aria-labelledby="hero-title" className="relative lg:mt-6">
      <div className="glass relative grid rounded-[28px] lg:min-h-[540px] lg:grid-cols-[1.08fr_1fr]">
        {/* Potret: di HP di atas teks, di desktop menembus tepi atas panel. */}
        <div className="relative order-first h-[min(108vw,460px)] overflow-hidden rounded-t-[27px] lg:absolute lg:-top-10 lg:bottom-0 lg:right-0 lg:h-auto lg:w-[50%] lg:overflow-visible lg:rounded-none">
          <div className="media portrait absolute inset-0 lg:rounded-tr-[27px] lg:rounded-br-[27px] light:lg:inset-4 light:lg:top-14 light:lg:rounded-[20px]">
            <Image
              src={arrr.portrait}
              alt={t.portraitAlt}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 620px, 100vw"
              className="object-cover object-[50%_18%]"
            />
          </div>

          <p className="on-dark hero-in absolute left-5 top-5 flex items-center gap-3 rounded-full border border-line-strong bg-[rgb(5_10_26/0.55)] py-1.5 pl-1.5 pr-4 text-ink lg:left-[18%] lg:top-16" style={stagger(5)}>
            <Image src={arrr.head} alt="" width={30} height={30} className="rounded-full bg-[#16245a]" />
            <span className="flex flex-col leading-tight">
              <span className="text-[13px] font-medium">{arrr.display}</span>
              <span className="text-[11px] text-ink-3">
                @{arrr.username} · {t.who}
              </span>
            </span>
          </p>

          <p className="on-dark glass hero-in absolute bottom-5 left-5 flex items-center gap-3 rounded-2xl px-4 py-3 text-ink lg:-left-10 lg:bottom-16" style={stagger(6)}>
            <span className="flex flex-col text-[11px] font-medium uppercase leading-snug tracking-[0.14em]">
              <span>{t.status[0]}</span>
              <span className="text-ink-2">{t.status[1]}</span>
            </span>
            <span className="dot dot-live" aria-hidden />
          </p>
        </div>

        <div className="relative z-10 flex flex-col justify-center px-6 py-10 sm:px-10 lg:py-16 lg:pl-14 lg:pr-0">
          <p className="hero-in label flex items-center gap-3 text-accent" style={stagger(0)}>
            <span className="dot" aria-hidden />
            {t.eyebrow}
          </p>
          <h1 id="hero-title" className="mt-6">
            <span className="hero-in display title-chrome block text-[clamp(2.1rem,6.4vw,4.6rem)]" style={stagger(1)}>
              {t.title[0]}
            </span>
            <span className="hero-in title-thin mt-2 block text-[clamp(1.9rem,5.6vw,4rem)] text-ink-2" style={stagger(2)}>
              {t.title[1]}
            </span>
          </h1>
          <p className="hero-in mt-6 max-w-[30rem] text-[16px] leading-relaxed text-ink-2 sm:text-[17px]" style={stagger(3)}>
            {t.lead}
          </p>
          <div className="hero-in mt-9 flex flex-wrap gap-3" style={stagger(4)}>
            <a href="#work" className="btn btn-primary">
              {t.primary}
              <ArrowRight aria-hidden width={16} height={16} strokeWidth={1.8} className="btn-arrow" />
            </a>
            <a href={Url.store} target="_blank" rel="noopener" className="btn btn-ghost">
              {t.secondary}
              <ArrowUpRight aria-hidden width={16} height={16} strokeWidth={1.8} className="btn-arrow" />
            </a>
          </div>
        </div>
      </div>

      <a
        href="#work"
        aria-label={t.scroll.replace(" ·", "")}
        className="dial glass absolute -bottom-12 right-6 z-20 hidden size-[112px] place-items-center rounded-full text-ink lg:grid"
      >
        <svg aria-hidden viewBox="0 0 112 112" className="dial-text absolute inset-0 size-full">
          <defs>
            <path id="dial-path" d="M56 56 m-42 0 a42 42 0 1 1 84 0 a42 42 0 1 1 -84 0" />
          </defs>
          <text className="fill-ink-2 text-[8.6px] font-medium uppercase tracking-[0.28em]">
            <textPath href="#dial-path" textLength="262" lengthAdjust="spacing">
              {t.scroll}
            </textPath>
          </text>
        </svg>
        <span aria-hidden className="relative grid size-11 place-items-center rounded-full border border-line-strong">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.2">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 1v6M12 17v6M1 12h6M17 12h6" />
          </svg>
        </span>
      </a>
    </section>
  );
}
