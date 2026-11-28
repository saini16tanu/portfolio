"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useIsMobile, useStillMotion } from "@/lib/motion";

/* ---------------- graph ---------------- */

const LAV = new THREE.Color("#b9a6ff");
const PEACH = new THREE.Color("#ffb59e");
const BASE_NODE = new THREE.Color("#9b91a3");
const BASE_EDGE = new THREE.Color("#4a3f55");
const { damp } = THREE.MathUtils;

type Graph = { pos: THREE.Vector3[]; edges: [number, number][]; adj: { to: number; e: number; w: number }[][] };

function buildGraph(n: number): Graph {
  // binary tree (parent of i is (i-1)>>1) + a few cross edges, laid out as a cone in 3D
  const depth = (i: number) => Math.floor(Math.log2(i + 1));
  const levels: number[][] = [];
  for (let i = 0; i < n; i++) (levels[depth(i)] ??= []).push(i);
  const pos: THREE.Vector3[] = [];
  levels.forEach((ids, d) => {
    ids.forEach((id, k) => {
      const a = (k / ids.length) * Math.PI * 2 + d * 0.6;
      const r = d * 0.72;
      pos[id] = new THREE.Vector3(Math.cos(a) * r, 1.7 - d * 0.85, Math.sin(a) * r);
    });
  });
  const edges: [number, number][] = [];
  for (let i = 1; i < n; i++) edges.push([(i - 1) >> 1, i]);
  const cross: [number, number][] = [[1, 2], [3, 6], [4, 9], [5, 12], [7, 16], [10, 21], [13, 26], [8, 18], [11, 24]];
  for (const [a, b] of cross) if (a < n && b < n) edges.push([a, b]);
  const adj: Graph["adj"] = pos.map(() => []);
  edges.forEach(([a, b], e) => {
    const w = Math.max(1, Math.round(pos[a].distanceTo(pos[b]) * 4));
    adj[a].push({ to: b, e, w });
    adj[b].push({ to: a, e, w });
  });
  adj.forEach((l) => l.sort((p, q) => p.to - q.to));
  return { pos, edges, adj };
}

/* ---------------- algorithms → step lists ---------------- */

type Step = { node?: number; edge?: number; path?: { nodes: number[]; edges: number[] }; text: string };
const fmt = (a: number[]) => `[${a.slice(0, 4).join(", ")}${a.length > 4 ? ", …" : ""}]`;

function bfs(g: Graph): Step[] {
  const steps: Step[] = [];
  const seen = new Set([0]);
  const q = [0];
  while (q.length) {
    const u = q.shift()!;
    const pushed: number[] = [];
    for (const { to, e } of g.adj[u]) {
      if (seen.has(to)) continue;
      seen.add(to);
      q.push(to);
      pushed.push(e);
    }
    steps.push({ node: u, text: `bfs(0) → visit ${u} · queue ${fmt(q)}` });
    for (const e of pushed) steps.push({ edge: e, text: `bfs(0) → visit ${u} · queue ${fmt(q)}` });
  }
  return steps;
}

function dfs(g: Graph): Step[] {
  const steps: Step[] = [];
  const seen = new Set<number>();
  const stack: { u: number; via?: number }[] = [{ u: 0 }];
  while (stack.length) {
    const { u, via } = stack.pop()!;
    if (seen.has(u)) continue;
    seen.add(u);
    const rest = stack.filter((s) => !seen.has(s.u)).map((s) => s.u).reverse();
    if (via !== undefined) steps.push({ edge: via, text: `dfs(0) → visit ${u} · stack ${fmt(rest)}` });
    steps.push({ node: u, text: `dfs(0) → visit ${u} · stack ${fmt(rest)}` });
    for (let k = g.adj[u].length - 1; k >= 0; k--) {
      const { to, e } = g.adj[u][k];
      if (!seen.has(to)) stack.push({ u: to, via: e });
    }
  }
  return steps;
}

