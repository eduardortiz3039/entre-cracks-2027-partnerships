"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";
import { usePresentation } from "./PresentationProvider";
import { X, ImageIcon } from "lucide-react";
import type { Media } from "@/data/site";

/* Marca .in-view cuando entra al viewport (no bloquea scroll) */
export function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, seen };
}

export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "p" | "li" | "span" }) {
  const { ref, seen } = useInView<HTMLElement>(0.15);
  const Comp = Tag as any;
  return <Comp ref={ref} style={{ "--d": `${delay}s` } as CSSProperties} className={`reveal ${seen ? "in-view" : ""} ${className}`}>{children}</Comp>;
}

/** Titular con máscara: cada línea sube. Pasa las líneas como array. */
export function MaskTitle({ lines, className = "", as: Tag = "h2" }: { lines: string[]; className?: string; as?: "h1" | "h2" | "h3" }) {
  const { ref, seen } = useInView<HTMLElement>(0.2);
  const Comp = Tag as any;
  return (
    <Comp ref={ref} className={`display ${seen ? "in-view" : ""} ${className}`}>
      {lines.map((l, i) => (
        <span key={i} className="mask-line" style={{ "--d": `${i * 0.12}s` } as CSSProperties}><span>{l}</span></span>
      ))}
    </Comp>
  );
}

const ChapterIdCtx = createContext<string | null>(null);

export function Eyebrow({ n, children }: { n?: string; children: ReactNode }) {
  const id = useContext(ChapterIdCtx);
  const { chapters } = usePresentation();
  const auto = chapters.find((c) => c.id === id)?.n;
  n = auto ?? n;
  return (
    <p className="eyebrow flex items-center gap-4">
      {n && <span className="text-ember">{n}</span>}
      <span className="h-px w-10 bg-white/25" />
      {children}
    </p>
  );
}

export function Chapter({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} data-chapter={id} className={`chapter relative min-h-[100svh] w-full scroll-mt-0 px-5 py-24 sm:px-10 lg:pl-20 lg:pr-32 ${className}`}>
      <ChapterIdCtx.Provider value={id}>{children}</ChapterIdCtx.Provider>
    </section>
  );
}

/** Imagen real si existe; si no, placeholder atractivo (sin imágenes ajenas). */
export function Photo({ media, label, className = "", onOpen }: { media?: Media | null; label: string; className?: string; onOpen?: () => void }) {
  if (media?.src) {
    // eslint-disable-next-line @next/next/no-img-element
    const img = <img src={media.src} alt={media.alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />;
    return onOpen ? (
      <button onClick={onOpen} aria-label={`Ampliar: ${media.alt}`} className={`group overflow-hidden ${className}`}>{img}</button>
    ) : <div className={`group overflow-hidden ${className}`}>{img}</div>;
  }
  return (
    <div className={`placeholder-bg relative flex items-end overflow-hidden border border-white/10 ${className}`} role="img" aria-label={`Espacio reservado: ${label}`}>
      <ImageIcon className="absolute right-4 top-4 h-5 w-5 text-white/25" aria-hidden />
      <span className="p-4 text-[.68rem] uppercase tracking-[.25em] text-white/40">{label}</span>
    </div>
  );
}

export function Lightbox({ items, index, onClose, onIndex }: { items: Media[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  useEffect(() => {
    if (index === null) return;
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % items.length);
      if (e.key === "ArrowLeft") onIndex((index - 1 + items.length) % items.length);
      e.stopPropagation();
    };
    window.addEventListener("keydown", h, true);
    return () => window.removeEventListener("keydown", h, true);
  }, [index, items.length, onClose, onIndex]);
  if (index === null || !items[index]) return null;
  const m = items[index];
  return (
    <div role="dialog" aria-modal="true" aria-label="Galería" className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4" onClick={onClose}>
      <button aria-label="Cerrar" onClick={onClose} className="absolute right-5 top-5 rounded-full border border-white/30 p-2 hover:bg-white/10"><X className="h-5 w-5" /></button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={m.src ?? ""} alt={m.alt} className="max-h-[85vh] max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
      {m.caption && <p className="absolute bottom-6 text-sm text-white/70">{m.caption}</p>}
    </div>
  );
}

/* Cifras animadas */
export function CountUp({ to, prefix = "", suffix = "", className = "" }: { to: number; prefix?: string; suffix?: string; className?: string }) {
  const { ref, seen } = useInView<HTMLSpanElement>(0.4);
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setV(to); return; }
    const start = performance.now(); const dur = 1600; let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setV(Math.round(to * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return <span ref={ref} className={className} aria-label={`${prefix}${to}${suffix}`}>{prefix}{v}{suffix}</span>;
}

export function Tag({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "ember" | "violet" }) {
  const t = { neutral: "border-white/20 text-white/60", ember: "border-ember/60 text-ember", violet: "border-violet-ec/60 text-violet-ec" }[tone];
  return <span className={`inline-block rounded-full border px-3 py-1 text-[.65rem] uppercase tracking-[.2em] ${t}`}>{children}</span>;
}
