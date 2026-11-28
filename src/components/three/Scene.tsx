"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  Float,
  Lightformer,
  MeshDistortMaterial,
  MeshTransmissionMaterial,
  PerformanceMonitor,
  PointMaterial,
  Points,
} from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useIsMobile, useStillMotion } from "@/lib/motion";

const { damp } = THREE.MathUtils;
const BG = new THREE.Color("#0b0912");

/* Deterministic PRNG so renders stay pure. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeStars(count: number, seed: number, spread: [number, number, number]) {
  const rand = mulberry32(seed);
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    arr[i * 3] = (rand() - 0.5) * spread[0];
    arr[i * 3 + 1] = (rand() - 0.5) * spread[1];
    arr[i * 3 + 2] = -rand() * spread[2] - 1;
  }
  return arr;
}

function scrollProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? window.scrollY / max : 0;
}

/* ---------- star field with mouse + scroll parallax ---------- */
function StarField({ mobile }: { mobile: boolean }) {
  const group = useRef<THREE.Group>(null);
  const near = useMemo(() => makeStars(mobile ? 260 : 900, 7, [26, 18, 8]), [mobile]);
  const far = useMemo(() => makeStars(mobile ? 220 : 700, 13, [40, 26, 14]), [mobile]);
  const nearRef = useRef<THREE.Points>(null);
  const farRef = useRef<THREE.Points>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    const p = scrollProgress();
    const { x, y } = state.pointer;
    group.current.rotation.y = damp(group.current.rotation.y, x * 0.06, 2, delta);
    group.current.rotation.x = damp(group.current.rotation.x, -y * 0.04, 2, delta);
    if (nearRef.current) nearRef.current.position.y = damp(nearRef.current.position.y, p * 4, 4, delta);
    if (farRef.current) {
      farRef.current.position.y = damp(farRef.current.position.y, p * 1.5, 4, delta);
      farRef.current.rotation.z += delta * 0.004;
    }
  });

  return (
    <group ref={group}>
      <Points ref={nearRef} positions={near} stride={3} frustumCulled={false}>
        <PointMaterial transparent color="#d9ceff" size={0.035} sizeAttenuation depthWrite={false} opacity={0.85} />
      </Points>
      <Points ref={farRef} positions={far} stride={3} frustumCulled={false}>
        <PointMaterial transparent color="#ffc9b8" size={0.03} sizeAttenuation depthWrite={false} opacity={0.5} />
      </Points>
    </group>
  );
}

/* ---------- floating iridescent glass blobs ---------- */
const BLOBS = [
  { pos: [-7.2, 3.6, -8], r: 1.2, color: "#b9a6ff", speed: 1.1 },
  { pos: [6.4, -3.6, -9], r: 1.5, color: "#ffb59e", speed: 0.9 },
  { pos: [-3.6, -4.4, -7], r: 0.8, color: "#7ee8c7", speed: 1.3 },
  { pos: [1.2, 4.6, -11], r: 1, color: "#cbb8ff", speed: 1 },
] as const;