function dijkstra(g: Graph, target: number): Step[] {
  const n = g.pos.length;
  const dist = Array(n).fill(Infinity);
  const prev: { u: number; e: number }[] = Array(n);
  const done = new Set<number>();
  dist[0] = 0;
  const steps: Step[] = [];
  while (done.size < n) {
    let u = -1;
    for (let i = 0; i < n; i++) if (!done.has(i) && (u < 0 || dist[i] < dist[u])) u = i;
    if (u < 0 || dist[u] === Infinity) break;
    done.add(u);
    steps.push({ node: u, text: `dijkstra(0→${target}) → pop ${u} · dist ${dist[u]}` });
    if (u === target) break;
    for (const { to, e, w } of g.adj[u]) {
      if (done.has(to) || dist[u] + w >= dist[to]) continue;
      dist[to] = dist[u] + w;
      prev[to] = { u, e };
      steps.push({ edge: e, text: `dijkstra(0→${target}) → relax ${u}→${to} · dist ${dist[to]}` });
    }
  }
  const nodes = [target];
  const edges: number[] = [];
  for (let v = target; v !== 0 && prev[v]; v = prev[v].u) {
    edges.push(prev[v].e);
    nodes.push(prev[v].u);
  }
  nodes.reverse();
  steps.push({ path: { nodes, edges }, text: `path ${nodes.join(" → ")} · cost ${dist[target]}` });
  return steps;
}

/* ---------------- label sprites ---------------- */

