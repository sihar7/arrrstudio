"use client";

import { useState } from "react";
import type { Dictionary } from "@/utils/i18n";
import { cn } from "@/lib/utils";

// Kubus kaca berputar dengan tiga janji di sekelilingnya (atas, kiri, kanan). Pilih satu → penjelasannya
// tampil di bawah kubus. Satu state, tanpa listener tambahan.
const spots = ["left-1/2 top-0 -translate-x-1/2 items-center text-center", "bottom-6 left-0 items-start text-left", "bottom-6 right-0 items-end text-right"];

export default function Standard({ t }: { t: Dictionary["craft"]["standard"] }) {
  const [active, setActive] = useState(0);
  const item = t.items[active];

  return (
    <div className="mt-4 flex flex-1 flex-col">
      <div className="relative h-[232px]">
        <div aria-hidden className="cube-glow absolute left-1/2 top-[54%] size-44 -translate-x-1/2 -translate-y-1/2 rounded-full" />
        <div aria-hidden className="cube-stage absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2">
          <div className="cube" style={{ "--s": "78px" } as React.CSSProperties}>
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
        <div role="group" aria-label={t.hint}>
          {t.items.map((it, i) => (
            <button
              key={it.title}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={cn("pillar group absolute flex min-h-11 cursor-pointer flex-col justify-center gap-1 px-1", spots[i])}
            >
              <span className="flex items-center gap-2 text-[13px] font-medium text-ink">
                <span className="size-1.5 rounded-full bg-ink-3 group-aria-pressed:bg-accent group-aria-pressed:shadow-[0_0_10px_var(--accent)]" aria-hidden />
                {it.title}
              </span>
              <span className="text-[11.5px] text-ink-3">{it.meta}</span>
            </button>
          ))}
        </div>
      </div>
      <p aria-live="polite" className="mt-3 min-h-[4.8em] border-t border-line pt-4 text-[13.5px] leading-relaxed text-ink-2">
        {item.text}
      </p>
    </div>
  );
}
