"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useIsMobile, useStillMotion } from "@/lib/motion";

const EMERALD = new THREE.Color("#34d399");
const WHITE = new THREE.Color("#e8e8ea");
const { damp } = THREE.MathUtils;

/* deterministic PRNG so the network looks the same on every load */
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Net = {
  nodes: Float32Array;
  colors: Float32Array;
  linePos: Float32Array;
  edges: [number, number][];
  out: number[][];
  firstLayerEdges: number[];
};

function buildNetwork(layers: number[]): Net {
  const r = rng(42);
  const L = layers.length;
  const pts: THREE.Vector3[] = [];
  const byLayer: number[][] = [];
  layers.forEach((n, l) => {
    const ids: number[] = [];
    const x = (l - (L - 1) / 2) * 1.55;
    const radius = 0.9 + 0.9 * Math.sin((Math.PI * (l + 0.5)) / L);
    for (let i = 0; i < n; i++) {
      const a = r() * Math.PI * 2;
      const d = Math.sqrt(r()) * radius;
      pts.push(new THREE.Vector3(x + (r() - 0.5) * 0.25, Math.cos(a) * d, Math.sin(a) * d));
      ids.push(pts.length - 1);
    }
    byLayer.push(ids);
  });

  const edges: [number, number][] = [];
  const out: number[][] = pts.map(() => []);
  for (let l = 0; l < L - 1; l++) {
    const next = byLayer[l + 1];
    for (const a of byLayer[l]) {
      const picks = new Set<number>();
      while (picks.size < 3) picks.add(next[Math.floor(r() * next.length)]);
      for (const b of picks) {
        out[a].push(edges.length);
        edges.push([a, b]);
      }
    }
  }

  const nodes = new Float32Array(pts.length * 3);
  const colors = new Float32Array(pts.length * 3);
  pts.forEach((p, i) => {
    p.toArray(nodes, i * 3);
    (r() < 0.16 ? EMERALD : WHITE).toArray(colors, i * 3);
  });
  const linePos = new Float32Array(edges.length * 6);
  edges.forEach(([a, b], i) => {
    pts[a].toArray(linePos, i * 6);
    pts[b].toArray(linePos, i * 6 + 3);
  });
  const firstLayerEdges = byLayer[0].flatMap((a) => out[a]);
  return { nodes, colors, linePos, edges, out, firstLayerEdges };
}

/* round, soft points with per-vertex color */
function makePointMaterial(size: number) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexColors: true,
    uniforms: { uSize: { value: size }, uOpacity: { value: 1 }, uDpr: { value: 1 } },
    vertexShader: /* glsl */ `
      uniform float uSize; uniform float uDpr;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = uSize * uDpr * (8.0 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      varying vec3 vColor;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.2, d);
        gl_FragColor = vec4(vColor, a * uOpacity);
      }`,
  });
}

function pageScroll() {
  const vh = window.innerHeight || 1;
  return { hero: Math.min(window.scrollY / vh, 1.5), y: window.scrollY / vh };
}