function labelTexture(n: number) {
  const c = document.createElement("canvas");
  c.width = c.height = 96;
  const g = c.getContext("2d")!;
  g.fillStyle = "rgba(12,10,14,0.92)";
  g.strokeStyle = "#fff";
  g.lineWidth = 4;
  g.beginPath();
  g.arc(48, 48, 40, 0, Math.PI * 2);
  g.fill();
  g.stroke();
  g.fillStyle = "#fff";
  g.font = "600 38px ui-monospace, SFMono-Regular, Menlo, monospace";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(String(n), 48, 50);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const ALGO_EVENT = "algo-step"; // listened to by AlgoTicker
const emit = (text: string) => window.dispatchEvent(new CustomEvent(ALGO_EVENT, { detail: text }));

/* ---------------- scene ---------------- */

function GraphViz({ mobile, still }: { mobile: boolean; still: boolean }) {
  const n = mobile ? 15 : 27;
  const g = useMemo(() => buildGraph(n), [n]);
  const runs = useMemo(() => [bfs(g), dfs(g), dijkstra(g, n - 1)], [g, n]);
  const textures = useMemo(() => g.pos.map((_, i) => labelTexture(i)), [g]);
  const linePos = useMemo(() => {
    const a = new Float32Array(g.edges.length * 6);
    g.edges.forEach(([u, v], i) => {
      g.pos[u].toArray(a, i * 6);
      g.pos[v].toArray(a, i * 6 + 3);
    });
    return a;
  }, [g]);
  const lineCol = useMemo(() => new Float32Array(g.edges.length * 6), [g]);

  const outer = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const lines = useRef<THREE.LineSegments>(null);
  const sprites = useRef<(THREE.Sprite | null)[]>([]);
  const pointer = useRef({ x: 0, y: 0 });
  // animation state: 0 = idle, 1 = visited / explored, 2 = on shortest path
  const st = useRef({ run: 0, step: 0, timer: 0, hold: 0, nodes: new Uint8Array(n), edges: new Uint8Array(g.edges.length) });
  const tmp = useRef(new THREE.Color());
  const { viewport } = useThree();

  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    const s = st.current;
    s.nodes = new Uint8Array(n);
    s.edges = new Uint8Array(g.edges.length);
    if (still) {
      // static: show a finished BFS
      runs[0].forEach((p) => {
        if (p.node !== undefined) s.nodes[p.node] = 1;
        if (p.edge !== undefined) s.edges[p.edge] = 1;
      });
      emit(`bfs(0) · ${n} nodes visited`);
    } else emit(runs[0][0].text);
    return () => window.removeEventListener("pointermove", move);
  }, [still, runs, n, g]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const s = st.current;
    const c = tmp.current;

    // run the algorithm timeline
    if (!still) {
      if (s.hold > 0) {
        s.hold -= dt;
        if (s.hold <= 0) {
          s.nodes.fill(0);
          s.edges.fill(0);
          s.run = (s.run + 1) % runs.length;
          s.step = 0;
          s.timer = 0.6;
        }
      } else if ((s.timer -= dt) <= 0) {
        const steps = runs[s.run];
        const p = steps[s.step];
        if (p.node !== undefined) s.nodes[p.node] = 1;
        if (p.edge !== undefined) s.edges[p.edge] = 1;
        if (p.path) {
          p.path.nodes.forEach((v) => (s.nodes[v] = 2));
          p.path.edges.forEach((e) => (s.edges[e] = 2));
        }
        emit(p.text);
        s.step++;
        s.timer = p.edge !== undefined ? 0.28 : 0.5;
        if (s.step >= steps.length) s.hold = 2.6;
      }
    }

    // hero-only: follow the page and fade out on scroll
    const vh = window.innerHeight || 1;
    const fade = 1 - Math.min(window.scrollY / (vh * 0.8), 1);
    if (outer.current) {
      outer.current.position.y = mobile ? 0.6 : 0.1;
      outer.current.position.x = mobile ? 0 : Math.min(viewport.width * 0.04, 0.5);
      outer.current.rotation.x = damp(outer.current.rotation.x, 0.18 + pointer.current.y * 0.12, 2.5, dt);
      outer.current.rotation.z = damp(outer.current.rotation.z, -pointer.current.x * 0.06, 2.5, dt);
      outer.current.visible = fade > 0.01;
    }
    if (inner.current && !still) inner.current.rotation.y += dt * 0.08;

    const k = still ? 1 : 1 - Math.exp(-dt * 6);
    sprites.current.forEach((sp, i) => {
      if (!sp) return;
      const m = sp.material as THREE.SpriteMaterial;
      const state = s.nodes[i];
      c.copy(state === 2 ? PEACH : state === 1 ? LAV : BASE_NODE);
      m.color.lerp(c, k);
      const targetOpacity = (state ? 0.62 : 0.22) * fade;
      m.opacity += (targetOpacity - m.opacity) * k;
      const sc = (mobile ? 0.26 : 0.22) * (state === 2 ? 1.25 : 1);
      sp.scale.setScalar(sp.scale.x + (sc - sp.scale.x) * k);
    });

    const ln = lines.current;
    if (ln) {
      const col = ln.geometry.attributes.color.array as Float32Array;
      for (let e = 0; e < s.edges.length; e++) {
        const state = s.edges[e];
        c.copy(state ? PEACH : BASE_EDGE);
        if (state === 1) c.multiplyScalar(0.75);
        for (let v = 0; v < 2; v++) {
          const o = e * 6 + v * 3;
          col[o] += (c.r - col[o]) * k;
          col[o + 1] += (c.g - col[o + 1]) * k;
          col[o + 2] += (c.b - col[o + 2]) * k;
        }
      }
      ln.geometry.attributes.color.needsUpdate = true;
      (ln.material as THREE.LineBasicMaterial).opacity = 0.4 * fade;
    }
  });

  return (
    <group ref={outer} scale={mobile ? 0.7 : 0.85}>
      <group ref={inner}>
        <lineSegments ref={lines}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[linePos, 3]} />
            <bufferAttribute attach="attributes-color" args={[lineCol, 3]} />
          </bufferGeometry>
          <lineBasicMaterial vertexColors transparent opacity={0.55} depthWrite={false} />
        </lineSegments>
        {g.pos.map((p, i) => (
          <sprite
            key={i}
            position={p}
            scale={0.22}
            ref={(el) => {
              sprites.current[i] = el;
            }}
          >
            <spriteMaterial map={textures[i]} color={BASE_NODE} transparent opacity={0.22} depthWrite={false} />
          </sprite>
        ))}
      </group>
    </group>
  );
}

/* =================== calm background: stars + far ring + hero graph =================== */

