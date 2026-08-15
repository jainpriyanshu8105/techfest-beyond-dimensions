import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import * as THREE from 'three';
import { GeometryType } from '../../types';
import { ParticleField } from './ParticleField';
import { soundEngine } from '../../utils/audio';

interface TouchFutureSceneProps {
  geometry: GeometryType;
  wireframe: boolean;
  color: string;
  glowIntensity: number;
  rotationSpeed: number;
  onMeshStats?: (stats: { vertices: number; faces: number; rotationX: number; rotationY: number }) => void;
}

function InteractiveArtifact({
  geometry,
  wireframe,
  color,
  glowIntensity,
  rotationSpeed,
  onMeshStats,
}: TouchFutureSceneProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const [hovered, setHovered] = useState(false);
  const [pulse, setPulse] = useState(0);

  useFrame((state, delta) => {
    // 1. Interactive cursor tilt
    const targetRotX = (-state.pointer.y * Math.PI) / 3;
    const targetRotY = (state.pointer.x * Math.PI) / 3;

    if (groupRef.current) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        delta * 3
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        delta * 3
      );
    }

    // 2. Continuous rotation driven by rotationSpeed control
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.6 * rotationSpeed;
      meshRef.current.rotation.z += delta * 0.3 * rotationSpeed;

      // Report telemetry
      if (onMeshStats) {
        onMeshStats({
          vertices: geometry === 'torus' ? 1600 : geometry === 'icosahedron' ? 42 : geometry === 'hypercube' ? 24 : 642,
          faces: geometry === 'torus' ? 3200 : geometry === 'icosahedron' ? 80 : geometry === 'hypercube' ? 12 : 1280,
          rotationX: Math.round(meshRef.current.rotation.x * 57.3) % 360,
          rotationY: Math.round(meshRef.current.rotation.y * 57.3) % 360,
        });
      }
    }

    if (ringRef.current) {
      ringRef.current.rotation.x += delta * 0.8 * rotationSpeed;
      ringRef.current.rotation.y -= delta * 0.5 * rotationSpeed;
    }

    // 3. Pulse decay
    if (pulse > 0) {
      setPulse((prev) => Math.max(0, prev - delta * 2.5));
    }
  });

  const handleClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    setPulse(1.5);
    soundEngine.playPulse();
  };

  const currentScale = 1.35 + (hovered ? 0.12 : 0) + pulse * 0.2;
  const currentGlow = glowIntensity * (hovered ? 1.8 : 1.0) + pulse * 1.5;

  return (
    <group
      ref={groupRef}
      onPointerOver={() => {
        setHovered(true);
        soundEngine.playHover();
      }}
      onPointerOut={() => setHovered(false)}
      onClick={handleClick}
    >
      <mesh ref={meshRef} scale={currentScale}>
        {geometry === 'core' && <icosahedronGeometry args={[1.2, 2]} />}
        {geometry === 'torus' && <torusKnotGeometry args={[0.9, 0.28, 128, 24]} />}
        {geometry === 'icosahedron' && <icosahedronGeometry args={[1.3, 0]} />}
        {geometry === 'hypercube' && <boxGeometry args={[1.5, 1.5, 1.5]} />}

        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={currentGlow}
          wireframe={wireframe}
          roughness={wireframe ? 0.5 : 0.15}
          metalness={0.9}
        />
      </mesh>

      {/* Orbiting Quantum Halo Ring */}
      <mesh ref={ringRef} scale={1.8}>
        <torusGeometry args={[1.4, 0.025, 16, 64]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0284c7"
          emissiveIntensity={hovered ? 2.5 : 1.2}
          transparent
          opacity={0.8}
        />
      </mesh>
    </group>
  );
}

export function TouchFutureScene({
  geometry,
  wireframe,
  color,
  glowIntensity,
  rotationSpeed,
  onMeshStats,
}: TouchFutureSceneProps) {
  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={2.0} color={color} />
        <pointLight position={[-10, -10, -10]} intensity={1.5} color="#38bdf8" />
        <pointLight position={[0, 0, 6]} intensity={1.0} color="#ffffff" />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.8}
          dampingFactor={0.05}
        />

        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
          <InteractiveArtifact
            geometry={geometry}
            wireframe={wireframe}
            color={color}
            glowIntensity={glowIntensity}
            rotationSpeed={rotationSpeed}
            onMeshStats={onMeshStats}
          />
        </Float>

        <ParticleField count={220} color={color} size={0.035} speed={0.4} />
      </Canvas>
    </div>
  );
}
