"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, Lightformer, Html } from "@react-three/drei";
import * as THREE from "three";
import { zones } from "@/data/site";

/**
 * VISUALIZACIÓN CONCEPTUAL — no es un plano de sede.
 * Geometría procedural; las posiciones se definen aquí por id de zona.
 */
const layout: Record<string, { pos: [number, number, number]; size: [number, number, number]; color: string }> = {
  entrada: { pos: [-6, 0, 3.6], size: [1.6, 0.25, 0.9], color: "#8a93a8" },
  registro: { pos: [-3.4, 0, 3.4], size: [2.2, 0.5, 0.8], color: "#8a93a8" },
  escenario: { pos: [0, 0, -3.6], size: [6, 0.7, 1.6], color: "#ffffff" },
  asistentes: { pos: [0, 0, -0.5], size: [5.2, 0.08, 3.6], color: "#3a4768" },
  stands: { pos: [5.4, 0, 0.1], size: [2.4, 0.08, 4.6], color: "#3d6bff" },
  catering: { pos: [-5.4, 0, -1.4], size: [2, 0.5, 2], color: "#aab4cc" },
  networking: { pos: [-5.2, 0, 1.2], size: [2, 0.14, 1.6], color: "#4f8fd6" },
  demontrail: { pos: [5.2, 0, 3.5], size: [2.8, 0.5, 1.2], color: "#dfe6f5" },
  backstage: { pos: [0, 0, -5.1], size: [6, 0.5, 0.8], color: "#2a3350" },
};

function Zone({ id, selected, hovered, onSelect, onHover, label }: {
  id: string; selected: boolean; hovered: boolean; onSelect: () => void; onHover: (v: boolean) => void; label: string;
}) {
  const { pos, size, color } = layout[id];
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    const m = ref.current; if (!m) return;
    const target = (selected ? 0.18 : hovered ? 0.08 : 0) + size[1] / 2;
    m.position.y += (target - m.position.y) * Math.min(1, dt * 8);
  });
  return (
    <group position={[pos[0], 0, pos[2]]}>
      <mesh ref={ref} position={[0, size[1] / 2, 0]} onClick={(e) => { e.stopPropagation(); onSelect(); }}
        onPointerOver={(e) => { e.stopPropagation(); onHover(true); document.body.style.cursor = "pointer"; }}
        onPointerOut={() => { onHover(false); document.body.style.cursor = ""; }}>
        <boxGeometry args={size} />
        <meshStandardMaterial color={selected ? "#ffffff" : color} emissive={selected ? color : "#000000"} emissiveIntensity={selected ? 0.6 : 0} metalness={0.35} roughness={0.5} />
      </mesh>
      {/* Detalles: cabinas de stands y butacas */}
      {id === "stands" && Array.from({ length: 12 }).map((_, i) => (
        <mesh key={i} position={[(i % 2 ? 0.55 : -0.55), 0.3, -2 + Math.floor(i / 2) * 0.8]}>
          <boxGeometry args={[0.8, 0.5, 0.55]} /><meshStandardMaterial color="#1d2540" metalness={0.5} roughness={0.4} />
        </mesh>
      ))}
      {id === "asistentes" && Array.from({ length: 6 * 10 }).map((_, i) => (
        <mesh key={i} position={[-2.3 + (i % 10) * 0.51, 0.14, -1.4 + Math.floor(i / 10) * 0.55]}>
          <boxGeometry args={[0.28, 0.12, 0.28]} /><meshStandardMaterial color="#5b6a94" roughness={0.7} />
        </mesh>
      ))}
      {id === "escenario" && (
        <mesh position={[0, 1.4, -0.7]}><boxGeometry args={[5.6, 1.6, 0.05]} /><meshStandardMaterial color="#05070d" emissive="#3d6bff" emissiveIntensity={0.5} /></mesh>
      )}
      {(selected || hovered) && (
        <Html position={[0, size[1] + 0.9, 0]} center distanceFactor={14} style={{ pointerEvents: "none" }}>
          <span className="whitespace-nowrap rounded-full bg-ink/85 px-3 py-1 text-[11px] uppercase tracking-[.2em] text-white">{label}</span>
        </Html>
      )}
    </group>
  );
}

function Scene({ selected, onSelect }: { selected: string | null; onSelect: (id: string | null) => void }) {
  const [hover, setHover] = useState<string | null>(null);
  const grid = useMemo(() => new THREE.GridHelper(18, 18, "#26304d", "#161d33"), []);
  return (
    <>
      <color attach="background" args={["#070b17"]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[6, 10, 6]} intensity={1.6} />
      <Environment resolution={128}><Lightformer form="rect" intensity={2} position={[0, 6, 0]} scale={[12, 12, 1]} rotation-x={Math.PI / 2} color="#cdd6ff" /></Environment>
      <mesh position={[0, -0.06, -0.6]} onClick={() => onSelect(null)}>
        <boxGeometry args={[16, 0.1, 11.4]} /><meshStandardMaterial color="#0d1427" roughness={0.9} />
      </mesh>
      <primitive object={grid} position={[0, 0, -0.6]} />
      {zones.map((z) => layout[z.id] && (
        <Zone key={z.id} id={z.id} label={z.short} selected={selected === z.id} hovered={hover === z.id}
          onSelect={() => onSelect(z.id)} onHover={(v) => setHover(v ? z.id : null)} />
      ))}
      <OrbitControls makeDefault enablePan={false} minDistance={10} maxDistance={36} minPolarAngle={0.35} maxPolarAngle={1.25} />
    </>
  );
}

export default function VenueScene({ active, selected, onSelect }: { active: boolean; selected: string | null; onSelect: (id: string | null) => void }) {
  return (
    <Canvas frameloop={active ? "always" : "never"} dpr={[1, 1.5]} camera={{ position: [17, 15, 17], fov: 34 }} aria-label="Visualización conceptual 3D del recinto, interactiva">
      <Scene selected={selected} onSelect={onSelect} />
    </Canvas>
  );
}