const SECTION_IDS = ["top", "about", "projects", "open-source", "skills", "experience", "contact"];
// a gentle tint per section (hero → contact)
const TINTS = ["#b9a6ff", "#c9a3c4", "#ffb59e", "#b9a6ff", "#c9a3c4", "#b9a6ff", "#ffb59e"].map((c) => new THREE.Color(c));
const CAM_Z = 9.5;

const world = { section: 0, tint: new THREE.Color("#b9a6ff"), px: 0, py: 0 };

/** Camera never travels into the scene: only subtle mouse parallax and a tiny scroll zoom. */
function CameraRig() {
  const els = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    els.current = SECTION_IDS.map((id) => document.getElementById(id));
    const move = (e: PointerEvent) => {
      world.px = (e.clientX / window.innerWidth) * 2 - 1;
      world.py = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  useFrame(({ camera }, delta) => {
    const dt = Math.min(delta, 0.05);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? window.scrollY / max : 0;
    const mid = window.scrollY + window.innerHeight * 0.5;
    let sec = 0;
    els.current.forEach((el, i) => {
      if (el && el.offsetTop <= mid) sec = i;
    });
    world.section = sec;
    world.tint.lerp(TINTS[sec], 1 - Math.exp(-dt * 2));
    camera.position.z = damp(camera.position.z, CAM_Z - p * 1.2, 2, dt);
    camera.position.x = damp(camera.position.x, world.px * 0.35, 2, dt);
    camera.position.y = damp(camera.position.y, -world.py * 0.25, 2, dt);
    camera.lookAt(0, 0, -20);
  });
  return null;
}

function rand(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const WHITE_ISH = new THREE.Color("#efeaf2");

/** Soft starfield far behind everything; drifts slowly upward with scroll. */
function Stars({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const pos = useMemo(() => {
    const r = rand(11);
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      a[i * 3] = (r() - 0.5) * 70;
      a[i * 3 + 1] = (r() - 0.5) * 44;
      a[i * 3 + 2] = -8 - r() * 50;
    }
    return a;
  }, [count]);
  useFrame((_, d) => {
    const pts = ref.current;
    if (!pts) return;
    pts.rotation.z += d * 0.003;
    pts.position.y = damp(pts.position.y, window.scrollY * 0.0012, 2, Math.min(d, 0.05));
    (pts.material as THREE.PointsMaterial).color.copy(world.tint).lerp(WHITE_ISH, 0.6);
  });
  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[pos, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.09} sizeAttenuation transparent opacity={0.45} depthWrite={false} />
    </points>
  );
}

/** A faint ring far in the background, slowly rotating. Never comes near the camera. */
function FarRing() {
  const g = useRef<THREE.Group>(null);
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  useFrame((_, d) => {
    if (g.current) {
      g.current.rotation.z += d * 0.02;
      g.current.rotation.x = 0.9 + world.py * 0.03;
      g.current.rotation.y = world.px * 0.05;
    }
    mat.current?.color.copy(world.tint);
  });
  return (
    <group ref={g} position={[2, 1, -38]}>
      <mesh>
        <torusGeometry args={[11, 0.05, 8, 180]} />
        <meshBasicMaterial ref={mat} transparent opacity={0.08} depthWrite={false} />
      </mesh>
    </group>
  );
}

export default function Scene() {
  const mobile = useIsMobile();
  const still = useStillMotion();
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 opacity-80 animate-[fade-in_1.2s_ease-out_both]" aria-hidden>
      <Canvas
        frameloop={still ? "demand" : "always"}
        dpr={mobile ? 1 : [1, 1.5]}
        camera={{ position: [0, 0, CAM_Z], fov: mobile ? 55 : 45, near: 0.1, far: 120 }}
        gl={{ antialias: !mobile, alpha: true, powerPreference: "high-performance" }}
      >
        <CameraRig />
        <Stars count={mobile ? 500 : 1400} />
        <FarRing />
        <GraphViz key={`${mobile}-${still}`} mobile={mobile} still={still} />
      </Canvas>
    </div>
  );
}
