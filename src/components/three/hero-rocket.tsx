"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Outlines } from "@react-three/drei";
import * as THREE from "three";

/** 3-step toon ramp so the 3D model looks flat and hand-drawn, like the rest of the site. */
function useToonRamp() {
  return useMemo(() => {
    const data = new Uint8Array([90, 180, 255]);
    const tex = new THREE.DataTexture(data, 3, 1, THREE.RedFormat);
    tex.minFilter = THREE.NearestFilter;
    tex.magFilter = THREE.NearestFilter;
    tex.needsUpdate = true;
    return tex;
  }, []);
}

function Toon({ color }: { color: string }) {
  const ramp = useToonRamp();
  return <meshToonMaterial color={color} gradientMap={ramp} />;
}

const INK = "#121212";
const OUTLINE = 0.045;

function Rocket() {
  const group = useRef<THREE.Group>(null);
  const flame = useRef<THREE.Mesh>(null);

  const bodyGeo = useMemo(() => {
    // A soft, chubby rocket silhouette, spun around its axis.
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const y = -1.1 + t * 2.6;
      const r = Math.max(0.001, 0.62 * Math.sin(Math.PI * Math.pow(t, 0.75)) * (1 - 0.25 * t));
      pts.push(new THREE.Vector2(r, y));
    }
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const { x, y } = state.pointer;
    // lean toward the cursor
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, -x * 0.45, 4, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, y * 0.3, 4, delta);
    g.rotation.y += delta * 0.35;
    if (flame.current) {
      const s = 0.85 + Math.sin(state.clock.elapsedTime * 28) * 0.15;
      flame.current.scale.set(1, s, 1);
    }
  });

  return (
    <group ref={group}>
      <mesh geometry={bodyGeo}>
        <Toon color="#ffd23f" />
        <Outlines thickness={OUTLINE} color={INK} />
      </mesh>
      {/* window */}
      <mesh position={[0, 0.45, 0.5]} rotation={[0.12, 0, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.14, 32]} />
        <Toon color="#fff8ec" />
        <Outlines thickness={OUTLINE} color={INK} />
      </mesh>
      {/* fins */}
      {[0, (2 * Math.PI) / 3, (4 * Math.PI) / 3].map((a) => (
        <mesh key={a} position={[Math.sin(a) * 0.52, -0.78, Math.cos(a) * 0.52]} rotation={[0, a, 0]}>
          <boxGeometry args={[0.08, 0.6, 0.42]} />
          <Toon color="#ff9ecf" />
          <Outlines thickness={OUTLINE} color={INK} />
        </mesh>
      ))}
      {/* flame */}
      <mesh ref={flame} position={[0, -1.35, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.26, 0.6, 24]} />
        <Toon color="#ff5a36" />
        <Outlines thickness={OUTLINE} color={INK} />
      </mesh>
    </group>
  );
}

function Orbiter({ radius, speed, color, size, offset }: { radius: number; speed: number; color: string; size: number; offset: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed + offset;
    if (ref.current) {
      ref.current.position.set(Math.cos(t) * radius, Math.sin(t * 1.3) * 0.5, Math.sin(t) * radius);
      ref.current.rotation.x = t;
      ref.current.rotation.y = t * 0.7;
    }
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[size, 0]} />
      <Toon color={color} />
      <Outlines thickness={OUTLINE} color={INK} />
    </mesh>
  );
}

export default function HeroRocket() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      aria-hidden
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} />
      <Float speed={2.2} rotationIntensity={0.3} floatIntensity={1.1}>
        <group rotation={[0, 0, -0.35]}>
          <Rocket />
        </group>
      </Float>
      <Orbiter radius={1.7} speed={0.8} color="#4361ff" size={0.16} offset={0} />
      <Orbiter radius={1.9} speed={0.6} color="#2ec4a0" size={0.12} offset={2} />
      <Orbiter radius={1.5} speed={1} color="#ff5a36" size={0.1} offset={4} />
    </Canvas>
  );
}
