"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useIsMobile, useStillMotion } from "@/lib/motion";

/* ============ Black hole ("Shunya") with accretion disk, lensing glow and stars ============ */

const { damp, clamp } = THREE.MathUtils;
const input = { px: 0, py: 0 };

const NOISE = /* glsl */ `
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
  }
  float fbm(vec2 p){
    float v = 0.0, a = 0.5;
    for (int i = 0; i < OCTAVES; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
    return v;
  }
`;

const PALETTE = /* glsl */ `
  vec3 hot = vec3(1.0, 0.93, 0.86);
  vec3 peach = vec3(1.0, 0.71, 0.62);
  vec3 lav = vec3(0.725, 0.65, 1.0);
  vec3 wine = vec3(0.55, 0.18, 0.33);
`;

/** Flat accretion disk (ring). Swirling streaks, hotter inside, brighter on the approaching side. */
function diskMaterial(octaves: number) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uFade: { value: 1 } },
    defines: { OCTAVES: octaves },
    vertexShader: /* glsl */ `
      varying vec2 vPos;
      void main(){ vPos = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform float uTime; uniform float uFade;
      varying vec2 vPos;
      ${NOISE}
      void main(){
        ${PALETTE}
        float r = length(vPos);
        float a = atan(vPos.y, vPos.x);
        float t = clamp((r - 1.25) / (4.3 - 1.25), 0.0, 1.0);
        // keplerian-ish swirl: inner parts move faster
        float swirl = a * 2.0 + uTime * (0.9 / (r * r)) * 3.0;
        float streaks = fbm(vec2(swirl * 1.6, r * 3.2 - uTime * 0.15));
        streaks = 0.35 + 1.1 * pow(streaks, 1.6);
        vec3 col = mix(hot, peach, smoothstep(0.0, 0.25, t));
        col = mix(col, lav, smoothstep(0.25, 0.65, t));
        col = mix(col, wine, smoothstep(0.65, 1.0, t));
        float doppler = 0.55 + 0.75 * (0.5 + 0.5 * sin(a));
        float inner = smoothstep(0.0, 0.04, t);
        float bright = pow(1.0 - t, 1.7) * inner * streaks * doppler;
        gl_FragColor = vec4(col * bright * 1.35, bright * uFade);
        gl_FragColor.rgb *= uFade;
      }`,
  });
}

