"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { chaptersFor, profiles, type ChapterItem, type ProfileId } from "@/data/profiles";
import { chapterBackgrounds } from "@/lib/scroll-store";

type Mode = "exploracion" | "presentacion";
interface Ctx {
  mode: Mode;
  setMode: (m: Mode) => void;
  active: number;
  progress: number;
  goTo: (index: number) => void;
  goToId: (id: string) => boolean;
  next: () => void;
  prev: () => void;
  reduced: boolean;
  chapters: ChapterItem[];
  profile: ProfileId;
}
const PresentationCtx = createContext<Ctx | null>(null);
export const usePresentation = () => {
  const c = useContext(PresentationCtx);
  if (!c) throw new Error("usePresentation fuera de PresentationProvider");
  return c;
};

const isTyping = (t: EventTarget | null) => {
  const el = t as HTMLElement | null;
  return !!el && (["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName) || el.isContentEditable);
};

export default function PresentationProvider({ children, profile = "general" }: { children: React.ReactNode; profile?: ProfileId }) {
  const chapters = useMemo(() => chaptersFor(profile), [profile]);
  const [mode, setModeState] = useState<Mode>("exploracion");
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [reduced, setReduced] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const activeRef = useRef(0);
  const modeRef = useRef<Mode>("exploracion");
  activeRef.current = active;
  modeRef.current = mode;

  /* prefers-reduced-motion */
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const h = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);

  /* Lenis + ScrollTrigger (solo en modo exploración y sin reduced-motion) */
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (mode !== "exploracion" || reduced) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true, wheelMultiplier: 0.95 });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [mode, reduced]);

  /* progreso general */
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? window.scrollY / h : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* capítulo activo + fondo + hash */
  useEffect(() => {
    const els = chapters.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = chapters.findIndex((c) => c.id === e.target.id);
          if (i < 0) return;
          setActive(i);
          document.documentElement.style.setProperty("--bg", chapterBackgrounds[chapters[i].id]);
          document.documentElement.style.backgroundColor = chapterBackgrounds[chapters[i].id];
          history.replaceState(null, "", i === 0 ? window.location.pathname + window.location.search : `#${chapters[i].id}`);
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [chapters]);

  /* hash inicial */
  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    const i = chapters.findIndex((c) => c.id === id);
    if (i > 0) setTimeout(() => document.getElementById(id)?.scrollIntoView(), 150);
  }, [chapters]);

  /* conservar el modo al cambiar de perfil (sin forzar pantalla completa) y preseleccionar la modalidad */
  useEffect(() => {
    try {
      if (sessionStorage.getItem("ec-mode") === "presentacion") {
        setModeState("presentacion");
        document.documentElement.classList.add("presentation");
      }
    } catch { /* sin storage */ }
    const m = profiles[profile].modality;
    if (m) setTimeout(() => window.dispatchEvent(new CustomEvent("ec:select-modality", { detail: m })), 600);
  }, [profile]);

  const goTo = useCallback((index: number) => {
    const i = Math.max(0, Math.min(chapters.length - 1, index));
    const el = document.getElementById(chapters[i].id);
    if (!el) return;
    const lenis = lenisRef.current;
    if (lenis) lenis.scrollTo(el, { duration: 1.4 });
    else el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }, [reduced, chapters]);

  const goToId = useCallback((id: string) => {
    const i = chapters.findIndex((c) => c.id === id);
    if (i < 0) return false;
    goTo(i);
    return true;
  }, [goTo, chapters]);

  const next = useCallback(() => goTo(activeRef.current + 1), [goTo]);
  const prev = useCallback(() => goTo(activeRef.current - 1), [goTo]);

  const setMode = useCallback((m: Mode) => {
    setModeState(m);
    try { sessionStorage.setItem("ec-mode", m); } catch { /* sin storage */ }
    document.documentElement.classList.toggle("presentation", m === "presentacion");
    try {
      if (m === "presentacion" && !document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
      if (m === "exploracion" && document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    } catch { /* fullscreen no disponible */ }
  }, []);

  /* salir de pantalla completa con Esc => volver a exploración */
  useEffect(() => {
    const h = () => {
      if (!document.fullscreenElement && modeRef.current === "presentacion") {
        setModeState("exploracion");
        try { sessionStorage.setItem("ec-mode", "exploracion"); } catch { /* sin storage */ }
        document.documentElement.classList.remove("presentation");
      }
    };
    document.addEventListener("fullscreenchange", h);
    return () => document.removeEventListener("fullscreenchange", h);
  }, []);

  /* teclado */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (isTyping(e.target) || e.metaKey || e.ctrlKey || e.altKey) return;
      const pres = modeRef.current === "presentacion";
      const k = e.key;
      if (k === "p" || k === "P") { setMode(pres ? "exploracion" : "presentacion"); return; }
      const nextKeys = pres ? ["ArrowDown", "ArrowRight", "PageDown", " "] : ["j", "J"];
      const prevKeys = pres ? ["ArrowUp", "ArrowLeft", "PageUp"] : ["k", "K"];
      if (nextKeys.includes(k)) { e.preventDefault(); goTo(activeRef.current + 1); }
      else if (prevKeys.includes(k)) { e.preventDefault(); goTo(activeRef.current - 1); }
      else if (k === "Home") { e.preventDefault(); goTo(0); }
      else if (k === "End") { e.preventDefault(); goTo(chapters.length - 1); }
      else if (/^[0-9]$/.test(k)) { goTo(k === "0" ? 9 : Number(k) - 1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo, setMode, chapters.length]);

  const value = useMemo(() => ({ mode, setMode, active, progress, goTo, goToId, next, prev, reduced, chapters, profile }), [mode, setMode, active, progress, goTo, goToId, next, prev, reduced, chapters, profile]);
  return <PresentationCtx.Provider value={value}>{children}</PresentationCtx.Provider>;
}
