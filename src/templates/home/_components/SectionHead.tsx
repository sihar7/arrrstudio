import type { ReactNode } from "react";

// Judul section kecil: titik biru + label kapital, aksi opsional di kanan.
export default function SectionHead({ id, title, action }: { id: string; title: string; action?: ReactNode }) {
  return (
    <div className="flex min-h-11 items-center justify-between gap-4 px-1">
      <h2 id={id} className="flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.16em] text-ink">
        <span className="dot" aria-hidden />
        {title}
      </h2>
      {action}
    </div>
  );
}
