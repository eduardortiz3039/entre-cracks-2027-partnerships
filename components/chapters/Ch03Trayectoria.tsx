"use client";

import { useMemo, useState } from "react";
import { ExternalLink, X, Instagram, Linkedin, Globe } from "lucide-react";
import {
  pastEditions, specialParticipations, gallery, testimonials, socialPosts, logos, logoGroups,
  pastPanelists, type PastPanelist, historicMetrics, showHistoricMetrics, showHistoricMetricsAsValidated, type LogoGroup,
} from "@/data/site";
import { Chapter, CountUp, Eyebrow, Lightbox, MaskTitle, Photo, Reveal, Tag } from "../ui";
import type { Media } from "@/data/site";
import InstagramReels from "../InstagramReels";

export default function Ch03Trayectoria() {
  const [ed, setEd] = useState(0);
  const [lb, setLb] = useState<{ items: Media[]; i: number } | null>(null);
  const groupsAvail = useMemo(() => logoGroups.filter((g) => logos.some((l) => l.authorized && l.group === g.id)), []);
  const [group, setGroup] = useState<LogoGroup>(groupsAvail[0]?.id ?? "historicos");
  const totalLogos = logos.filter((l) => l.authorized).length;

  const shown = useMemo(() => logos.filter((l) => l.authorized && l.group === group), [group]);
  const [vt, setVt] = useState<"todas" | "I" | "II">("todas");
  const [pp, setPp] = useState<PastPanelist | null>(null);
  const voices = useMemo(() => pastPanelists.filter((x) => x.authorized), []);
  const voicesShown = voices.filter((x) => vt === "todas" || x.editions.includes(vt));
  const photos = gallery.filter((g) => g.src);
  const e = pastEditions[ed];

  return (
    <Chapter id="trayectoria">
      <Eyebrow n="03">Trayectoria, impacto y credibilidad</Eyebrow>
      <MaskTitle lines={["DOS EDICIONES.", "UNA COMUNIDAD", "EN CRECIMIENTO."]} className="mt-8 text-[clamp(1.68rem,5.4vw,5.1rem)]" />

      {/* Línea del tiempo interactiva */}
      <div className="mt-20 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="relative space-y-0 border-l border-white/15 pl-8">
            {pastEditions.map((p, i) => (
              <button key={p.n} onClick={() => setEd(i)} aria-pressed={ed === i} className="group relative block w-full pb-12 text-left last:pb-0">
                <span className={`absolute -left-[39px] top-2 h-3 w-3 rounded-full border-2 transition ${ed === i ? "scale-125 border-ember bg-ember" : "border-white/40 bg-ink group-hover:border-ember"}`} />
                <span className="eyebrow">Edición {p.n}</span>
                <span className={`display mt-2 block text-4xl transition sm:text-5xl ${ed === i ? "text-white" : "text-white/40 group-hover:text-white/70"}`}>{p.date}</span>
                <span className="mt-2 block text-white/60">{p.venue} · {p.city}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="grid grid-cols-3 gap-2" key={ed}>
            {[0, 1, 2].map((i) => (
              <Photo key={i} media={e.photos[i]} label={`Edición ${e.n} · foto ${i + 1}`} onOpen={e.photos[i] ? () => setLb({ items: e.photos, i }) : undefined} className={`${i === 0 ? "col-span-2 row-span-2 aspect-[4/3]" : "aspect-[4/3]"}`} />
            ))}
          </div>
          {e.photos.length > 3 && (
            <button onClick={() => setLb({ items: e.photos, i: 0 })} className="mt-3 text-xs uppercase tracking-[.2em] text-white/70 underline decoration-white/40 underline-offset-8 hover:text-white">Ver las {e.photos.length} fotos de esta edición</button>
          )}
          {e.video ? <video className="mt-2 w-full" src={e.video} controls preload="none" /> : <p className="mt-3 text-[.68rem] uppercase tracking-[.25em] text-white/35">Video resumen · pendiente de material</p>}
        </div>
      </div>

      {/* Métricas preliminares */}
      {showHistoricMetrics && (
        <div className="mt-24 grid grid-cols-2 gap-px bg-white/10 lg:grid-cols-4">
          {historicMetrics.map((m) => (
            <div key={m.key} className="bg-navy-900/80 p-6 sm:p-8">
              <div className="display text-6xl text-white sm:text-7xl"><CountUp to={m.value} suffix={m.suffix} /></div>
              <p className="mt-3 text-sm text-white/65">{m.label}</p>
              {!(m.validated || showHistoricMetricsAsValidated) && <div className="mt-3"><Tag tone="ember">Cifra por validar</Tag></div>}
            </div>
          ))}
        </div>
      )}

      {/* Voces de ediciones anteriores (solo con autorización) */}
      {voices.length > 0 && (
        <div className="mt-24">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Voces de las ediciones anteriores</p>
              <p className="display mt-2 text-6xl"><CountUp to={voices.length} /> <span className="text-2xl text-white/60">voces en dos ediciones</span></p>
            </div>
            <div className="flex gap-2" role="tablist" aria-label="Filtrar por edición">
              {(["todas", "I", "II"] as const).map((t) => (
                <button key={t} role="tab" aria-selected={vt === t} onClick={() => setVt(t)} className={`rounded-full border px-4 py-2 text-[.68rem] uppercase tracking-[.18em] ${vt === t ? "border-ember bg-ember text-ink" : "border-white/20 text-white/60 hover:border-white/50"}`}>{t === "todas" ? "Todas" : `Edición ${t}`}</button>
              ))}
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {voicesShown.map((v) => (
              <li key={v.name}>
                <button onClick={() => setPp(v)} aria-label={`Ver ficha de ${v.name}`} className="group relative block aspect-[3/4] w-full overflow-hidden border border-white/10 bg-navy-900 text-left transition hover:border-ember">
                  {v.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={v.photo} alt={v.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover grayscale transition duration-500 group-hover:grayscale-0" />
                  ) : <div className="placeholder-bg absolute inset-0" />}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/70 to-transparent p-3">
                    <p className="display text-xl leading-none">{v.name}</p>
                    <p className="mt-1 text-xs text-white/60">{v.role} · {v.company}</p>
                    <p className="mt-1 text-[.6rem] uppercase tracking-[.2em] text-ember">Edición {v.editions.join(" y ")}</p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      {pp && (
        <div role="dialog" aria-modal="true" aria-label={`Ficha de ${pp.name}`} className="fixed inset-0 z-[80] grid place-items-center bg-black/80 p-4" onClick={() => setPp(null)}>
          <div className="relative grid max-h-[90vh] w-full max-w-3xl overflow-auto border border-white/15 bg-navy-900 sm:grid-cols-2" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setPp(null)} aria-label="Cerrar ficha" className="absolute right-3 top-3 z-10 rounded-full border border-white/30 bg-ink/60 p-2"><X className="h-4 w-4" /></button>
            <div className="relative aspect-[3/4] sm:aspect-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {pp.photo ? <img src={pp.photo} alt={pp.name} className="absolute inset-0 h-full w-full object-cover" /> : <div className="placeholder-bg absolute inset-0" />}
            </div>
            <div className="p-6 sm:p-8">
              <Tag tone="ember">Edición {pp.editions.join(" y ")}</Tag>
              <h4 className="display mt-3 text-5xl">{pp.name}</h4>
              <p className="mt-2 text-white/70">{pp.role} · {pp.company}</p>
              {pp.industry && <p className="eyebrow mt-1">{pp.industry}</p>}
              {pp.bio && <p className="mt-5 text-sm leading-relaxed text-white/75">{pp.bio}</p>}
              <div className="mt-6 flex gap-3">
                {pp.social?.instagram && <a aria-label="Instagram" href={pp.social.instagram} target="_blank" rel="noopener noreferrer"><Instagram className="h-5 w-5" /></a>}
                {pp.social?.linkedin && <a aria-label="LinkedIn" href={pp.social.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="h-5 w-5" /></a>}
                {pp.social?.web && <a aria-label="Sitio web" href={pp.social.web} target="_blank" rel="noopener noreferrer"><Globe className="h-5 w-5" /></a>}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Participaciones y activaciones especiales (secundario) */}
      <div className="mt-24">
        <h3 className="eyebrow mb-6">Participaciones y activaciones especiales</h3>
        {specialParticipations.length ? (
          <div className="grid gap-4 md:grid-cols-3">
            {specialParticipations.map((s) => (
              <div key={s.title}><Photo media={s.media} label={s.title} className="aspect-video" /><p className="display mt-3 text-2xl">{s.title}</p><p className="text-sm text-white/60">{s.description}</p></div>
            ))}
          </div>
        ) : <p className="max-w-xl border border-dashed border-white/15 p-6 text-sm text-white/45">Espacio reservado para participaciones especiales, incluida Jalisco Tech Week, una vez que se entreguen los materiales correspondientes.</p>}
      </div>

      {/* Galería a pantalla completa */}
      <div className="mt-24">
        <h3 className="eyebrow mb-6">Galería · ambas ediciones</h3>
        {photos.length ? (
          <div className="columns-2 gap-2 md:columns-3 lg:columns-4">
            {photos.map((m) => (
              <div key={m.src} className="mb-2 break-inside-avoid">
                <Photo media={m} label={m.alt} onOpen={() => setLb({ items: gallery, i: gallery.indexOf(m) })} />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => <Photo key={i} media={null} label={`Galería · foto ${i + 1} pendiente`} className="aspect-[4/5]" />)}
          </div>
        )}
      </div>
      <Lightbox items={lb?.items ?? []} index={lb ? lb.i : null} onClose={() => setLb(null)} onIndex={(i) => setLb(lb ? { items: lb.items, i } : null)} />

      <InstagramReels />

      {/* Testimonios reales (solo si existen) */}
      {testimonials.length > 0 && (
        <div className="mt-24 grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <Reveal key={t.name}>
              <figure className="border border-white/10 p-6">
                <blockquote className="serif text-2xl leading-snug">“{t.quote}”</blockquote>
                <figcaption className="mt-4 text-sm text-white/60">{t.name} · {t.role}, {t.company} · Edición {t.edition}
                  {t.link && <a href={t.link} target="_blank" rel="noopener noreferrer" className="ml-2 inline-flex items-center gap-1 text-ember">ver publicación <ExternalLink className="h-3 w-3" /></a>}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      )}

      {socialPosts.length > 0 && (
        <ul className="mt-10 flex flex-wrap gap-3">
          {socialPosts.map((p) => (<li key={p.url}><a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-widest hover:border-ember">{p.label ?? p.platform} <ExternalLink className="h-3 w-3" /></a></li>))}
        </ul>
      )}

      {/* Logos reales (carga automática desde /public/logos) */}
      <div className="mt-24">
        {totalLogos > 0 && (
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <p className="display text-6xl"><CountUp to={totalLogos} /> <span className="text-2xl text-white/60">organizaciones han sido parte de Entre Cracks</span></p>
            {groupsAvail.length > 1 && (
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Tipo de aliado">
                {groupsAvail.map((g) => (
                  <button key={g.id} role="tab" aria-selected={group === g.id} onClick={() => setGroup(g.id)} className={`rounded-full border px-4 py-2 text-[.68rem] uppercase tracking-[.18em] transition ${group === g.id ? "border-white bg-white text-ink" : "border-white/20 text-white/60 hover:border-white/50"}`}>{g.label}</button>
                ))}
              </div>
            )}
          </div>
        )}
        {shown.length ? (
          <div className="space-y-4" style={{ maskImage: "linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)" }}>
            {[shown.filter((_, i) => i % 2 === 0), shown.filter((_, i) => i % 2 === 1)].map((row, r) => row.length > 0 && (
              <div key={r} className="overflow-hidden">
                <ul className="flex w-max items-center gap-10" style={{ animation: `marquee ${Math.max(30, row.length * 4)}s linear infinite`, animationDirection: r ? "reverse" : "normal" }}>
                  {[...row, ...row].map((l, i) => (
                    <li key={l.src + i} className="shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={l.src} alt={l.name} loading="lazy" className="h-14 w-36 object-contain opacity-60 grayscale brightness-200 transition duration-300 hover:opacity-100 hover:grayscale-0 hover:brightness-100" />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex h-24 items-center justify-center gap-10 border border-dashed border-white/15 text-[.7rem] uppercase tracking-[.25em] text-white/35">
            Logotipos pendientes de autorización
          </div>
        )}
      </div>
    </Chapter>
  );
}
