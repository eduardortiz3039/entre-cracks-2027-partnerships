"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Maximize2, Minimize2, Menu, X, MessageSquare, Keyboard } from "lucide-react";
import { usePresentation } from "./PresentationProvider";
import ProfileSwitcher from "./profile/ProfileSwitcher";

export default function Navigation() {
  const { mode, setMode, active, progress, goTo, next, prev, chapters } = usePresentation();
  const [open, setOpen] = useState(false);
  const [help, setHelp] = useState(false);
  const pres = mode === "presentacion";

  return (
    <>
      {/* Progreso general */}
      <div className="fixed left-0 top-0 z-50 h-[3px] w-full bg-white/5" aria-hidden>
        <div className="h-full origin-left bg-gradient-to-r from-ember to-violet-ec" style={{ transform: `scaleX(${progress})` }} />
      </div>

      <div className="pointer-events-none fixed inset-x-0 top-0 z-40 h-24 bg-gradient-to-b from-ink/90 to-transparent" aria-hidden />

      {/* Numeración + marca */}
      <header className="pointer-events-none fixed left-5 top-5 z-50 flex items-center gap-4 sm:left-10">
        <span className="display pointer-events-auto text-sm tracking-[.14em] sm:text-base">Entre Cracks</span>
        <span className="eyebrow hidden sm:inline" aria-live="polite">
          <span className="text-ember">{chapters[active].n}</span> / {String(chapters.length).padStart(2, "0")} — {chapters[active].label}
        </span>
      </header>

      {/* Selector de perfil */}
      <div className="fixed left-5 top-14 z-50 hidden sm:left-10 md:block"><ProfileSwitcher /></div>

      {/* Menú lateral discreto (desktop) */}
      <nav aria-label="Capítulos" className="fixed right-4 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex">
        {chapters.map((c, i) => (
          <button key={c.id} onClick={() => goTo(i)} aria-label={`Ir al capítulo ${c.n}: ${c.label}`} aria-current={i === active ? "true" : undefined} className="group flex items-center gap-3">
            <span className={`text-[.65rem] uppercase tracking-[.2em] transition-all translate-x-2 text-white/70 opacity-0 group-hover:translate-x-0 group-hover:opacity-100`}>{c.label}</span>
            <span className={`block h-[2px] transition-all ${i === active ? "w-8 bg-ember" : "w-3 bg-white/30 group-hover:w-6 group-hover:bg-white/70"}`} />
          </button>
        ))}
      </nav>

      {/* Controles superiores derecha */}
      <div className="fixed right-4 top-4 z-50 flex items-center gap-2 sm:right-8">
        <button onClick={() => setMode(pres ? "exploracion" : "presentacion")} className="flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-3 py-2 text-[.65rem] uppercase tracking-[.2em] backdrop-blur hover:border-ember" aria-pressed={pres} title="Tecla P">
          {pres ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          <span className="hidden sm:inline">{pres ? "Salir de presentación" : "Modo presentación"}</span>
        </button>
        <button onClick={() => setHelp((v) => !v)} aria-label="Atajos de teclado" className="hidden rounded-full border border-white/20 bg-black/30 p-2 backdrop-blur hover:border-ember sm:block"><Keyboard className="h-3.5 w-3.5" /></button>
        <button onClick={() => setOpen(true)} aria-label="Abrir menú de capítulos" className="rounded-full border border-white/20 bg-black/30 p-2 backdrop-blur hover:border-ember lg:hidden"><Menu className="h-4 w-4" /></button>
      </div>

      {help && (
        <div className="fixed right-4 top-16 z-50 w-72 rounded border border-white/15 bg-navy-900/95 p-4 text-xs leading-relaxed text-white/70 backdrop-blur sm:right-8">
          <p className="mb-2 text-white">Atajos</p>
          <p><b>P</b> modo presentación · <b>Esc</b> salir</p>
          <p><b>↑ ↓ ← →</b> o <b>Espacio</b> capítulos (en presentación)</p>
          <p><b>J / K</b> capítulo siguiente / anterior (exploración)</p>
          <p><b>1–9, 0</b> ir al capítulo · <b>Home / End</b></p>
        </div>
      )}

      {/* Anterior / siguiente */}
      <div className="fixed bottom-5 left-5 z-50 flex gap-2 sm:left-10">
        <button onClick={prev} disabled={active === 0} aria-label="Capítulo anterior" className="rounded-full border border-white/20 bg-black/30 p-3 backdrop-blur hover:border-ember disabled:opacity-30"><ArrowUp className="h-4 w-4" /></button>
        <button onClick={next} disabled={active === chapters.length - 1} aria-label="Capítulo siguiente" className="rounded-full border border-white/20 bg-black/30 p-3 backdrop-blur hover:border-ember disabled:opacity-30"><ArrowDown className="h-4 w-4" /></button>
      </div>

      {/* Contacto permanente y discreto */}
      <button onClick={() => goTo(chapters.length - 1)} className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-ember px-4 py-3 text-[.68rem] font-semibold uppercase tracking-[.2em] text-ink shadow-lg shadow-ember/20 transition hover:bg-ember-soft sm:right-10">
        <MessageSquare className="h-3.5 w-3.5" /> Contacto
      </button>

      {/* Menú móvil */}
      {open && (
        <div role="dialog" aria-modal="true" aria-label="Capítulos" className="fixed inset-0 z-[70] flex flex-col bg-ink/95 p-6 backdrop-blur">
          <button onClick={() => setOpen(false)} aria-label="Cerrar menú" className="ml-auto rounded-full border border-white/20 p-2"><X className="h-5 w-5" /></button>
          <p className="eyebrow mt-4">Ver según tu perfil</p>
          <ProfileSwitcher className="mt-3" onDone={() => setOpen(false)} />
          <ul className="mt-6 space-y-1 overflow-auto">
            {chapters.map((c, i) => (
              <li key={c.id}>
                <button onClick={() => { setOpen(false); setTimeout(() => goTo(i), 50); }} className={`flex w-full items-baseline gap-4 border-b border-white/10 py-3 text-left ${i === active ? "text-ember" : ""}`}>
                  <span className="text-xs">{c.n}</span><span className="display text-3xl">{c.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
