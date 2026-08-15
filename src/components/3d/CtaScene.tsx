import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { ParticleField } from './ParticleField';

interface CtaSceneProps {
  color?: string;
}

function WarpTunnel({ color = '#38bdf8' }: { color?: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const ring3 = useRef<THREE.Mesh>(null);
  const ring4 = useRef<THREE.Mesh>(null);
  const centralCore = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    // Subtle tilt with mouse
    if (groupRef.current) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        (-state.pointer.y * Math.PI) / 6,
        delta * 2
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        (state.pointer.x * Math.PI) / 6,
        delta * 2
      );
    }

    if (ring1.current) ring1.current.rotation.z += delta * 0.4;
    if (ring2.current) ring2.current.rotation.z -= delta * 0.6;
    if (ring3.current) ring3.current.rotation.z += delta * 0.8;
    if (ring4.current) ring4.current.rotation.z -= delta * 1.0;

    if (centralCore.current) {
      centralCore.current.rotation.y += delta * 0.9;
      centralCore.current.rotation.x += delta * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Quantum Nexus */}
      <mesh ref={centralCore}>
        <dodecahedronGeometry args={[0.9, 1]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={2.0}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Ring 1 - Deep */}
      <mesh ref={ring1} position={[0, 0, -1]}>
        <torusGeometry args={[1.5, 0.04, 16, 64]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={1.2}
          wireframe
        />
      </mesh>

      {/* Ring 2 - Mid */}
      <mesh ref={ring2} position={[0, 0, 0]}>
        <torusGeometry args={[2.2, 0.03, 16, 64]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={1.5}
        />
      </mesh>

      {/* Ring 3 - Outer */}
      <mesh ref={ring3} position={[0, 0, 1]}>
        <torusGeometry args={[2.9, 0.025, 16, 64]} />
        <meshStandardMaterial
          color="#06b6d4"
          emissive="#06b6d4"
          emissiveIntensity={1.0}
          wireframe
        />
      </mesh>

      {/* Ring 4 - Perimeter */}
      <mesh ref={ring4} position={[0, 0, 1.8]}>
        <torusGeometry args={[3.6, 0.02, 16, 64]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  );
}

export function CtaScene({ color = '#38bdf8' }: CtaSceneProps) {
  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[0, 0, 4]} intensity={2.5} color={color} />
        <pointLight position={[5, 5, 0]} intensity={1.5} color="#a855f7" />

        <Float speed={2} rotationIntensity={0.3} floatIntensity={0.6}>
          <WarpTunnel color={color} />
        </Float>

        <ParticleField count={250} color={color} size={0.035} speed={0.6} />
      </Canvas>
    </div>
  );
}
