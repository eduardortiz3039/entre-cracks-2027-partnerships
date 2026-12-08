"use client";

import { useState } from "react";
import { audience, gallery, photoByTag, revenueStreams, ticketing } from "@/data/site";
import { Chapter, CountUp, Eyebrow, MaskTitle, Photo, Reveal, useInView } from "../ui";

function Dots({ block, hot, seen }: { block: 0 | 1; hot: boolean; seen: boolean }) {
  return (
    <div className="grid gap-[5px]" style={{ gridTemplateColumns: "repeat(20, minmax(0, 1fr))" }} aria-hidden>
      {Array.from({ length: 300 }).map((_, i) => (
        <span key={i} className="aspect-square rounded-full transition-colors duration-500"
          style={{
            background: seen ? (block === 0 ? "#ffffff" : "#3d6bff") : "rgba(255,255,255,.1)",
            opacity: seen ? (hot ? 1 : 0.55) : 1,
            transitionDelay: seen ? `${(block * 300 + i) * 2.5}ms` : "0ms",
          }} />
      ))}
    </div>
  );
}

export default function Ch08Audiencia() {
  const { ref, seen } = useInView<HTMLDivElement>(0.25);
  const [hot, setHot] = useState<0 | 1 | null>(null);
  const [stream, setStream] = useState(0);
  const s = revenueStreams[stream];

  return (
    <Chapter id="audiencia">
      <Eyebrow n="08">Audiencia y modelo comercial</Eyebrow>
      <MaskTitle lines={["LAS PERSONAS CORRECTAS", "GENERAN CONEXIONES", "VALIOSAS."]} className="mt-8 text-[clamp(1.56rem,4.8vw,4.56rem)]" />

      <div className="mt-14 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-4">Audiencia objetivo</p>
          <ul className="flex flex-wrap gap-2">
            {audience.map((a) => <li key={a} className="rounded-full border border-white/15 px-3 py-1 text-sm text-white/75">{a}</li>)}
          </ul>
          <Reveal className="mt-8"><p className="text-sm text-white/50">Este es el perfil al que se dirige la convocatoria; no representa datos demográficos medidos de los asistentes.</p></Reveal>
          <div className="mt-8 grid grid-cols-2 gap-2">
            <Photo media={photoByTag("publico", 0) ?? gallery[0]} label="Asistentes · foto real" className="aspect-[4/5]" />
            <Photo media={photoByTag("publico", 1) ?? gallery[1]} label="Asistentes · foto real" className="mt-8 aspect-[4/5]" />
          </div>
        </div>

        {/* 600 puntos */}
        <div className="lg:col-span-7" ref={ref}>
          <div className="flex items-end justify-between">
            <div className="display text-8xl text-white sm:text-9xl"><CountUp to={ticketing.total} /></div>
            <p className="max-w-[12rem] pb-3 text-right text-sm text-white/60">asistentes objetivo mediante boletaje de pago</p>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {([0, 1] as const).map((b) => (
              <button key={b} onMouseEnter={() => setHot(b)} onMouseLeave={() => setHot(null)} onFocus={() => setHot(b)} onBlur={() => setHot(null)} className="text-left" aria-label={`Etapa ${b + 1}: ${ticketing.perStage} boletos proyectados`}>
                <Dots block={b} hot={hot === null || hot === b} seen={seen} />
                <p className="mt-3 text-xs uppercase tracking-[.2em] text-white/60"><span className={b ? "text-violet-ec" : "text-ember"}>Etapa {b + 1}</span> · {ticketing.perStage} accesos</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Modelo de acceso */}
      <div className="mt-24 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h3 className="display text-5xl">Esta edición no es gratuita.</h3>
          <ul className="mt-6 space-y-2 text-white/75">{ticketing.bullets.map((b) => <li key={b} className="border-b border-white/10 pb-2 text-sm">{b}</li>)}</ul>
          <p className="mt-5 text-sm text-ember">{ticketing.note}</p>
        </div>

        {/* Fuentes del modelo (sin porcentajes) */}
        <div className="lg:col-span-7">
          <p className="eyebrow mb-4">Un modelo sostenible y de calidad</p>
          <div className="grid gap-px bg-white/10 sm:grid-cols-3" role="tablist" aria-label="Fuentes del modelo comercial">
            {revenueStreams.map((r, i) => (
              <button key={r.id} role="tab" aria-selected={stream === i} onClick={() => setStream(i)} className={`p-5 text-left transition ${stream === i ? "bg-ember text-ink" : "bg-navy-900 hover:bg-navy-800"}`}>
                <span className={`block text-[.62rem] tracking-[.25em] ${stream === i ? "text-ink/60" : "text-white/35"}`}>{String(i + 1).padStart(2, "0")}</span>
                <span className="display mt-2 block text-2xl">{r.label}</span>
              </button>
            ))}
          </div>
          <p className="mt-5 min-h-[3rem] text-white/75" aria-live="polite">{s.body}</p>
          <p className="mt-2 text-xs text-white/40">Gráfica ilustrativa: los bloques no representan proporciones ni cifras de ingresos.</p>
        </div>
      </div>
    </Chapter>
  );
}
