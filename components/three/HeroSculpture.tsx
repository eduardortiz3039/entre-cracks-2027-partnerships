"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Float } from "@react-three/drei";
import * as THREE from "three";
import { scrollStore } from "@/lib/scroll-store";

/**
 * Escultura procedural: columnas ascendentes (crecimiento) que se desplazan y
 * rotan hacia arriba (presión y transformación). Con scroll, la estructura se
 * "construye" y los bloques superiores se desfasan. Reemplazable por un GLB.
 */
const COLS = 9;

function Sculpture({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const blocks = useRef<(THREE.Mesh | null)[]>([]);

  const data = useMemo(() => {
    const arr: { x: number; z: number; h: number; mat: "metal" | "glass" | "matte" | "ember"; twist: number }[] = [];
    for (let i = 0; i < COLS; i++) {
      const a = (i / COLS) * Math.PI * 2;
      const r = 1.1 + (i % 3) * 0.35;
      const h = 0.6 + i * 0.32;
      arr.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, h, mat: i === COLS - 1 ? "ember" : i % 3 === 0 ? "glass" : i % 3 === 1 ? "metal" : "matte", twist: (i % 2 ? 1 : -1) * 0.12 * i });
    }
    return arr;
  }, []);

  const mats = useMemo(() => ({
    metal: new THREE.MeshStandardMaterial({ color: "#c9d0e0", metalness: 0.9, roughness: 0.28 }),
    matte: new THREE.MeshStandardMaterial({ color: "#34405f", metalness: 0.1, roughness: 0.8 }),
    glass: new THREE.MeshPhysicalMaterial({ color: "#3d6bff", metalness: 0.1, roughness: 0.05, transparent: true, opacity: 0.55, clearcoat: 1, clearcoatRoughness: 0.05 }),
    ember: new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#8fb2ff", emissiveIntensity: 0.55, metalness: 0.4, roughness: 0.35 }),
  }), []);

  useFrame((state, dt) => {
    const g = group.current; if (!g) return;
    const p = reduced ? 1 : scrollStore.hero;           // 0..1 progreso del capítulo
    const build = reduced ? 1 : Math.min(1, 0.35 + p * 0.9 + (state.clock.elapsedTime > 0.2 ? 0.0 : 0));
    const t = state.clock.elapsedTime;
    // Parallax del cursor
    g.rotation.y += ((scrollStore.mouseX * 0.45 + p * 1.4 + (reduced ? 0 : t * 0.08)) - g.rotation.y) * Math.min(1, dt * 2.5);
    g.rotation.x += ((-scrollStore.mouseY * 0.2 - 0.15) - g.rotation.x) * Math.min(1, dt * 2.5);
    g.position.y = -0.9 - p * 0.6;
    blocks.current.forEach((m, i) => {
      if (!m) return;
      const d = data[i];
      const k = THREE.MathUtils.clamp((build * 1.35 - i / COLS * 0.6), 0, 1);
      const e = 1 - Math.pow(1 - k, 3);
      m.scale.y = Math.max(0.001, e);
      m.position.y = (d.h * e) / 2 + (i >= COLS - 3 ? p * 0.5 * (i - COLS + 4) : 0);
      m.rotation.y = d.twist * (0.4 + p * 1.6);
    });
  });

  return (
    <group ref={group}>
      {data.map((d, i) => (
        <mesh key={i} ref={(el) => { blocks.current[i] = el; }} position={[d.x, 0, d.z]} material={mats[d.mat]} castShadow>
          <boxGeometry args={[0.62, d.h, 0.62]} />
        </mesh>
      ))}
      {/* base mate */}
      <mesh position={[0, -0.04, 0]} receiveShadow>
        <cylinderGeometry args={[2.4, 2.5, 0.08, 64]} />
        <meshStandardMaterial color="#0c1222" metalness={0.6} roughness={0.5} />
      </mesh>
    </group>
  );
}

export default function HeroSculpture({ active, reduced }: { active: boolean; reduced: boolean }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.6]}
      camera={{ position: [0, 1.8, 6.2], fov: 38 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      aria-hidden
    >
      <fog attach="fog" args={["#05070d", 9, 18]} />
      <ambientLight intensity={0.7} />
      <spotLight position={[3, 7, 4]} angle={0.5} penumbra={1} intensity={260} color="#cfe0ff" />
      <pointLight position={[-4, 2, -2]} intensity={40} color="#3d6bff" />
      <pointLight position={[3, 1, 4]} intensity={30} color="#ffffff" />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={6} position={[0, 5, -6]} scale={[10, 2, 1]} color="#e6eeff" />
        <Lightformer form="rect" intensity={2} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 4, 1]} color="#7fa3ff" />
        <Lightformer form="ring" intensity={2} position={[5, 3, 3]} scale={3} color="#9fc0ff" />
      </Environment>
      <Float speed={reduced ? 0 : 1.2} rotationIntensity={0} floatIntensity={reduced ? 0 : 0.4}>
        <Sculpture reduced={reduced} />
      </Float>
    </Canvas>
  );
}
