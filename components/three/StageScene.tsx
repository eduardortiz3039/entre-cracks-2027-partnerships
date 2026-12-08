"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Environment, Lightformer, Html } from "@react-three/drei";
import * as THREE from "three";

/**
 * PROPUESTA CONCEPTUAL DE PRODUCCIÓN — no es un plano de sede ni un diseño final.
 * Geometría procedural. Escenario hacia -Z, público hacia +Z.
 */
export type StageView = "general" | "panelista" | "publico";
const views: Record<StageView, { pos: THREE.Vector3; target: THREE.Vector3 }> = {
  general: { pos: new THREE.Vector3(15, 11, 15), target: new THREE.Vector3(0, 1, 0) },
  panelista: { pos: new THREE.Vector3(0.4, 1.75, -3.2), target: new THREE.Vector3(0, 1.3, 6) },
  publico: { pos: new THREE.Vector3(0.6, 2.1, 9.8), target: new THREE.Vector3(0, 1.9, -4.2) },
};

const panelistX = [-1.8, -0.2, 1.4, 3.0, 4.6];
const modX = -4.6;

function Seat({ x, mod }: { x: number; mod?: boolean }) {
  return (
    <group position={[x, 0.5, -3.9]}>
      <mesh position={[0, 0.3, 0]}><boxGeometry args={[0.8, 0.14, 0.8]} /><meshStandardMaterial color={mod ? "#ffffff" : "#aab4cc"} roughness={0.5} /></mesh>
      <mesh position={[0, 0.7, -0.36]}><boxGeometry args={[0.8, 0.7, 0.1]} /><meshStandardMaterial color={mod ? "#ffffff" : "#aab4cc"} roughness={0.5} /></mesh>
      <mesh position={[0, 0.12, 0]}><boxGeometry args={[0.1, 0.24, 0.1]} /><meshStandardMaterial color="#1d2540" /></mesh>
    </group>
  );
}

function Label({ position, children, show }: { position: [number, number, number]; children: string; show: boolean }) {
  if (!show) return null;
  return (
    <Html position={position} center distanceFactor={16} style={{ pointerEvents: "none" }}>
      <span className="whitespace-nowrap rounded-full bg-ink/85 px-3 py-1 text-[11px] uppercase tracking-[.2em] text-white">{children}</span>
    </Html>
  );
}

function Rig({ view, controls }: { view: StageView; controls: React.RefObject<any> }) {
  const { camera, pointer } = useThree();
  const cam = camera as THREE.PerspectiveCamera;
  const look = useRef(new THREE.Vector3().copy(views.general.target));
  const settle = useRef(0);
  const prev = useRef<StageView>(view);
  if (prev.current !== view) { prev.current = view; settle.current = 1.6; }
  useFrame((_, dt) => {
    const goal = views[view];
    const k = Math.min(1, dt * 3.2);
    const c = controls.current;
    const fov = view === "general" ? 36 : 62;
    if (Math.abs(cam.fov - fov) > 0.05) { cam.fov += (fov - cam.fov) * k; cam.updateProjectionMatrix(); }
    if (view === "general") {
      if (settle.current > 0) {
        settle.current -= dt;
        cam.position.lerp(goal.pos, k);
        if (c) { c.target.lerp(goal.target, k); c.update(); }
      }
      if (c) c.enabled = settle.current <= 0;
      return;
    }
    if (c) c.enabled = false;
    cam.position.lerp(goal.pos, k);
    look.current.lerp(new THREE.Vector3(goal.target.x + pointer.x * 3.2, goal.target.y + pointer.y * 0.8, goal.target.z), k);
    cam.lookAt(look.current);
  });
  return null;
}

