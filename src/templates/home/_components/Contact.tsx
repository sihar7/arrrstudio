import Image from "next/image";
import { ArrowRight, Globe, MapPin, Shop } from "iconoir-react";
import { brandPaths, type BrandIcon } from "@/components/brand/brandPaths";
import { qrStore } from "@/components/brand/qrStore";
import { Mark } from "@/components/brand/Logo";
import { robloxProfile, Team } from "@/config/studio";
import { host, Url } from "@/Url/Url";
import type { Dictionary } from "@/utils/i18n";

function Brand({ name, size = 18 }: { name: BrandIcon; size?: number }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" width={size} height={size} className="fill-current">
      <path d={brandPaths[name].d} />
    </svg>
  );
}

const socials = [
  { label: "Discord", href: Url.discord, icon: "discord" },
  { label: "GitHub", href: Url.founderGithub, icon: "github" },
  { label: "Roblox", href: robloxProfile(Team.arrr.userId), icon: "roblox" },
] as const;

// Penutup: ajakan + daftar kontak + kristal + QR ke toko. Semua tautan nyata, tanpa formulir.
export default function Contact({ t }: { t: Dictionary["contact"] }) {
  const rows = [
    { icon: <Brand name="discord" />, label: host(Url.discord) + "/mtn3YmwjV", href: Url.discord },
    { icon: <Shop aria-hidden width={18} height={18} strokeWidth={1.5} />, label: host(Url.store), href: Url.store },
    { icon: <Globe aria-hidden width={18} height={18} strokeWidth={1.5} />, label: host(Url.converter), href: Url.converter },
    { icon: <MapPin aria-hidden width={18} height={18} strokeWidth={1.5} />, label: t.city },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" data-reveal className="glass relative mt-6 grid gap-6 overflow-hidden rounded-[28px] p-6 sm:mt-10 sm:p-9 lg:grid-cols-[1.1fr_1.15fr_0.6fr_0.8fr] lg:items-center lg:gap-8">
      <div className="flex flex-col">
        <h2 id="contact-title" className="display text-[clamp(1.45rem,2.6vw,1.95rem)] leading-[1.15] text-ink">
          {t.title[0]}
          <br />
          {t.title[1]}
        </h2>
        <p className="mt-5 max-w-[24rem] text-[14.5px] leading-relaxed text-ink-2">{t.text}</p>
        <a href={Url.discord} target="_blank" rel="noopener" className="btn btn-primary mt-7 self-start">
          {t.cta}
          <ArrowRight aria-hidden width={16} height={16} strokeWidth={1.8} className="btn-arrow" />
        </a>
      </div>

      <div className="relative z-10 rounded-[20px] border border-line bg-tile p-6">
        <h3 className="label text-ink">{t.list}</h3>
        <ul className="mt-4 flex flex-col">
          {rows.map((r) => (
            <li key={r.label}>
              {r.href ? (
                <a href={r.href} target="_blank" rel="noopener" className="flex min-h-11 items-center gap-4 text-[14px] text-ink-2 transition-colors hover:text-accent">
                  <span className="text-ink-3">{r.icon}</span>
                  {r.label}
                </a>
              ) : (
                <p className="flex min-h-11 items-center gap-4 text-[14px] text-ink-2">
                  <span className="text-ink-3">{r.icon}</span>
                  {r.label}
                </p>
              )}
            </li>
          ))}
        </ul>
        <ul className="mt-5 flex gap-2.5">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener" aria-label={s.label} title={s.label} className="icon-round">
                <Brand name={s.icon} size={17} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div aria-hidden className="pointer-events-none relative hidden h-full min-h-[220px] lg:block">
        <Image src="/nova/crystal.webp" alt="" width={900} height={818} sizes="360px" className="crystal absolute left-1/2 top-1/2 w-[260%] max-w-none -translate-x-1/2 -translate-y-1/2 -rotate-[28deg]" />
      </div>

      <div className="relative z-10 flex items-center gap-5 rounded-[20px] border border-line bg-tile p-5 lg:flex-col lg:items-start">
        <div className="flex flex-col">
          <h3 className="label text-ink">{t.qrTitle}</h3>
          <p className="mt-2 text-[13px] leading-snug text-ink-3">{t.qrText}</p>
        </div>
        <a href={Url.store} target="_blank" rel="noopener" aria-label={t.qrAlt} className="relative ml-auto grid shrink-0 place-items-center rounded-xl bg-white p-2.5 lg:ml-0">
          <svg role="img" aria-label={t.qrAlt} viewBox={qrStore.viewBox} width="112" height="112" shapeRendering="crispEdges">
            <path d={qrStore.d} stroke="#0a1430" />
          </svg>
          <span className="on-dark absolute grid size-9 place-items-center rounded-md bg-[#0a1330]">
            <Mark height={16} shine={false} />
          </span>
        </a>
      </div>
    </section>
  );
}
