"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { brand, event } from "@/data/site";
import { profiles } from "@/data/profiles";
import { Chapter, MaskTitle } from "../ui";
import Safe3D from "../three/Safe3D";
import { scrollStore } from "@/lib/scroll-store";
import { usePresentation } from "../PresentationProvider";

const HeroSculpture = dynamic(() => import("../three/HeroSculpture"), { ssr: false });

function Fallback() {
  // Fallback estático: bloques ascendentes en CSS (sin WebGL / mientras carga)
  return (
    <div className="absolute inset-0 flex items-end justify-center gap-2 pb-[18%] opacity-70" aria-hidden>
      {[28, 40, 54, 70, 88, 110, 136, 168, 204].map((h, i) => (
        <div key={i} style={{ height: h * 1.2 }} className={`w-6 sm:w-10 ${i === 8 ? "bg-ember" : i % 3 === 0 ? "bg-violet-ec/60" : "bg-white/20"}`} />
      ))}
    </div>
  );
}

export default function Ch01Portada() {
  const { reduced, goTo, profile } = usePresentation();
  const lead = profiles[profile].lead;
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => { scrollStore.hero = Math.min(1, Math.max(0, window.scrollY / window.innerHeight)); };
    const onMove = (e: PointerEvent) => {
      scrollStore.mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      scrollStore.mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      if (titleRef.current && !reduced) titleRef.current.style.transform = `translate3d(${scrollStore.mouseX * -10}px, ${scrollStore.mouseY * -6}px, 0)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("pointermove", onMove); };
  }, [reduced]);

  return (
    <Chapter id="portada" className="flex flex-col justify-between overflow-hidden !py-0">
      {/* Fondo: video/foto real de una edición anterior si existe */}
      {brand.heroVideo ? (
        <video className="absolute inset-0 h-full w-full object-cover opacity-40" src={brand.heroVideo} poster={brand.heroPoster ?? undefined} autoPlay muted loop playsInline preload="metadata" aria-hidden />
      ) : brand.heroPoster ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={brand.heroPoster} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
      ) : null}
      <div className="beam pointer-events-none absolute inset-x-0 top-0 h-[70%]" aria-hidden />

      {/* Escultura 3D */}
      <Safe3D eager className="absolute inset-y-0 right-0 w-full lg:w-[64%]" fallback={<Fallback />}>
        {(active) => <HeroSculpture active={active} reduced={reduced} />}
      </Safe3D>
      <div className="vignette pointer-events-none absolute inset-0" aria-hidden />

      {/* Logos */}
      <div className="relative z-10 flex items-center justify-between px-5 pt-24 sm:px-10 lg:px-20">
        <div aria-hidden />
        <div className="flex items-center gap-2 text-white/50">
          <span className="eyebrow">Organiza</span>
          {brand.logoDemonTrail ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={brand.logoDemonTrail} alt="Demon Trail" className="h-5 opacity-80" />
          ) : <span className="text-xs uppercase tracking-[.25em]">{event.organizer}</span>}
        </div>
      </div>

      {/* Título monumental */}
      <div ref={titleRef} className="relative z-10 mt-10 px-5 transition-transform duration-300 ease-out sm:px-10 lg:px-20">
        <p className="eyebrow mb-4">{lead ? `${lead} · ` : ""}{event.edition}</p>
        <MaskTitle as="h1" lines={["ENTRE", "CRACKS"]} className="text-[clamp(3.2rem,11.5vw,11rem)]" />
        <p className="display mt-4 text-[clamp(1.1rem,2.6vw,2.6rem)] text-white">{event.theme}</p>
        <p className="mt-3 text-lg font-semibold text-white/70 sm:text-xl">{event.tagline}</p>
      </div>

      <div className="relative z-10 flex flex-col gap-8 px-5 pb-28 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-20">
        <div>
          <p className="text-sm uppercase tracking-[.22em] text-white/80">{event.dateLabel} · {event.city.split(",")[0]}, {event.country}</p>
          <p className="mt-1 text-[.7rem] uppercase tracking-[.25em] text-white/40">{event.dateStatus}</p>
        </div>
        <blockquote className="serif max-w-md text-lg leading-snug text-white/75 lg:text-right">“{event.quote}”</blockquote>
      </div>

      <button onClick={() => goTo(1)} aria-label="Continuar al siguiente capítulo" className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <span className="eyebrow">Scroll</span>
        <span className="relative block h-12 w-px overflow-hidden bg-white/20">
          <span className="absolute inset-x-0 top-0 h-6 bg-ember" style={{ animation: "scrollcue 1.8s ease-in-out infinite" }} />
        </span>
      </button>
    </Chapter>
  );
}
