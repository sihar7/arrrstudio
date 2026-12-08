import { Plus } from "iconoir-react";
import type { CSSProperties } from "react";
import { brandPaths, type BrandIcon } from "@/components/brand/brandPaths";
import { Catalog, Services, Studio, WebTools } from "@/config/studio";
import type { Dictionary } from "@/utils/i18n";
import Standard from "./Standard";

// Nama teknologi di config → ikon merek. SQL Server tidak ada di simple-icons, jadi digambar sendiri (tabung data).
const stackIcon: Record<string, BrandIcon | "sqlserver"> = {
  "Next.js": "nextjs",
  "Vue.js": "vue",
  React: "react",
  Laravel: "laravel",
  ".NET": "dotnet",
  "Node.js": "node",
  MySQL: "mysql",
  "SQL Server": "sqlserver",
  Luau: "luau",
};

function StackGlyph({ name }: { name: string }) {
  const key = stackIcon[name];
  if (!key || key === "sqlserver") {
    return (
      <svg aria-hidden viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6">
        <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
        <path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8" />
      </svg>
    );
  }
  const icon = brandPaths[key];
  // Warna merek muncul saat hover; merek hitam (Next.js) tetap ikut warna teks supaya terlihat di gelap.
  const hover = icon.hex === "#000000" ? undefined : ({ "--brand": icon.hex } as CSSProperties);
  return (
    <svg aria-hidden viewBox="0 0 24 24" width="22" height="22" style={hover} className="fill-current transition-colors duration-300 group-hover:fill-[var(--brand,currentColor)]">
      <path d={icon.d} />
    </svg>
  );
}

function Panel({ title, children, i, className }: { title: string; children: React.ReactNode; i: number; className?: string }) {
  return (
    <div data-reveal style={{ "--i": i } as CSSProperties} className={`glass flex flex-col rounded-[24px] p-6 sm:p-7 ${className ?? ""}`}>
      <h3 className="flex items-center gap-3 text-[12.5px] font-medium uppercase tracking-[0.16em] text-ink">
        <Plus aria-hidden width={16} height={16} strokeWidth={1.6} className="text-accent" />
        {title}
      </h3>
      {children}
    </div>
  );
}

export default function Craft({ t }: { t: Dictionary["craft"] }) {
  const counts = [
    Catalog.find((g) => g.key === "kits")?.items.length ?? 0,
    Catalog.find((g) => g.key === "tools")?.items.length ?? 0,
    WebTools.length,
    Services.length,
  ];
  const max = Math.max(...counts);

  return (
    <section id="craft" aria-label={t.stack.title} className="grid gap-4 pt-6 sm:pt-10 md:grid-cols-2 lg:grid-cols-3">
      <h2 className="sr-only">{[t.built.title, t.stack.title, t.standard.title].join(" · ")}</h2>
      <Panel title={t.built.title} i={0}>
        <ul className="mt-7 flex flex-1 flex-col justify-between gap-5">
          {t.built.rows.map((row, i) => (
            <li key={row.label}>
              <div className="flex items-baseline justify-between gap-3 text-[13.5px]">
                <span className="text-ink-2">{row.label}</span>
                <span className="tabular-nums text-ink">
                  {counts[i]} <span className="text-[12px] text-ink-3">{row.unit}</span>
                </span>
              </div>
              <div className="bar mt-2.5">
                <span style={{ "--w": counts[i] / max, "--i": i } as CSSProperties} />
              </div>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel title={t.stack.title} i={1}>
        <ul className="mt-6 grid flex-1 grid-cols-3 gap-2.5">
          {Studio.founder.stack.map((name) => (
            <li
              key={name}
              className="group flex flex-col items-center justify-center gap-2 rounded-xl border border-line bg-tile px-1 py-3.5 text-ink-2 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:text-ink"
            >
              <StackGlyph name={name} />
              <span className="text-center text-[11.5px] leading-tight">{name}</span>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel title={t.standard.title} i={2} className="md:col-span-2 lg:col-span-1">
        <Standard t={t.standard} />
      </Panel>
    </section>
  );
}
