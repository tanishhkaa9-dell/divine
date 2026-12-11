import { Environment, Lightformer, useTexture } from '@react-three/drei';
import { useMemo } from 'react';
import * as THREE from 'three';

export const TIN_KEYS = [
  'tomato-puree',
  'mango-pulp',
  'black-olives',
  'button-mushroom',
  'soya-tikka-achari',
  'dahi-bhalla',
  'red-cherry',
  'tandoor-mushroom',
  'red-paprika',
] as const;
export type TinKey = (typeof TIN_KEYS)[number];

export const labelUrl = (k: string) => `/tins/label/${k}.webp`;

export function useLabels(keys: readonly string[]) {
  const maps = useTexture(keys.map(labelUrl)) as THREE.Texture[];
  useMemo(() => {
    for (const t of maps) {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      t.wrapS = THREE.RepeatWrapping;
      t.needsUpdate = true;
    }
  }, [maps]);
  return maps;
}

const H = 2.95; // tin height for radius 1 (an A2.5-style 800 g can)
const HL = H * 0.86; // label height between the rims

const gold = new THREE.MeshStandardMaterial({ color: '#d6ad57', metalness: 1, roughness: 0.28 });
const goldDark = new THREE.MeshStandardMaterial({ color: '#b88a35', metalness: 1, roughness: 0.34 });

/** A lacquered food tin: printed label wrapped round, gold rims and seamed lids. */
export function TinModel({ map, materialRef }: { map: THREE.Texture; materialRef?: React.Ref<THREE.MeshPhysicalMaterial> }) {
  const geo = useMemo(() => {
    const label = new THREE.CylinderGeometry(1, 1, HL, 160, 1, true, Math.PI);
    const band = new THREE.CylinderGeometry(1.006, 1.006, (H - HL) / 2, 160, 1, true);
    const bead = new THREE.TorusGeometry(1.01, 0.028, 18, 160);
    const seam = new THREE.TorusGeometry(0.985, 0.05, 20, 160);
    const lid = new THREE.CircleGeometry(0.965, 96);
    const ridge = new THREE.TorusGeometry(1, 0.012, 10, 120);
    return { label, band, bead, seam, lid, ridge };
  }, []);
  const yBand = HL / 2 + (H - HL) / 4;
  return (
    <group>
      <mesh geometry={geo.label}>
        <meshPhysicalMaterial ref={materialRef} map={map} roughness={0.36} metalness={0.05} clearcoat={0.7} clearcoatRoughness={0.25} />
      </mesh>
      {[1, -1].map((s) => (
        <group key={s}>
          <mesh geometry={geo.band} material={gold} position={[0, s * yBand, 0]} />
          <mesh geometry={geo.bead} material={gold} position={[0, s * (HL / 2 + 0.01), 0]} rotation={[Math.PI / 2, 0, 0]} />
          <mesh geometry={geo.bead} material={gold} position={[0, s * (HL / 2 + (H - HL) / 4), 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.002, 1.002, 0.8]} />
          <mesh geometry={geo.seam} material={gold} position={[0, s * (H / 2 - 0.02), 0]} rotation={[Math.PI / 2, 0, 0]} />
          <mesh geometry={geo.lid} material={goldDark} position={[0, s * (H / 2 - 0.045), 0]} rotation={[s * -Math.PI / 2, 0, 0]} />
          {[0.78, 0.58, 0.38].map((r) => (
            <mesh key={r} geometry={geo.ridge} material={gold} position={[0, s * (H / 2 - 0.04), 0]} rotation={[Math.PI / 2, 0, 0]} scale={[r, r, 1]} />
          ))}
        </group>
      ))}
    </group>
  );
}

/** Studio light made from light panels, so no HDR file has to be downloaded. */
export function StudioLight({ warm = false }: { warm?: boolean }) {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} color={warm ? '#fff1d6' : '#ffffff'} />
      <directionalLight position={[-4, 2, -2]} intensity={0.6} color="#d7f0a6" />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 3]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={2} position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[6, 4, 1]} color="#fff3dc" />
        <Lightformer form="rect" intensity={1.4} position={[5, 0, 1]} rotation-y={-Math.PI / 2} scale={[6, 4, 1]} color="#e9f7cf" />
        <Lightformer form="ring" intensity={1.2} position={[0, -3, 4]} scale={3} color="#f5a11c" />
      </Environment>
    </>
  );
}

export type { SpinState } from './spin';
export { newSpin, stepSpin } from './spin';