/** Camera-facing layer: photon ring, lensed far side of the disk wrapping around the hole, soft halo. */
function lensMaterial(octaves: number) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uFade: { value: 1 } },
    defines: { OCTAVES: octaves },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform float uTime; uniform float uFade;
      varying vec2 vUv;
      ${NOISE}
      void main(){
        ${PALETTE}
        vec2 p = (vUv - 0.5) * 10.0;     // plane is 10 units wide
        float r = length(p);
        float a = atan(p.y, p.x);
        if (r < 1.08) discard;
        float photon = exp(-pow((r - 1.16) / 0.035, 2.0)) * 1.6;
        float n = fbm(vec2(a * 3.0 + uTime * 0.35, r * 2.0 - uTime * 0.2));
        float lensed = exp(-pow((r - 1.5) / 0.32, 2.0)) * (0.45 + 0.9 * n);
        lensed *= 0.6 + 0.4 * smoothstep(-0.2, 1.0, sin(a)); // brighter over the top
        float halo = exp(-(r - 1.1) * 1.25) * 0.22;
        vec3 col = hot * photon + mix(peach, lav, 0.35 + 0.3 * sin(a + uTime * 0.2)) * lensed + mix(lav, wine, 0.5) * halo;
        float alpha = clamp(photon + lensed + halo, 0.0, 1.0);
        gl_FragColor = vec4(col * uFade, alpha * uFade);
      }`,
  });
}

function BlackHole({ mobile, still }: { mobile: boolean; still: boolean }) {
  const octaves = mobile ? 3 : 5;
  const disk = useMemo(() => diskMaterial(octaves), [octaves]);
  const lens = useMemo(() => lensMaterial(octaves), [octaves]);
  const root = useRef<THREE.Group>(null);
  const diskMesh = useRef<THREE.Mesh>(null);
  const lensMesh = useRef<THREE.Mesh>(null);

  useFrame(({ camera, clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = still ? 6 : clock.elapsedTime;
    const vh = window.innerHeight || 1;
    const s = clamp(window.scrollY / (vh * 1.4), 0, 1); // hero → about
    const deep = clamp(window.scrollY / (vh * 3), 0, 1);

    const dm = diskMesh.current?.material as THREE.ShaderMaterial | undefined;
    const lm = lensMesh.current?.material as THREE.ShaderMaterial | undefined;
    // dim as we leave the hero so text always stays readable
    const fade = (mobile ? 0.7 : 1) * (1 - 0.7 * deep);
    if (dm) {
      dm.uniforms.uTime.value = t;
      dm.uniforms.uFade.value = fade;
    }
    if (lm) {
      lm.uniforms.uTime.value = t;
      lm.uniforms.uFade.value = fade;
    }

    const g = root.current;
    if (g) {
      // scroll: move aside, tilt, come closer
      const baseX = mobile ? 2.1 : 0.7;
      const baseY = mobile ? 4.6 : 1.3;
      g.position.x = damp(g.position.x, baseX + s * (mobile ? 0.8 : 3) + deep * (mobile ? 2 : 6), 3, dt);
      g.position.y = damp(g.position.y, baseY - s * 1.6, 3, dt);
      g.rotation.z = damp(g.rotation.z, 0.14 + s * 0.35, 3, dt);
      if (diskMesh.current && !still) diskMesh.current.rotation.z += dt * 0.05;
    }
    // camera: zoom in with scroll + mouse parallax
    camera.position.z = damp(camera.position.z, (mobile ? 12 : 9.5) - s * 2.2, 3, dt);
    camera.position.x = damp(camera.position.x, input.px * 0.45, 2, dt);
    camera.position.y = damp(camera.position.y, -input.py * 0.3, 2, dt);
    camera.lookAt(camera.position.x * 0.3, camera.position.y * 0.3, -10);
    // lensing layer always faces the camera
    lensMesh.current?.quaternion.copy(camera.quaternion);
  });

  return (
    <group ref={root} scale={mobile ? 0.42 : 0.82}>
      <mesh ref={lensMesh} renderOrder={1}>
        <planeGeometry args={[10, 10]} />
        <primitive object={lens} attach="material" />
      </mesh>
      <mesh renderOrder={2}>
        <sphereGeometry args={[1.12, 48, 48]} />
        <meshBasicMaterial color="#000000" />
      </mesh>
      <mesh ref={diskMesh} rotation={[-1.22, 0, 0]} renderOrder={3}>
        <ringGeometry args={[1.25, 4.3, mobile ? 96 : 192, 1]} />
        <primitive object={disk} attach="material" />
      </mesh>
    </group>
  );
}

function rand(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

/** Soft starfield far behind everything. */
function Stars({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);
  const { pos, col } = useMemo(() => {
    const r = rand(11);
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const tints = ["#efeaf2", "#b9a6ff", "#ffb59e", "#efeaf2"].map((c) => new THREE.Color(c));
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (r() - 0.5) * 80;
      pos[i * 3 + 1] = (r() - 0.5) * 50;
      pos[i * 3 + 2] = -10 - r() * 50;
      tints[Math.floor(r() * tints.length)].toArray(col, i * 3);
    }
    return { pos, col };
  }, [count]);
  useFrame((_, d) => {
    const pts = ref.current;
    if (!pts) return;
    pts.rotation.z += d * 0.003;
    pts.position.y = damp(pts.position.y, window.scrollY * 0.0015, 2, Math.min(d, 0.05));
  });
  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[pos, 3]} />
        <bufferAttribute attach="attributes-color" args={[col, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.09} sizeAttenuation vertexColors transparent opacity={0.55} depthWrite={false} />
    </points>
  );
}

function Input() {
  useEffect(() => {
    const move = (e: PointerEvent) => {
      input.px = (e.clientX / window.innerWidth) * 2 - 1;
      input.py = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return null;
}

export default function Scene() {
  const mobile = useIsMobile();
  const still = useStillMotion();
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 animate-[fade-in_1.4s_ease-out_both]" aria-hidden>
      <Canvas
        frameloop={still ? "demand" : "always"}
        dpr={mobile ? 1 : [1, 1.5]}
        camera={{ position: [0, 0, mobile ? 12 : 9.5], fov: 45, near: 0.1, far: 120 }}
        gl={{ antialias: !mobile, alpha: true, powerPreference: "high-performance" }}
      >
        <Input />
        <Stars count={mobile ? 500 : 1500} />
        <BlackHole mobile={mobile} still={still} />
      </Canvas>
    </div>
  );
}
