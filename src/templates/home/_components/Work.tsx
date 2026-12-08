import Image from "next/image";
import { ArrowUpRight } from "iconoir-react";
import type { CSSProperties } from "react";
import { Works } from "@/config/studio";
import { Url } from "@/Url/Url";
import type { Dictionary } from "@/utils/i18n";
import SectionHead from "./SectionHead";

// Tiga web buatan ARR: nomor · nama dua baris · satu kalimat · dua tag, visual sinematik di kanan.
// Seluruh kartu = satu tautan ke produknya.
export default function Work({ t }: { t: Dictionary["work"] }) {
  return (
    <section id="work" aria-labelledby="work-title" className="flex flex-col gap-4 pt-6 sm:pt-10">
      <SectionHead
        id="work-title"
        title={t.title}
      />
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Works.map((w, i) => {
          const item = t.items[w.id];
          return (
            <li key={w.id} data-reveal style={{ "--i": i } as CSSProperties} className="">
              <a
                href={Url[w.href]}
                target="_blank"
                rel="noopener"
                aria-label={`${t.visit} ${item.name.join(" ")}`}
                className="work-card glass group relative flex h-full min-h-[264px] overflow-hidden rounded-[22px] p-6"
              >
                <div className="media absolute inset-y-0 right-0 w-[60%] bg-transparent light:inset-y-3 light:right-3 light:w-[52%] light:rounded-2xl light:bg-[#060b1c]">
                  <Image
                    src={w.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 260px, (min-width: 768px) 30vw, 64vw"
                    className="work-img object-cover object-center"
                  />
                </div>

                <div className="relative flex max-w-[52%] flex-col light:max-w-[44%]">
                  <span className="text-[13px] tabular-nums text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="display mt-6 text-[17px] leading-[1.25] text-ink">
                    {item.name[0]}
                    <br />
                    {item.name[1]}
                  </h3>
                  <p className="mt-4 text-[13px] leading-relaxed text-ink-2">{item.text}</p>
                  <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                    {item.tags.map((tag) => (
                      <li key={tag} className="rounded-md border border-line bg-tile px-2.5 py-1 text-[11px] text-ink-2">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <span aria-hidden className="work-go on-dark absolute right-4 top-4 grid size-10 place-items-center rounded-full border border-line-strong bg-[rgb(5_10_26/0.5)] text-ink">
                  <ArrowUpRight width={16} height={16} strokeWidth={1.8} />
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
