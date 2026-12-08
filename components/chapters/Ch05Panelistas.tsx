"use client";

import { useState } from "react";
import { X, Instagram, Linkedin, Globe } from "lucide-react";
import { panelists, panels, panelPerspectives, type Panelist } from "@/data/site";
import { Chapter, Eyebrow, MaskTitle, Reveal, Tag } from "../ui";

function Silhouette({ featured }: { featured?: boolean }) {
  return (
    <svg viewBox="0 0 100 120" className="absolute inset-x-0 bottom-0 h-[88%] w-full" aria-hidden>
      <defs>
        <linearGradient id={featured ? "sf" : "sg"} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={featured ? "#ffffff" : "#7c8bb5"} stopOpacity={featured ? ".55" : ".28"} />
          <stop offset="1" stopColor="#0a1020" stopOpacity="0" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="34" r="17" fill={`url(#${featured ? "sf" : "sg"})`} />
      <path d="M12 120 C12 76 30 62 50 62 C70 62 88 76 88 120 Z" fill={`url(#${featured ? "sf" : "sg"})`} />
    </svg>
  );
}

function Slot({ p, idx, onOpen }: { p: Panelist; idx: number; onOpen: (p: Panelist) => void }) {
  const confirmed = p.status === "confirmado" && p.name;
  const base = `group relative overflow-hidden border text-left transition ${p.featured ? "border-ember/70 bg-gradient-to-b from-ember/15 to-navy-900" : "border-white/10 bg-navy-900/70"} ${confirmed ? "hover:border-ember" : ""}`;
  const inner = (
    <>
      {confirmed && p.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.photo} alt={p.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      ) : <Silhouette featured={p.featured} />}
      <span className="absolute left-3 top-3 text-[.62rem] tracking-[.25em] text-white/40">{String(idx).padStart(2, "0")}</span>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/70 to-transparent p-4">
        {p.featured && <p className="mb-1 text-[.62rem] font-semibold uppercase tracking-[.28em] text-ember">Invitado principal</p>}
        {confirmed ? (
          <><p className="display text-2xl">{p.name}</p><p className="text-xs text-white/60">{p.role}{p.company ? ` · ${p.company}` : ""}</p></>
        ) : (
          <p className="display text-xl text-white/55">Por anunciar</p>
        )}
        <div className="mt-2"><Tag tone={confirmed ? "ember" : "neutral"}>{confirmed ? "Confirmado" : "Por anunciar"}</Tag></div>
      </div>
    </>
  );
  const cls = `${base} ${p.featured ? "col-span-2 row-span-2 aspect-[4/5] sm:col-span-1 sm:row-span-1" : ""} aspect-[3/4]`;
  return confirmed ? (
    <button className={cls} onClick={() => onOpen(p)} aria-label={`Ver ficha de ${p.name}`}>{inner}</button>
  ) : <div className={cls} aria-label={`Posición ${idx} por anunciar`}>{inner}</div>;
}

export default function Ch05Panelistas() {
  const [sel, setSel] = useState<Panelist | null>(null);
  return (
    <Chapter id="panelistas">
      <Eyebrow n="05">Panelistas y conversaciones</Eyebrow>
      <MaskTitle lines={["10 VOCES.", "DOS CONVERSACIONES.", "UNA MISMA REALIDAD."]} className="mt-8 text-[clamp(1.56rem,5.04vw,4.8rem)]" />

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-5"><p className="text-lg text-white/80">La selección responde a una estrategia de diversidad, experiencia, relevancia y capacidad de conexión con el público. No buscamos únicamente empresarios ni personas del sector tecnológico.</p></Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <ul className="flex flex-wrap gap-2" aria-label="Perspectivas buscadas">
            {panelPerspectives.map((x) => <li key={x} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/70">{x}</li>)}
          </ul>
        </Reveal>
      </div>

      <div className="mt-20 space-y-24">
        {panels.map((pn) => {
          const list = panelists.filter((p) => p.panel === pn.n);
          return (
            <div key={pn.n}>
              <div className="mb-8 grid gap-6 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <p className="eyebrow"><span className="text-ember">Panel 0{pn.n}</span> · {pn.seats} panelistas · {pn.minutes} minutos</p>
                  <h3 className="display mt-3 text-5xl sm:text-7xl">{pn.title}</h3>
                  <p className="serif mt-2 text-2xl text-white/70">{pn.subtitle}</p>
                </div>
                <ul className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
                  {pn.topics.map((t) => <li key={t} className="text-xs uppercase tracking-[.16em] text-white/50 before:mr-2 before:text-ember before:content-['/']">{t}</li>)}
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                {list.map((p, i) => <Slot key={p.id} p={p} idx={(pn.n - 1) * 5 + i + 1} onOpen={setSel} />)}
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-12 max-w-2xl text-sm text-white/45">Las posiciones se anunciarán de forma progresiva. Ninguna personalidad se presenta como confirmada sin su autorización. No se garantizan resultados de asistencia ni de venta de boletos.</p>

      {sel && (
        <div role="dialog" aria-modal="true" aria-label={`Ficha de ${sel.name}`} className="fixed inset-0 z-[80] grid place-items-center bg-black/80 p-4" onClick={() => setSel(null)}>
          <div className="relative grid max-h-[90vh] w-full max-w-3xl overflow-auto border border-white/15 bg-navy-900 sm:grid-cols-2" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setSel(null)} aria-label="Cerrar ficha" className="absolute right-3 top-3 z-10 rounded-full border border-white/30 bg-ink/60 p-2"><X className="h-4 w-4" /></button>
            <div className="relative aspect-[3/4] sm:aspect-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {sel.photo ? <img src={sel.photo} alt={sel.name} className="absolute inset-0 h-full w-full object-cover" /> : <div className="placeholder-bg absolute inset-0" />}
            </div>
            <div className="p-6 sm:p-8">
              <Tag tone="ember">{sel.featured ? "Invitado principal" : `Panel 0${sel.panel}`}</Tag>
              <h4 className="display mt-3 text-5xl">{sel.name}</h4>
              <p className="mt-2 text-white/70">{sel.role}{sel.company ? ` · ${sel.company}` : ""}</p>
              {sel.industry && <p className="eyebrow mt-1">{sel.industry}</p>}
              {sel.bio && <p className="mt-5 text-sm leading-relaxed text-white/75">{sel.bio}</p>}
              <div className="mt-6 flex gap-3">
                {sel.social?.instagram && <a aria-label="Instagram" href={sel.social.instagram} target="_blank" rel="noopener noreferrer"><Instagram className="h-5 w-5" /></a>}
                {sel.social?.linkedin && <a aria-label="LinkedIn" href={sel.social.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="h-5 w-5" /></a>}
                {sel.social?.web && <a aria-label="Sitio web" href={sel.social.web} target="_blank" rel="noopener noreferrer"><Globe className="h-5 w-5" /></a>}
              </div>
            </div>
          </div>
        </div>
      )}
    </Chapter>
  );
}
