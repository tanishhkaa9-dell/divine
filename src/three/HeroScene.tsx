import { ContactShadows } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Suspense, useRef } from 'react';
import * as THREE from 'three';
import { SpinState, StudioLight, TinModel, stepSpin, useLabels } from './Tin';

const KEYS = ['tomato-puree', 'mango-pulp', 'black-olives'] as const;

function Tins({ spin, reduced }: { spin: SpinState; reduced: boolean }) {
  const maps = useLabels(KEYS);
  const root = useRef<THREE.Group>(null);
  const tins = useRef<(THREE.Group | null)[]>([]);
  const { viewport } = useThree();
  const narrow = viewport.width < 6.2;
  const base = narrow ? 0.62 : 0.86;
  const spread = narrow ? 1.9 : 2.75;
  const t0 = useRef(0);

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.1);
    t0.current += d;
    stepSpin(spin, d, reduced ? 0 : 0.28);
    const t = t0.current;
    const p = spin.scroll;
    const g = root.current;
    if (!g) return;
    // pointer tilt (eased) + scroll: tins turn and part as the hero scrolls away
    g.rotation.x += ((reduced ? 0 : spin.py * 0.12) + p * 0.35 - g.rotation.x) * 0.06;
    g.rotation.z += ((reduced ? 0 : -spin.px * 0.06) - g.rotation.z) * 0.06;
    g.position.y = -p * 1.6;
    tins.current.forEach((tin, i) => {
      if (!tin) return;
      const side = i === 0 ? 0 : i === 1 ? -1 : 1;
      const bob = reduced ? 0 : Math.sin(t * 0.9 + i * 1.7) * 0.08;
      tin.position.set(side * spread * (1 + p * 0.6), (i === 0 ? 0 : -0.15) + bob, i === 0 ? 0.4 : -1.4 - p);
      tin.rotation.y = spin.angle * (i === 0 ? 1 : 0.6) + (i === 1 ? 0.8 : i === 2 ? -0.7 : 0) + p * (i === 0 ? 1.8 : 0);
      tin.rotation.z = side * 0.09 + (reduced ? 0 : Math.sin(t * 0.6 + i) * 0.025);
    });
    state.camera.position.x += ((reduced ? 0 : spin.px * 0.35) - state.camera.position.x) * 0.05;
    state.camera.lookAt(0, -0.1, 0);
  });

  return (
    <group ref={root} scale={base}>
      {KEYS.map((k, i) => (
        <group key={k} ref={(el) => { tins.current[i] = el; }} scale={i === 0 ? 1.12 : 0.92}>
          <TinModel map={maps[i]} />
        </group>
      ))}
      <ContactShadows position={[0, -1.85, 0]} opacity={0.45} scale={12} blur={2.6} far={4} color="#000000" frames={reduced ? 1 : Infinity} />
    </group>
  );
}

export default function HeroScene({ spin, active, reduced, onReady }: { spin: SpinState; active: boolean; reduced: boolean; onReady?: () => void }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.3, 8.2], fov: 34 }}
      frameloop={active ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
      style={{ touchAction: 'pan-y' }}
    >
      <Suspense fallback={null}>
        <StudioLight warm />
        <Tins spin={spin} reduced={reduced} />
        <Ready onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}

function Ready({ onReady }: { onReady?: () => void }) {
  const done = useRef(false);
  useFrame(() => {
    if (!done.current) {
      done.current = true;
      requestAnimationFrame(() => onReady?.());
    }
  });
  return null;
}