function Blobs({ mobile }: { mobile: boolean }) {
  const group = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (!group.current) return;
    const p = scrollProgress();
    group.current.position.y = damp(group.current.position.y, p * 3, 3, delta);
    group.current.position.x = damp(group.current.position.x, state.pointer.x * 0.25, 2, delta);
  });
  const list = mobile ? BLOBS.slice(0, 2) : BLOBS;
  return (
    <group ref={group}>
      {list.map((b, i) => (
        <Float key={i} speed={b.speed} rotationIntensity={0.6} floatIntensity={1.2}>
          <mesh position={b.pos as unknown as [number, number, number]}>
            <icosahedronGeometry args={[b.r, mobile ? 16 : 32]} />
            <MeshDistortMaterial
              color={b.color}
              distort={0.38}
              speed={1.1}
              roughness={0.12}
              metalness={0.15}
              clearcoat={1}
              clearcoatRoughness={0.1}
              iridescence={1}
              iridescenceIOR={1.35}
              iridescenceThicknessRange={[120, 700]}
              transparent
              opacity={0.2}
              envMapIntensity={1}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

/* ---------- soft radial glow sprite ---------- */
function useGlowTexture() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d")!;
    const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, "rgba(205,190,255,0.9)");
    grd.addColorStop(0.35, "rgba(255,181,158,0.35)");
    grd.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);
}

/* ---------- hero object: iridescent glass torus knot ---------- */
function HeroKnot({ mobile, still }: { mobile: boolean; still: boolean }) {
  const outer = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.Mesh>(null);
  const mat = useRef<THREE.MeshPhysicalMaterial>(null);
  const glow = useRef<THREE.SpriteMaterial>(null);
  const hovered = useRef(false);
  const { viewport, invalidate } = useThree();
  const glowTex = useGlowTexture();

  useFrame((state, delta) => {
    const g = outer.current;
    const m = mesh.current;
    if (!g || !m) return;
    const vh = viewport.height;
    const scrollOffset = (window.scrollY / window.innerHeight) * vh;
    const baseX = mobile ? viewport.width * 0.22 : Math.min(viewport.width * 0.3, 3.6);
    const baseY = mobile ? vh * 0.3 : 0.1;
    g.position.x = baseX;
    g.position.y = baseY + scrollOffset;

    const { x, y } = state.pointer;
    g.rotation.x = damp(g.rotation.x, -y * 0.35, 3, delta);
    g.rotation.y = damp(g.rotation.y, x * 0.5, 3, delta);
    if (!still) {
      m.rotation.x += delta * 0.12;
      m.rotation.y += delta * 0.18;
    }
    const base = mobile ? 0.42 : 0.68;
    const s = damp(g.scale.x || base, (hovered.current ? 1.12 : 1) * base, 5, delta);
    g.scale.setScalar(s);
    if (mat.current) {
      mat.current.emissiveIntensity = damp(mat.current.emissiveIntensity, hovered.current ? 0.6 : 0.16, 4, delta);
    }
    if (glow.current) {
      glow.current.opacity = damp(glow.current.opacity, hovered.current ? 0.75 : 0.32, 4, delta);
    }
  });

  const setHover = (v: boolean) => {
    hovered.current = v;
    invalidate();
  };

  return (
    <group ref={outer}>
      <sprite scale={[6, 6, 1]} position={[0, 0, -1.2]}>
        <spriteMaterial
          ref={glow}
          map={glowTex}
          transparent
          opacity={0.2}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>
      <mesh ref={mesh} onPointerOver={() => setHover(true)} onPointerOut={() => setHover(false)}>
        <torusKnotGeometry args={[1, 0.34, mobile ? 128 : 220, mobile ? 18 : 32]} />
        {mobile ? (
          <meshPhysicalMaterial
            ref={mat}
            color="#d8ccff"
            emissive="#b9a6ff"
            emissiveIntensity={0.06}
            roughness={0.1}
            metalness={0.35}
            clearcoat={1}
            iridescence={1}
            iridescenceIOR={1.4}
            iridescenceThicknessRange={[100, 800]}
          />
        ) : (
          <MeshTransmissionMaterial
            ref={mat as never}
            background={BG}
            backside={false}
            samples={4}
            resolution={512}
            transmission={1}
            thickness={0.35}
            roughness={0.03}
            ior={1.35}
            chromaticAberration={0.22}
            anisotropicBlur={0.15}
            distortion={0.25}
            distortionScale={0.4}
            temporalDistortion={0.08}
            iridescence={1}
            iridescenceIOR={1.35}
            iridescenceThicknessRange={[100, 800]}
            clearcoat={1}
            color="#ffffff"
            emissive="#b9a6ff"
            emissiveIntensity={0.06}
          />
        )}
      </mesh>
    </group>
  );
}

/* When motion is paused the canvas only renders on demand: re-render on scroll/pointer. */
function DemandInvalidator({ active }: { active: boolean }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    if (!active) return;
    const fn = () => invalidate();
    window.addEventListener("scroll", fn, { passive: true });
    window.addEventListener("pointermove", fn, { passive: true });
    window.addEventListener("resize", fn);
    return () => {
      window.removeEventListener("scroll", fn);
      window.removeEventListener("pointermove", fn);
      window.removeEventListener("resize", fn);
    };
  }, [active, invalidate]);
  return null;
}

export default function Scene() {
  const mobile = useIsMobile();
  const still = useStillMotion();
  const [dpr, setDpr] = useState(mobile ? 1 : 1.5);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 animate-[fade-in_1.4s_ease-out_both]" aria-hidden>
      <Canvas
        eventSource={document.body}
        eventPrefix="client"
        frameloop={still ? "demand" : "always"}
        dpr={mobile ? 1 : dpr}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: !mobile, alpha: true, powerPreference: "high-performance" }}
      >
        <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)} />
        <DemandInvalidator active={still} />
        <ambientLight intensity={0.35} />
        <directionalLight position={[4, 5, 6]} intensity={1.4} color="#fff3ee" />
        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={3} color="#b9a6ff" position={[-5, 2, -2]} scale={[6, 3, 1]} />
          <Lightformer form="rect" intensity={2.5} color="#ffb59e" position={[5, -1, -1]} scale={[5, 5, 1]} />
          <Lightformer form="rect" intensity={1.5} color="#7ee8c7" position={[0, 5, 3]} rotation-x={Math.PI / 2} scale={[8, 2, 1]} />
          <Lightformer form="ring" intensity={2} color="#ffffff" position={[0, 0, 8]} scale={2} />
        </Environment>
        <StarField mobile={mobile} />
        <Blobs mobile={mobile} />
        <HeroKnot mobile={mobile} still={still} />
      </Canvas>
    </div>
  );
}
