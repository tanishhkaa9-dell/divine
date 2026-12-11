import { ContactShadows } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Suspense, useRef } from 'react';
import * as THREE from 'three';
import { SpinState, StudioLight, TinModel, stepSpin, useLabels } from './Tin';

/** One tin that turns to a new label each time the active range changes. */
function SwapTin({ keys, index, spin, reduced }: { keys: readonly string[]; index: number; spin: SpinState; reduced: boolean }) {
  const maps = useLabels(keys);
  const mat = useRef<THREE.MeshPhysicalMaterial>(null);
  const group = useRef<THREE.Group>(null);
  const anim = useRef({ shown: index, from: index, t: 1 });
  const { viewport } = useThree();
  const scale = Math.min(0.95, viewport.height / 5.3, viewport.width / 3.2);

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.1);
    stepSpin(spin, d, reduced ? 0 : 0.22);
    const a = anim.current;
    if (index !== a.from && a.t >= 1) {
      a.from = index;
      a.t = reduced ? 1 : 0;
      if (reduced && mat.current) { mat.current.map = maps[index]; a.shown = index; }
    }
    let extra = 0;
    if (a.t < 1) {
      a.t = Math.min(1, a.t + d / 0.95);
      const e = a.t < 0.5 ? 4 * a.t ** 3 : 1 - (-2 * a.t + 2) ** 3 / 2;
      extra = e * Math.PI * 2;
      if (a.t >= 0.5 && a.shown !== a.from && mat.current) {
        mat.current.map = maps[a.from];
        mat.current.needsUpdate = true;
        a.shown = a.from;
      }
    }
    const g = group.current;
    if (!g) return;
    g.rotation.y = spin.angle + extra;
    g.rotation.x += ((reduced ? 0 : spin.py * 0.1) - g.rotation.x) * 0.08;
    g.rotation.z += ((reduced ? 0 : -spin.px * 0.08) + 0.06 - g.rotation.z) * 0.08;
    g.position.y = reduced ? 0 : Math.sin(performance.now() / 900) * 0.06;
  });

  return (
    <group scale={scale}>
      <group ref={group}>
        <TinModel map={maps[anim.current.shown]} materialRef={mat} />
      </group>
      <ContactShadows position={[0, -1.7, 0]} opacity={0.35} scale={6} blur={2.4} far={3} frames={reduced ? 1 : Infinity} />
    </group>
  );
}

export default function RangeScene({ keys, index, spin, active, reduced, onReady }: { keys: readonly string[]; index: number; spin: SpinState; active: boolean; reduced: boolean; onReady?: () => void }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.35, 6.4], fov: 36 }}
      frameloop={active ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
      }}
      style={{ touchAction: 'pan-y' }}
    >
      <Suspense fallback={null}>
        <StudioLight />
        <SwapTin keys={keys} index={index} spin={spin} reduced={reduced} />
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
