"use client";

import { Menu, Xmark } from "iconoir-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Mark, Wordmark } from "@/components/brand/Logo";
import LangSwitch from "@/components/shared/LangSwitch";
import ThemeToggle from "@/components/shared/ThemeToggle";
import { Url } from "@/Url/Url";
import type { Dictionary, Locale } from "@/utils/i18n";
import { cn } from "@/lib/utils";
import { sections, type SectionId } from "../_constants/sections";

// Logo kiri · menu tengah (garis biru menandai section yang sedang dibaca) · bahasa, tema, Discord kanan.
// Sembunyi saat menggulir turun, muncul saat naik. Menu HP dipasang sekali — buka/tutup hanya atribut.
export default function Header({ lang, t }: { lang: Locale; t: Dictionary["nav"] }) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<SectionId>("studio");
  const button = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        setScrolled(y > 24);
        if (Math.abs(y - last) > 4) {
          setHidden(y > 320 && y > last);
          last = y;
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Section aktif = yang melintasi garis 40% tinggi layar.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id as SectionId);
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) button.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!open) return;
    sheet.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const onPointer = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!sheet.current?.contains(target) && !button.current?.contains(target)) close(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [open, close]);

  return (
    <div data-menu={open ? "open" : "closed"}>
      <a href="#main" className="sr-only z-[90] rounded-lg bg-accent-strong px-4 py-3 text-on-accent focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        {t.skip}
      </a>

      <header
        data-hidden={hidden && !open ? "true" : "false"}
        className="site-header fixed inset-x-0 top-0 z-[60] px-3 pt-3 sm:px-6"
      >
        <div
          className={cn(
            "mx-auto flex h-16 max-w-[1240px] items-center gap-3 rounded-2xl px-3 transition-[background,box-shadow,border-color] duration-300 sm:px-5",
            scrolled || open ? "glass" : "border border-transparent",
          )}
        >
          <a href={`/${lang}#studio`} aria-label={t.home} className="flex shrink-0 items-center gap-3 text-ink">
            <Mark height={24} />
            <Wordmark height={13} className="hidden sm:block" />
          </a>

          <nav aria-label={t.menu} className="mx-auto hidden lg:block">
            <ul className="flex items-center">
              {sections.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} aria-current={active === id ? "true" : undefined} className="nav-link">
                    {t[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-1 lg:ml-0">
            <LangSwitch lang={lang} label={t.language} />
            <ThemeToggle label={t.theme} />
            <a href={Url.discord} target="_blank" rel="noopener" className="btn btn-ghost btn-sm ml-2 hidden sm:inline-flex">
              {t.cta}
            </a>
            <button
              ref={button}
              type="button"
              onClick={() => (open ? close() : setOpen(true))}
              aria-expanded={open}
              aria-controls="site-sheet"
              aria-label={open ? t.close : t.menu}
              className="grid size-11 cursor-pointer place-items-center rounded-xl text-ink transition-colors hover:text-accent lg:hidden"
            >
              {open ? <Xmark aria-hidden width={22} height={22} strokeWidth={1.6} /> : <Menu aria-hidden width={22} height={22} strokeWidth={1.6} />}
            </button>
          </div>
        </div>

        <div id="site-sheet" ref={sheet} inert={!open} className="sheet glass mx-auto mt-2 max-w-[1240px] rounded-2xl p-2 lg:hidden">
          <ul>
            {sections.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => close(false)}
                  aria-current={active === id ? "true" : undefined}
                  className="flex min-h-12 items-center justify-between rounded-xl px-4 text-[13px] font-medium uppercase tracking-[0.14em] text-ink-2 transition-colors hover:bg-tile hover:text-ink aria-[current=true]:text-ink"
                >
                  {t[id]}
                  {active === id && <span className="dot" aria-hidden />}
                </a>
              </li>
            ))}
          </ul>
          <a href={Url.discord} target="_blank" rel="noopener" className="btn btn-primary mt-2 w-full sm:hidden">
            {t.cta}
          </a>
        </div>
      </header>
    </div>
  );
}
