import Image from "next/image";
import { ArrowUpRight } from "iconoir-react";
import { robloxProfile, Team as People } from "@/config/studio";
import { Url } from "@/Url/Url";
import type { Dictionary } from "@/utils/i18n";
import SectionHead from "./SectionHead";

function Handle({ display, username, role }: { display: string; username: string; role: string }) {
  return (
    <div className="flex min-w-0 flex-col">
      <span className="label text-accent">{role}</span>
      <span className="display mt-2 truncate text-[clamp(1.05rem,2vw,1.35rem)] text-ink">{display}</span>
      <span className="mt-1 text-[13px] text-ink-3">@{username}</span>
    </div>
  );
}

function OutLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" className="btn btn-ghost btn-sm">
      {children}
      <ArrowUpRight aria-hidden width={14} height={14} strokeWidth={1.8} className="btn-arrow" />
    </a>
  );
}

// Dua orang di balik studio: pendiri (cerita asal-usul) dan support system ARR (potret avatar).
// Potret pendiri sudah tampil di hero, jadi di sini cukup foto kepala.
export default function Team({ t }: { t: Dictionary["team"] }) {
  const { arrr, zeze } = People;
  return (
    <section id="team" aria-labelledby="team-title" className="flex flex-col gap-4 pt-6 sm:pt-10">
      <SectionHead id="team-title" title={t.title} />
      <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <article data-reveal className="glass flex flex-col rounded-[24px] p-6 sm:p-9">
          <div className="flex items-center gap-4">
            <Image src={arrr.head} alt="" width={64} height={64} className="shrink-0 rounded-full border border-line-strong bg-[#16245a]" />
            <Handle display={arrr.display} username={arrr.username} role={t.arrr.role} />
          </div>
          <p className="mt-7 max-w-[40rem] text-[15.5px] leading-[1.75] text-ink-2">{t.arrr.story}</p>
          <div className="mt-auto flex flex-wrap gap-2 pt-8">
            <OutLink href={robloxProfile(arrr.userId)}>{t.profile}</OutLink>
            <OutLink href={Url.founderPortfolio}>{t.arrr.portfolio}</OutLink>
            <OutLink href={Url.founderGithub}>{t.arrr.github}</OutLink>
          </div>
        </article>

        <article data-reveal style={{ "--i": 1 } as React.CSSProperties} className="glass grid grid-cols-[0.9fr_1fr] gap-5 rounded-[24px] p-3 pr-6 sm:gap-7">
          <div className="media relative aspect-[3/4] rounded-[18px]">
            <Image src={zeze.portrait} alt={t.zeze.alt} fill sizes="(min-width: 1024px) 240px, 45vw" className="object-cover object-top" />
          </div>
          <div className="flex flex-col py-4">
            <Handle display={zeze.display} username={zeze.username} role={t.zeze.role} />
            <p className="mt-5 text-[14.5px] leading-relaxed text-ink-2">{t.zeze.text}</p>
            <div className="mt-auto pt-6">
              <OutLink href={robloxProfile(zeze.userId)}>{t.profile}</OutLink>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
