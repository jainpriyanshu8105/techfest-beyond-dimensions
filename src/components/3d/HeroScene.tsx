import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { ParticleField } from './ParticleField';
import { soundEngine } from '../../utils/audio';

interface HeroSceneProps {
  themeColor?: string;
  themeEmissive?: string;
}

function FuturisticCore({
  themeColor = '#38bdf8',
  themeEmissive = '#0284c7',
}: {
  themeColor?: string;
  themeEmissive?: string;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const outerCageRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  const [hovered, setHovered] = useState(false);
  const [pulse, setPulse] = useState(0);

  // Mouse reaction and smooth frame animation loop
  useFrame((state, delta) => {
    // 1. Mouse coordinates mapped to smooth rotation targets
    const targetX = (state.pointer.x * Math.PI) / 4;
    const targetY = (-state.pointer.y * Math.PI) / 4;

    if (groupRef.current) {
      // Smooth interpolation (lerp) for fluid cursor reaction
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetX,
        delta * 3
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetY,
        delta * 3
      );
    }

    // 2. Slow base rotation for 3D components
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.4;
      coreRef.current.rotation.x += delta * 0.2;
    }

    if (outerCageRef.current) {
      outerCageRef.current.rotation.y -= delta * 0.3;
      outerCageRef.current.rotation.z += delta * 0.2;
    }

    // 3. Orbiting Gyroscope Rings rotating on different axes
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x += delta * 0.8;
      ring1Ref.current.rotation.y += delta * 0.4;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.6;
      ring2Ref.current.rotation.z += delta * 0.5;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z += delta * 0.5;
      ring3Ref.current.rotation.x -= delta * 0.4;
    }

    // 4. Energy pulse decay after click
    if (pulse > 0) {
      setPulse((prev) => Math.max(0, prev - delta * 2));
    }
  });

  const handleClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    setPulse(1);
    soundEngine.playPulse();
  };

  const scale = (hovered ? 1.08 : 1.0) + pulse * 0.2;

  return (
    <group
      ref={groupRef}
      scale={scale}
      onPointerOver={() => {
        setHovered(true);
        soundEngine.playHover();
      }}
      onPointerOut={() => setHovered(false)}
      onClick={handleClick}
    >
      {/* Central Glowing Core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.2, 2]} />
        <meshStandardMaterial
          color={themeColor}
          emissive={themeEmissive}
          emissiveIntensity={hovered ? 1.8 + pulse : 0.9 + pulse}
          roughness={0.2}
          metalness={0.8}
          wireframe={false}
        />
      </mesh>

      {/* Outer Geometric Energy Cage */}
      <mesh ref={outerCageRef}>
        <dodecahedronGeometry args={[1.6, 0]} />
        <meshStandardMaterial
          color={themeColor}
          emissive={themeColor}
          emissiveIntensity={0.6 + pulse}
          wireframe
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Gyroscope Ring 1 - Equatorial */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.1, 0.035, 16, 64]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0284c7"
          emissiveIntensity={1.2}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Gyroscope Ring 2 - Polar */}
      <mesh ref={ring2Ref} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.3, 0.025, 16, 64]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#7e22ce"
          emissiveIntensity={1.2}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Gyroscope Ring 3 - Tilted */}
      <mesh ref={ring3Ref} rotation={[0, Math.PI / 4, Math.PI / 4]}>
        <torusGeometry args={[2.5, 0.02, 16, 64]} />
        <meshStandardMaterial
          color="#06b6d4"
          emissive="#0891b2"
          emissiveIntensity={1.0}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Orbiting Satellite Data Nodes */}
      {[0, 1, 2, 3].map((i) => {
        const angle = (i * Math.PI) / 2;
        const radius = 2.1;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}
          >
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive={themeColor}
              emissiveIntensity={2}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export function HeroScene({
  themeColor = '#38bdf8',
  themeEmissive = '#0284c7',
}: HeroSceneProps) {
  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#38bdf8" />
        <pointLight position={[-10, -10, -10]} intensity={1.2} color="#a855f7" />
        <pointLight position={[0, 0, 5]} intensity={0.8} color="#ffffff" />

        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.8}>
          <FuturisticCore
            themeColor={themeColor}
            themeEmissive={themeEmissive}
          />
        </Float>

        <ParticleField count={200} color={themeColor} size={0.035} speed={0.4} />
      </Canvas>
    </div>
  );
}