function Network({ mobile, still }: { mobile: boolean; still: boolean }) {
  const layers = useMemo(() => (mobile ? [6, 10, 14, 10, 6] : [12, 20, 28, 28, 20, 12]), [mobile]);
  const net = useMemo(() => buildNetwork(layers), [layers]);
  const pulseCount = mobile ? 8 : 22;
  const dpr = useThree((s) => s.viewport.dpr);

  const outer = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const pulseGeo = useRef<THREE.BufferGeometry>(null);
  const nodesRef = useRef<THREE.Points>(null);
  const pulsesRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const pointer = useRef({ x: 0, y: 0 });

  const nodeMat = useMemo(() => makePointMaterial(mobile ? 2.2 : 2), [mobile]);
  const pulseMat = useMemo(() => makePointMaterial(mobile ? 4.2 : 3.8), [mobile]);
  const lineMat = useMemo(
    () => new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.075, depthWrite: false }),
    [],
  );

  // pulse state lives in refs (mutated per frame)
  const pulses = useRef<{ e: number; t: number; s: number }[] | null>(null);
  const pulsePos = useMemo(() => new Float32Array(pulseCount * 3), [pulseCount]);
  const pulseCol = useMemo(() => {
    const c = new Float32Array(pulseCount * 3);
    for (let i = 0; i < pulseCount; i++) EMERALD.toArray(c, i * 3);
    return c;
  }, [pulseCount]);

  useEffect(() => {
    const r = rng(7);
    pulses.current = Array.from({ length: pulseCount }, () => ({
      e: Math.floor(r() * net.edges.length),
      t: r(),
      s: 0.35 + r() * 0.35,
    }));
    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [pulseCount, net]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const nm = nodesRef.current?.material as THREE.ShaderMaterial | undefined;
    const pm = pulsesRef.current?.material as THREE.ShaderMaterial | undefined;
    const lm = linesRef.current?.material as THREE.LineBasicMaterial | undefined;
    if (!nm || !pm || !lm) return;
    nm.uniforms.uDpr.value = dpr;
    pm.uniforms.uDpr.value = dpr;

    // scroll: drift up a little and fade
    const { hero, y } = pageScroll();
    const fade = 1 - Math.min(hero, 1) * 0.55;
    nm.uniforms.uOpacity.value = 0.85 * fade;
    pm.uniforms.uOpacity.value = fade;
    lm.opacity = 0.075 * fade;

    if (outer.current) {
      outer.current.position.y = damp(outer.current.position.y, y * 0.6, 4, dt);
      outer.current.rotation.x = damp(outer.current.rotation.x, pointer.current.y * 0.12, 2.5, dt);
      outer.current.rotation.z = damp(outer.current.rotation.z, -pointer.current.x * 0.05, 2.5, dt);
    }
    if (inner.current && !still) inner.current.rotation.y += dt * 0.06;

    // move data pulses along edges
    const ps = pulses.current;
    if (!ps || !pulseGeo.current) return;
    const pos = pulseGeo.current.attributes.position.array as Float32Array;
    for (let i = 0; i < ps.length; i++) {
      const p = ps[i];
      if (!still) p.t += dt * p.s;
      if (p.t >= 1) {
        const [, b] = net.edges[p.e];
        const nextEdges = net.out[b];
        p.e = nextEdges.length
          ? nextEdges[Math.floor(Math.random() * nextEdges.length)]
          : net.firstLayerEdges[Math.floor(Math.random() * net.firstLayerEdges.length)];
        p.t = 0;
      }
      const [a, b] = net.edges[p.e];
      for (let k = 0; k < 3; k++) {
        pos[i * 3 + k] = net.nodes[a * 3 + k] + (net.nodes[b * 3 + k] - net.nodes[a * 3 + k]) * p.t;
      }
    }
    pulseGeo.current.attributes.position.needsUpdate = true;
  });

  return (
    <group ref={outer}>
      <group ref={inner} rotation={[0.25, -0.5, 0]}>
        <lineSegments ref={linesRef} material={lineMat}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[net.linePos, 3]} />
          </bufferGeometry>
        </lineSegments>
        <points ref={nodesRef} material={nodeMat}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[net.nodes, 3]} />
            <bufferAttribute attach="attributes-color" args={[net.colors, 3]} />
          </bufferGeometry>
        </points>
        <points ref={pulsesRef} material={pulseMat} frustumCulled={false}>
          <bufferGeometry ref={pulseGeo}>
            <bufferAttribute attach="attributes-position" args={[pulsePos, 3]} />
            <bufferAttribute attach="attributes-color" args={[pulseCol, 3]} />
          </bufferGeometry>
        </points>
      </group>
    </group>
  );
}

/* when motion is still, render on demand: redraw on scroll / pointer only */
function DemandInvalidator({ active }: { active: boolean }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    if (!active) return;
    const fn = () => invalidate();
    window.addEventListener("scroll", fn, { passive: true });
    window.addEventListener("resize", fn);
    return () => {
      window.removeEventListener("scroll", fn);
      window.removeEventListener("resize", fn);
    };
  }, [active, invalidate]);
  return null;
}

export default function Scene() {
  const mobile = useIsMobile();
  const still = useStillMotion();
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 animate-[fade-in_1.2s_ease-out_both]" aria-hidden>
      <Canvas
        frameloop={still ? "demand" : "always"}
        dpr={mobile ? 1 : [1, 1.5]}
        camera={{ position: [0, 0, mobile ? 9.5 : 7.5], fov: 50 }}
        gl={{ antialias: !mobile, alpha: true, powerPreference: "low-power" }}
      >
        <DemandInvalidator active={still} />
        <Network mobile={mobile} still={still} />
      </Canvas>
    </div>
  );
}
