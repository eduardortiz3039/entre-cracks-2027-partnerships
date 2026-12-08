"use client";

import { useLayoutEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** 600 cubos instanciados = capacidad objetivo, en dos bloques de 300 accesos. */
function Blocks({ reduced }: { reduced: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const group = useRef<THREE.Group>(null);
  useLayoutEffect(() => {
    const m = mesh.current; if (!m) return;
    const d = new THREE.Object3D(); const c = new THREE.Color();
    for (let i = 0; i < 600; i++) {
      const block = i < 300 ? 0 : 1;
      const j = i % 300;
      const x = (j % 10) * 0.42 - 2.1 + (block ? 0 : 0);
      const z = Math.floor((j % 100) / 10) * 0.42 - 2.1;
      const y = Math.floor(j / 100) * 0.42 + (block ? 1.4 : 0);
      d.position.set(x + (block ? 0.0 : 0), y, z);
      d.scale.setScalar(0.33);
      d.updateMatrix(); m.setMatrixAt(i, d.matrix);
      m.setColorAt(i, c.set(block ? "#3d6bff" : "#ffffff"));
    }
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, []);
  useFrame((s) => { if (group.current && !reduced) group.current.rotation.y = s.clock.elapsedTime * 0.15; });
  return (
    <group ref={group} position={[0, -1.4, 0]}>
      <instancedMesh ref={mesh} args={[undefined, undefined, 600]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial metalness={0.6} roughness={0.3} />
      </instancedMesh>
    </group>
  );
}

export default function ScaleBlocks({ active, reduced }: { active: boolean; reduced: boolean }) {
  return (
    <Canvas frameloop={active ? "always" : "never"} dpr={[1, 1.4]} camera={{ position: [5, 3.2, 6], fov: 34 }} aria-hidden>
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 6, 3]} intensity={2.4} />
      <pointLight position={[-4, 2, -3]} intensity={20} color="#3d6bff" />
      <Blocks reduced={reduced} />
    </Canvas>
  );
}
