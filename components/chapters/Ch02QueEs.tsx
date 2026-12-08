"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { event, gallery, photoByTag } from "@/data/site";
import { Chapter, Eyebrow, MaskTitle, Photo, Reveal } from "../ui";
import { usePresentation } from "../PresentationProvider";

const words = ["Conversaciones reales.", "Experiencias memorables.", "Conexiones que generan oportunidades."];

export default function Ch02QueEs() {
  const { reduced } = usePresentation();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Palabras de gran formato que se desplazan con el scroll
      gsap.utils.toArray<HTMLElement>(".w-line").forEach((el, i) => {
        gsap.fromTo(el, { xPercent: i % 2 ? 5 : -5 }, { xPercent: i % 2 ? -5 : 5, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });
      // Transición de una fotografía a otra (fundido ligado al scroll)
      const imgs = gsap.utils.toArray<HTMLElement>(".ph-layer");
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".ph-stack", start: "top 70%", end: "bottom 30%", scrub: true } });
      imgs.forEach((im, i) => { if (i > 0) tl.fromTo(im, { opacity: 0, scale: 1.12, filter: "blur(8px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1 }); });
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <Chapter id="que-es" className="overflow-hidden">
      <div ref={root}>
        <Eyebrow n="02">¿Qué es Entre Cracks?</Eyebrow>
        <MaskTitle lines={["NO ES OTRA", "CONFERENCIA."]} className="mt-8 text-[clamp(1.92rem,6.6vw,6rem)]" />

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <Reveal><p className="text-lg leading-relaxed text-white/80">Entre Cracks es una plataforma de conversaciones que reúne a empresarios, emprendedores, creadores, directivos y personalidades de distintas industrias para hablar sobre las decisiones reales detrás de sus trayectorias.</p></Reveal>
            <Reveal delay={0.1}><p className="text-white/60">Buscamos alejarnos de los discursos preparados y las historias de éxito idealizadas. Queremos hablar de errores, riesgos, decisiones difíciles, aprendizajes y experiencias reales.</p></Reveal>
            <Reveal delay={0.2}><p className="serif pt-6 text-3xl text-ember">{event.motto}</p></Reveal>
          </div>

          {/* Pila de fotografías con transición */}
          <div className="ph-stack relative aspect-[4/5] lg:col-span-5 lg:col-start-7 lg:translate-y-16">
            {[0, 1, 2].map((i) => (
              <div key={i} className="ph-layer absolute inset-0"><Photo media={[photoByTag("publico"), photoByTag("panel"), photoByTag("networking")][i] ?? gallery[i]} label={["Público", "Escenario", "Networking"][i] + " · foto real pendiente"} className="h-full w-full" /></div>
            ))}
          </div>
        </div>

        {/* Palabras monumentales */}
        <div className="mt-28 space-y-2 select-none" aria-label="Nuestra esencia">
          {words.map((w, i) => (
            <div key={w} className="w-line display text-[clamp(1.8rem,5.2vw,5rem)] will-change-transform">
              <span className={i === 1 ? "outline-text" : ""}>{w}</span>
            </div>
          ))}
        </div>
      </div>
    </Chapter>
  );
}
