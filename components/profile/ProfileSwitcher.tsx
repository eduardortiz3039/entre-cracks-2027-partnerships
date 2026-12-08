"use client";

import { useRouter } from "next/navigation";
import { profileList, profiles, chaptersFor, type ProfileId } from "@/data/profiles";
import { usePresentation } from "../PresentationProvider";

/** Cambia de perfil conservando el capítulo actual cuando existe en la ruta destino. */
export default function ProfileSwitcher({ className = "", onDone }: { className?: string; onDone?: () => void }) {
  const router = useRouter();
  const { profile, chapters, active } = usePresentation();
  const go = (id: ProfileId) => {
    if (id === profile) return;
    const cur = chapters[active]?.id;
    const has = chaptersFor(id).some((c) => c.id === cur);
    router.push(profiles[id].path + (cur && cur !== "portada" && has ? `#${cur}` : ""), { scroll: false });
    onDone?.();
  };
  return (
    <div role="group" aria-label="Ver la presentación según tu perfil" className={`flex flex-wrap gap-1.5 ${className}`}>
      {profileList.map((p) => (
        <button key={p.id} onClick={() => go(p.id)} aria-pressed={p.id === profile}
          className={`rounded-full border px-3 py-1.5 text-[.62rem] uppercase tracking-[.18em] backdrop-blur transition ${p.id === profile ? "border-white bg-white text-ink" : "border-white/20 bg-black/30 text-white/70 hover:border-white/60 hover:text-white"}`}>
          {p.short}
        </button>
      ))}
    </div>
  );
}
