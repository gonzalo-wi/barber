import { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Environment, MeshDistortMaterial, MeshWobbleMaterial, Icosahedron, Sphere, TorusKnot, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Tipos de escena 3D disponibles. Cambiá DEFAULT_VARIANT para fijar uno,
 * o usá el selector en vivo del hero (ver Hero.tsx → SHOW_3D_PICKER).
 */
export type SceneVariant = 'blob' | 'knot' | 'crystal' | 'wobble' | 'particles';

export const SCENE_VARIANTS: { value: SceneVariant; label: string }[] = [
  { value: 'blob', label: 'Blob líquido' },
  { value: 'knot', label: 'Nudo dorado' },
  { value: 'crystal', label: 'Cristal' },
  { value: 'wobble', label: 'Esfera ondulada' },
  { value: 'particles', label: 'Partículas' },
];

export const DEFAULT_VARIANT: SceneVariant = 'blob';

/** Sigue suavemente el puntero para dar parallax/tilt. */
function usePointerTilt(ref: React.RefObject<THREE.Object3D | null>, spin = 0.05) {
  const { pointer } = useThree();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, pointer.x * 0.6 + t * spin, 0.05);
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, -pointer.y * 0.4, 0.05);
  });
}

function Blob() {
  const mesh = useRef<THREE.Mesh>(null);
  usePointerTilt(mesh);
  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.8}>
      <Icosahedron ref={mesh} args={[1.6, 12]}>
        <MeshDistortMaterial color="#C9A84C" roughness={0.05} metalness={1} distort={0.42} speed={1.6} envMapIntensity={1.4} />
      </Icosahedron>
    </Float>
  );
}

function Knot() {
  const mesh = useRef<THREE.Mesh>(null);
  usePointerTilt(mesh, 0.12);
  return (
    <Float speed={1.2} rotationIntensity={0.5} floatIntensity={0.6}>
      <TorusKnot ref={mesh} args={[1, 0.32, 240, 36]}>
        <meshStandardMaterial color="#C9A84C" roughness={0.08} metalness={1} envMapIntensity={1.5} />
      </TorusKnot>
    </Float>
  );
}

function Crystal() {
  const mesh = useRef<THREE.Mesh>(null);
  usePointerTilt(mesh, 0.1);
  return (
    <Float speed={1.5} rotationIntensity={0.6} floatIntensity={0.9}>
      <Icosahedron ref={mesh} args={[1.7, 0]}>
        <meshStandardMaterial color="#E2C06E" roughness={0.15} metalness={0.9} flatShading wireframe={false} envMapIntensity={1.3} />
      </Icosahedron>
      <Icosahedron args={[1.72, 0]}>
        <meshBasicMaterial color="#C9A84C" wireframe transparent opacity={0.25} />
      </Icosahedron>
    </Float>
  );
}

function Wobble() {
  const mesh = useRef<THREE.Mesh>(null);
  usePointerTilt(mesh);
  return (
    <Float speed={1.3} rotationIntensity={0.4} floatIntensity={0.8}>
      <Sphere ref={mesh} args={[1.5, 64, 64]}>
        <MeshWobbleMaterial color="#C9A84C" roughness={0.1} metalness={0.95} factor={0.6} speed={1.4} envMapIntensity={1.4} />
      </Sphere>
    </Float>
  );
}

function ParticleField() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 1400;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.6 + Math.random() * 1.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  const { pointer } = useThree();
  useFrame((_state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.06;
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, -pointer.y * 0.3, 0.04);
  });

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial transparent color="#C9A84C" size={0.035} sizeAttenuation depthWrite={false} />
    </Points>
  );
}

function Shards() {
  const shards = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => ({
        position: [(Math.random() - 0.5) * 8, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 4 - 2] as [number, number, number],
        scale: 0.12 + Math.random() * 0.22,
        speed: 0.5 + Math.random() * 1.5,
        rot: Math.random() * Math.PI,
        key: i,
      })),
    []
  );
  return (
    <>
      {shards.map((s) => (
        <Float key={s.key} speed={s.speed} rotationIntensity={2} floatIntensity={2}>
          <mesh position={s.position} rotation={[s.rot, s.rot, 0]} scale={s.scale}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color="#E2C06E" roughness={0.1} metalness={0.9} envMapIntensity={1.2} />
          </mesh>
        </Float>
      ))}
    </>
  );
}

function SceneContent({ variant }: { variant: SceneVariant }) {
  return (
    <>
      {variant === 'blob' && <Blob />}
      {variant === 'knot' && <Knot />}
      {variant === 'crystal' && <Crystal />}
      {variant === 'wobble' && <Wobble />}
      {variant === 'particles' && <ParticleField />}
      {variant !== 'particles' && <Shards />}
    </>
  );
}

export function Scene3D({ variant = DEFAULT_VARIANT }: { variant?: SceneVariant }) {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }} style={{ pointerEvents: 'none' }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={2} color="#FFF5D6" />
        <directionalLight position={[-5, -3, 2]} intensity={1} color="#8B5CF6" />
        <pointLight position={[0, 0, 3]} intensity={3} color="#C9A84C" />
        <SceneContent variant={variant} />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
}
