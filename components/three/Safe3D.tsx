"use client";

import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch { return false; }
}

/**
 * Envuelve escenas 3D: detecta WebGL, carga solo al acercarse al viewport
 * y entrega `active` para pausar el render cuando no es visible (libera GPU).
 */
export default function Safe3D({ children, fallback, className = "", eager = false }: {
  children: (active: boolean) => ReactNode; fallback: ReactNode; className?: string; eager?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [gl, setGl] = useState<boolean | null>(null);
  const [near, setNear] = useState(eager);
  const [active, setActive] = useState(eager);

  useEffect(() => { setGl(hasWebGL()); }, []);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      setActive(e.isIntersecting);
      if (e.isIntersecting) setNear(true);
    }, { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {gl === false ? fallback : near && gl ? <Suspense fallback={fallback}>{children(active)}</Suspense> : fallback}
    </div>
  );
}