function Scene({ view }: { view: StageView }) {
  const controls = useRef<any>(null);
  const general = view === "general";
  const grid = useMemo(() => new THREE.GridHelper(26, 26, "#26304d", "#161d33"), []);
  const seats = useMemo(() => {
    const out: [number, number][] = [];
    for (let r = 0; r < 9; r++) for (let c = 0; c < 15; c++) out.push([-7 + c * 1, 1.6 + r * 0.8]);
    return out;
  }, []);
  const setSeats = (m: THREE.InstancedMesh | null) => {
    if (!m) return;
    const d = new THREE.Object3D();
    seats.forEach(([x, z], i) => { d.position.set(x, 0.18, z); d.updateMatrix(); m.setMatrixAt(i, d.matrix); });
    m.instanceMatrix.needsUpdate = true;
  };

  return (
    <>
      <color attach="background" args={["#070b17"]} />
      <fog attach="fog" args={["#070b17", 28, 60]} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[6, 12, 8]} intensity={1.2} />
      <pointLight position={[0, 4.5, -3]} intensity={30} color="#cfd9ff" distance={16} />
      <Environment resolution={64}><Lightformer form="rect" intensity={1.5} position={[0, 6, 0]} scale={[14, 14, 1]} rotation-x={Math.PI / 2} color="#cdd6ff" /></Environment>

      {/* Piso y rejilla */}
      <mesh position={[0, -0.05, 1]}><boxGeometry args={[22, 0.1, 22]} /><meshStandardMaterial color="#0d1427" roughness={0.9} /></mesh>
      <primitive object={grid} position={[0, 0.01, 1]} />

      {/* Escenario */}
      <mesh position={[0, 0.25, -4.2]}><boxGeometry args={[13, 0.5, 4]} /><meshStandardMaterial color="#1a2342" metalness={0.3} roughness={0.5} /></mesh>
      <mesh position={[0, 0.51, -2.2]}><boxGeometry args={[13, 0.02, 0.06]} /><meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.8} /></mesh>

      {/* Pantalla principal */}
      <mesh position={[0, 3.3, -6.1]}><boxGeometry args={[10, 3.6, 0.15]} /><meshStandardMaterial color="#05070d" emissive="#3d6bff" emissiveIntensity={0.55} /></mesh>
      <mesh position={[0, 3.3, -6.0]}><planeGeometry args={[9.4, 3]} /><meshBasicMaterial color="#0d1840" /></mesh>

      {/* Asientos: moderador + 5 panelistas */}
      <Seat x={modX} mod />
      {panelistX.map((x) => <Seat key={x} x={x} />)}

      {/* Iluminación: truss y focos */}
      <mesh position={[0, 5.6, -3]}><boxGeometry args={[13, 0.12, 0.12]} /><meshStandardMaterial color="#2a3350" metalness={0.7} roughness={0.4} /></mesh>
      {[-5.5, -3.3, -1.1, 1.1, 3.3, 5.5].map((x) => (
        <group key={x} position={[x, 5.45, -3]} rotation={[0.35, 0, 0]}>
          <mesh><cylinderGeometry args={[0.16, 0.26, 0.4, 12]} /><meshStandardMaterial color="#10162c" emissive="#ffffff" emissiveIntensity={0.9} /></mesh>
        </group>
      ))}
      <mesh position={[0, 5.6, 4]}><boxGeometry args={[13, 0.12, 0.12]} /><meshStandardMaterial color="#2a3350" metalness={0.7} roughness={0.4} /></mesh>

      {/* Backstage y acceso */}
      <mesh position={[0, 1.3, -7.6]}><boxGeometry args={[13, 2.6, 2]} /><meshStandardMaterial color="#141b33" roughness={0.8} /></mesh>
      {[0, 1].map((i) => (
        <mesh key={i} position={[7.2 + i * 0.5, 0.12 + (1 - i) * 0.12 - 0.06 + 0.06, -3.2]}>
          <boxGeometry args={[0.5, 0.24 - i * 0.12, 1.4]} /><meshStandardMaterial color="#5b6a94" />
        </mesh>
      ))}
      <mesh position={[6.9, 0.25, -5.2]}><boxGeometry args={[0.5, 0.5, 2.6]} /><meshStandardMaterial color="#1d2540" /></mesh>

      {/* Público */}
      <instancedMesh ref={setSeats} args={[undefined, undefined, seats.length]}>
        <boxGeometry args={[0.6, 0.36, 0.6]} /><meshStandardMaterial color="#4b5a85" roughness={0.7} />
      </instancedMesh>

      {/* Cámaras: tripiés */}
      {[[-7.4, 3.5], [7.4, 3.5], [0, 10.4]].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]} rotation={[0, x === 0 ? Math.PI : x < 0 ? -0.9 : 0.9, 0]}>
          <mesh position={[0, 0.9, 0]}><cylinderGeometry args={[0.05, 0.05, 1.8, 6]} /><meshStandardMaterial color="#8a93a8" /></mesh>
          <mesh position={[0, 1.95, 0]}><boxGeometry args={[0.5, 0.36, 0.7]} /><meshStandardMaterial color="#05070d" emissive="#ffffff" emissiveIntensity={0.15} /></mesh>
          <mesh position={[0, 1.95, 0.42]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.12, 0.12, 0.2, 10]} /><meshStandardMaterial color="#3d6bff" /></mesh>
        </group>
      ))}

      {/* Etiquetas (vista general) */}
      <Label show={general} position={[modX, 2.2, -3.9]}>Moderador</Label>
      <Label show={general} position={[1.4, 2.6, -3.9]}>5 panelistas</Label>
      <Label show={general} position={[0, 5.4, -6.1]}>Pantalla principal</Label>
      <Label show={general} position={[-3, 6.6, -3]}>Iluminación</Label>
      <Label show={general} position={[0, 2.6, 6]}>Público</Label>
      <Label show={general} position={[-7.4, 3.9, 3.5]}>Cámara</Label>
      <Label show={general} position={[7.4, 1.7, -3.2]}>Acceso al escenario</Label>
      <Label show={general} position={[0, 3.4, -7.6]}>Backstage</Label>

      <OrbitControls ref={controls} makeDefault enablePan={false} minDistance={9} maxDistance={34} minPolarAngle={0.3} maxPolarAngle={1.35} target={[0, 1, 0]} />
      <Rig view={view} controls={controls} />
    </>
  );
}

export default function StageScene({ active, view }: { active: boolean; view: StageView }) {
  return (
    <Canvas frameloop={active ? "always" : "never"} dpr={[1, 1.5]} camera={{ position: [15, 11, 15], fov: view === "general" ? 36 : 62 }}
      aria-label="Modelo 3D conceptual del escenario principal: cinco posiciones para panelistas, moderador, pantalla, iluminación, público, cámaras, acceso y backstage">
      <Scene view={view} />
    </Canvas>
  );
}
