import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ParticleField } from './ParticleField';

interface ScrollMorphSceneProps {
  scrollProgress: number; // Value from 0.0 to 1.0
  activeStage: number;    // Stage 0 to 3
  color: string;
}

function ScrollResponsiveArtifact({
  scrollProgress,
  activeStage,
  color,
}: {
  scrollProgress: number;
  activeStage: number;
  color: string;
}) {
  const mainGroupRef = useRef<THREE.Group>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);
  const knotMeshRef = useRef<THREE.Mesh>(null);
  const crystalMeshRef = useRef<THREE.Mesh>(null);
  const ringGroupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (mainGroupRef.current) {
      // 1. Scroll-driven rotation (360+ degrees across scroll progress)
      const targetRotY = scrollProgress * Math.PI * 4;
      const targetRotX = Math.sin(scrollProgress * Math.PI * 2) * 0.8;
      const targetRotZ = (scrollProgress - 0.5) * 1.2;

      mainGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        mainGroupRef.current.rotation.y,
        targetRotY,
        delta * 4
      );
      mainGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        mainGroupRef.current.rotation.x,
        targetRotX,
        delta * 4
      );
      mainGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        mainGroupRef.current.rotation.z,
        targetRotZ,
        delta * 4
      );

      // 2. Scroll-driven position shift (e.g. shifts X and Z)
      const targetPosX = Math.cos(scrollProgress * Math.PI * 2) * 0.4;
      const targetPosY = Math.sin(scrollProgress * Math.PI) * 0.2;
      mainGroupRef.current.position.x = THREE.MathUtils.lerp(
        mainGroupRef.current.position.x,
        targetPosX,
        delta * 3
      );
      mainGroupRef.current.position.y = THREE.MathUtils.lerp(
        mainGroupRef.current.position.y,
        targetPosY,
        delta * 3
      );
    }

    // 3. Camera subtle shift
    const targetCamZ = 5.2 - scrollProgress * 1.2;
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      targetCamZ,
      delta * 3
    );

    // 4. Subtle continuous idle spin
    if (knotMeshRef.current) {
      knotMeshRef.current.rotation.x += delta * 0.3;
      knotMeshRef.current.rotation.y += delta * 0.2;
    }
    if (crystalMeshRef.current) {
      crystalMeshRef.current.rotation.z -= delta * 0.4;
    }
    if (ringGroupRef.current) {
      ringGroupRef.current.rotation.z += delta * 0.5;
    }
  });

  // Calculate morph scaling based on active scroll stage
  const coreScale = Math.max(0.001, 1 - Math.abs(scrollProgress - 0.15) * 3);
  const knotScale = Math.max(0.001, 1 - Math.abs(scrollProgress - 0.48) * 3);
  const crystalScale = Math.max(0.001, 1 - Math.abs(scrollProgress - 0.82) * 3);
  const ringScale = 1 + scrollProgress * 0.6;

  return (
    <group ref={mainGroupRef}>
      {/* Stage 1: Spatial Singularity Core */}
      <mesh ref={coreMeshRef} scale={coreScale * 1.5}>
        <icosahedronGeometry args={[1.2, 2]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.2}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Stage 2: Cybernetic Torus Knot Topology */}
      <mesh ref={knotMeshRef} scale={knotScale * 1.3}>
        <torusKnotGeometry args={[0.9, 0.22, 100, 16]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#7e22ce"
          emissiveIntensity={1.4}
          metalness={0.9}
          roughness={0.15}
          wireframe={scrollProgress > 0.45 && scrollProgress < 0.65}
        />
      </mesh>

      {/* Stage 3: Holographic Polyhedral Crystal */}
      <mesh ref={crystalMeshRef} scale={crystalScale * 1.5}>
        <octahedronGeometry args={[1.3, 0]} />
        <meshStandardMaterial
          color="#06b6d4"
          emissive="#06b6d4"
          emissiveIntensity={1.5}
          wireframe
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Stage 4: Dynamic Orbital Rings that expand as you scroll */}
      <group ref={ringGroupRef} scale={ringScale}>
        <mesh>
          <torusGeometry args={[2.0, 0.02, 16, 64]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0284c7"
            emissiveIntensity={1.5}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.3, 0.015, 16, 64]} />
          <meshStandardMaterial
            color="#c084fc"
            emissive="#a855f7"
            emissiveIntensity={1.2}
          />
        </mesh>
      </group>

      {/* Scroll Milestone Satellite Nodes */}
      {[0, 1, 2, 3].map((idx) => {
        const theta = (idx * Math.PI) / 2 + scrollProgress * Math.PI * 2;
        const radius = 2.0 + Math.sin(scrollProgress * Math.PI * 4 + idx) * 0.3;
        const active = activeStage === idx;
        return (
          <mesh
            key={idx}
            position={[Math.cos(theta) * radius, Math.sin(theta) * radius, 0]}
            scale={active ? 1.6 : 1.0}
          >
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshBasicMaterial
              color={active ? '#ffffff' : color}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export function ScrollMorphScene({
  scrollProgress,
  activeStage,
  color = '#38bdf8',
}: ScrollMorphSceneProps) {
  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[8, 8, 8]} intensity={1.8} color={color} />
        <pointLight position={[-8, -8, -8]} intensity={1.2} color="#a855f7" />

        <ScrollResponsiveArtifact
          scrollProgress={scrollProgress}
          activeStage={activeStage}
          color={color}
        />

        <ParticleField count={180} color={color} size={0.03} speed={0.3} />
      </Canvas>
    </div>
  );
}
