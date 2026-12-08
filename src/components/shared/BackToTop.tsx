"use client";

import { ArrowUp } from "iconoir-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// Tombol bulat kaca di pojok kanan bawah: muncul setelah hero terlewati, cincinnya terisi sesuai progres scroll.
// Satu listener scroll (rAF), dilepas saat unmount.
export default function BackToTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);
  const ring = useRef<SVGCircleElement>(null);

  useEffect(() => {
    let raf = 0;
    // Footer sudah punya tautan "Kembali ke atas" — tombol mengambang disembunyikan di sana supaya tidak menutupi teks.
    let atFooter = false;
    const footer = document.querySelector("footer");
    const io = new IntersectionObserver(([e]) => {
      atFooter = e.isIntersecting;
      onScroll();
    });
    if (footer) io.observe(footer);
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      setVisible(y > window.innerHeight * 0.9 && !atFooter);
      ring.current?.style.setProperty("stroke-dashoffset", String(1 - (max > 0 ? y / max : 0)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label={label}
      title={label}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={cn(
        "to-top glass group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-40 grid size-12 cursor-pointer place-items-center rounded-full text-ink transition-[opacity,transform,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-accent active:scale-90 sm:right-6",
        visible ? "opacity-100" : "pointer-events-none translate-y-6 opacity-0",
      )}
    >
      <svg aria-hidden viewBox="0 0 48 48" className="absolute inset-0 size-full">
        <circle ref={ring} cx="24" cy="24" r="22.5" fill="none" stroke="var(--accent)" strokeWidth="1.5" pathLength={1} strokeDasharray="1" strokeDashoffset="1" transform="rotate(-90 24 24)" />
      </svg>
      <ArrowUp aria-hidden width={18} height={18} strokeWidth={1.6} className="relative transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  );
}
