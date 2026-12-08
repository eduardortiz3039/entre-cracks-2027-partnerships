'use client';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Instagram, Play, ExternalLink } from 'lucide-react';
type Reel = { id: string; caption?: string; media_url?: string; thumbnail_url?: string; permalink: string; timestamp: string };
export default function InstagramReels() {
  const [reels,setReels] = useState<Reel[]>([]);
  const [status,setStatus] = useState<'loading'|'ready'|'error'>('loading');
  const [active,setActive] = useState<Reel|null>(null);
  const [failed,setFailed] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const controller = new AbortController();
    const load = async () => { try { const r = await fetch('/api/instagram/reels',{signal:controller.signal}); if(!r.ok) throw Error(); const d = await r.json(); setReels(d.reels ?? []); setStatus('ready'); } catch { if(!controller.signal.aborted) setStatus('error'); } };
    void load(); const timer = window.setInterval(load,900000);
    return () => { controller.abort(); window.clearInterval(timer); };
  },[]);
  useEffect(() => { if(active && !dialog.current?.open) dialog.current?.showModal(); },[active]);
  const move = (dir:number) => track.current?.scrollBy({left:dir * (track.current.clientWidth * .8),behavior:'smooth'});
  return <section className="mt-24" aria-label="Reels de Entre Cracks">
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow mb-3">Instagram · En primera persona</p><h3 className="display text-4xl md:text-6xl">Revive la conversación.</h3><p className="mt-3 text-sm text-white/60">Entrevistas, experiencias y momentos detrás del escenario.</p></div>
    <div className="flex gap-2"><button type="button" aria-label="Reels anteriores" onClick={()=>move(-1)} disabled={!reels.length} className="rounded-full border border-white/20 p-3 hover:border-ember disabled:opacity-30"><ChevronLeft/></button><button type="button" aria-label="Reels siguientes" onClick={()=>move(1)} disabled={!reels.length} className="rounded-full border border-white/20 p-3 hover:border-ember disabled:opacity-30"><ChevronRight/></button></div></div>
    {status==='loading' && <div className="flex gap-4 overflow-hidden" aria-label="Cargando reels">{[0,1,2,3].map(i=><div key={i} className="aspect-[9/16] w-[220px] shrink-0 animate-pulse rounded-lg bg-white/10"/>)}</div>}
    {status==='error' && !reels.length && <p className="border border-white/15 p-6 text-sm text-white/60">Los videos no están disponibles en este momento.</p>}
    {status==='ready' && !reels.length && <p className="text-sm text-white/60">No hay reels disponibles por ahora.</p>}
    <div ref={track} className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">{reels.map(r=><button key={r.id} type="button" onClick={()=>{setFailed(false);setActive(r);}} className="group relative aspect-[9/16] w-[72%] max-w-[280px] shrink-0 snap-start overflow-hidden rounded-lg border border-white/10 bg-black text-left sm:w-[40%] lg:w-[23%]" aria-label={r.caption?.slice(0,100)||'Reproducir reel'}>
      {r.thumbnail_url && <img src={r.thumbnail_url} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover"/>}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20"/><Instagram className="absolute right-4 top-4 h-5 w-5"/><span className="absolute inset-0 flex items-center justify-center"><span className="rounded-full border border-white/70 bg-black/40 p-4 transition group-hover:scale-110"><Play fill="currentColor"/></span></span><span className="absolute inset-x-4 bottom-4 line-clamp-3 text-sm">{r.caption || 'Entre Cracks'}</span>
    </button>)}</div>
    <dialog ref={dialog} onClose={()=>setActive(null)} onClick={e=>{if(e.target===e.currentTarget) dialog.current?.close();}} className="max-h-[95dvh] w-[min(92vw,440px)] overflow-y-auto rounded-xl border border-white/20 bg-black p-4 text-white backdrop:bg-black/80">
      {active && <><div className="mb-3 flex items-center justify-between"><span className="eyebrow">Entre Cracks</span><button type="button" onClick={()=>dialog.current?.close()} className="p-2" aria-label="Cerrar video">✕</button></div>{active.media_url && !failed ? <video key={active.id} src={active.media_url} poster={active.thumbnail_url} controls autoPlay playsInline onError={()=>setFailed(true)} className="mx-auto max-h-[65dvh] w-full object-contain"/> : <p className="p-6 text-sm">Reproduce este video en Instagram.</p>}<p className="mt-3 line-clamp-4 text-sm text-white/70">{active.caption}</p><a href={active.permalink} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm text-ember">Ver en Instagram <ExternalLink size={15}/></a></>}
    </dialog>
  </section>;
}
