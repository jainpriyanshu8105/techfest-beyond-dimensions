import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { soundEngine } from '../../utils/audio';

interface TechModelProps {
  type: 'ai' | 'robotics' | 'quantum';
  isHovered: boolean;
  color: string;
}

// 1. Artificial Intelligence 3D Model: Neural Core & Synaptic Rings
function AIModel({ isHovered, color }: { isHovered: boolean; color: string }) {
  const meshRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const speed = isHovered ? 2.5 : 0.8;
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * speed;
      coreRef.current.rotation.x += delta * (speed * 0.5);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * (speed * 0.7);
      ringRef.current.rotation.x += delta * (speed * 0.4);
    }
    if (meshRef.current) {
      // Move slightly forward when hovered
      const targetZ = isHovered ? 0.35 : 0;
      meshRef.current.position.z = THREE.MathUtils.lerp(
        meshRef.current.position.z,
        targetZ,
        delta * 6
      );
    }
  });

  return (
    <group ref={meshRef} scale={1.2}>
      {/* Central Neural Icosahedron */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.9, 1]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isHovered ? 1.6 : 0.7}
          wireframe={!isHovered}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Inner Glowing Core */}
      <mesh>
        <sphereGeometry args={[0.45, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      {/* Outer Synaptic Ring */}
      <mesh ref={ringRef}>
        <torusGeometry args={[1.35, 0.03, 16, 48]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={isHovered ? 2 : 1}
        />
      </mesh>

      {/* Synapse Nodes */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i * Math.PI) / 3;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 1.35, Math.sin(angle) * 1.35, 0]}
          >
            <sphereGeometry args={[0.06, 12, 12]} />
            <meshBasicMaterial color="#ffffff" />
          </mesh>
        );
      })}
    </group>
  );
}

// 2. Robotics 3D Model: Cyber Gyroscope / Multi-Axis Gimbal
function RoboticsModel({ isHovered, color }: { isHovered: boolean; color: string }) {
  const meshRef = useRef<THREE.Group>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const ring3 = useRef<THREE.Mesh>(null);
  const centerHub = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const speed = isHovered ? 3.0 : 1.0;
    if (ring1.current) ring1.current.rotation.x += delta * speed * 0.8;
    if (ring2.current) ring2.current.rotation.y += delta * speed * 0.6;
    if (ring3.current) ring3.current.rotation.z += delta * speed * 0.9;
    if (centerHub.current) {
      centerHub.current.rotation.x += delta * speed;
      centerHub.current.rotation.y += delta * speed;
    }
    if (meshRef.current) {
      const targetZ = isHovered ? 0.35 : 0;
      meshRef.current.position.z = THREE.MathUtils.lerp(
        meshRef.current.position.z,
        targetZ,
        delta * 6
      );
    }
  });

  return (
    <group ref={meshRef} scale={1.2}>
      {/* Gimbal Ring 1 */}
      <mesh ref={ring1}>
        <torusGeometry args={[1.3, 0.04, 16, 48]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isHovered ? 1.8 : 0.8}
          metalness={0.9}
        />
      </mesh>

      {/* Gimbal Ring 2 */}
      <mesh ref={ring2} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.05, 0.035, 16, 48]} />
        <meshStandardMaterial
          color="#06b6d4"
          emissive="#06b6d4"
          emissiveIntensity={isHovered ? 1.6 : 0.7}
          metalness={0.9}
        />
      </mesh>

      {/* Gimbal Ring 3 */}
      <mesh ref={ring3} rotation={[0, Math.PI / 4, 0]}>
        <torusGeometry args={[0.8, 0.03, 16, 48]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={isHovered ? 1.6 : 0.7}
          metalness={0.9}
        />
      </mesh>

      {/* Central Robotic Actuator Core */}
      <mesh ref={centerHub}>
        <octahedronGeometry args={[0.4, 0]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive={color}
          emissiveIntensity={isHovered ? 2.2 : 1.0}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
    </group>
  );
}

// 3. Future Computing 3D Model: Quantum Hypercube / Lattice Core
function QuantumModel({ isHovered, color }: { isHovered: boolean; color: string }) {
  const meshRef = useRef<THREE.Group>(null);
  const outerBox = useRef<THREE.Mesh>(null);
  const innerBox = useRef<THREE.Mesh>(null);
  const quantumCore = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const speed = isHovered ? 2.5 : 0.9;
    if (outerBox.current) {
      outerBox.current.rotation.x += delta * speed * 0.5;
      outerBox.current.rotation.y += delta * speed * 0.7;
    }
    if (innerBox.current) {
      innerBox.current.rotation.x -= delta * speed * 0.7;
      innerBox.current.rotation.z += delta * speed * 0.6;
    }
    if (quantumCore.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * (isHovered ? 6 : 3)) * 0.15;
      quantumCore.current.scale.set(pulse, pulse, pulse);
    }
    if (meshRef.current) {
      const targetZ = isHovered ? 0.35 : 0;
      meshRef.current.position.z = THREE.MathUtils.lerp(
        meshRef.current.position.z,
        targetZ,
        delta * 6
      );
    }
  });

  return (
    <group ref={meshRef} scale={1.15}>
      {/* Outer Hypercube Wireframe */}
      <mesh ref={outerBox}>
        <boxGeometry args={[1.5, 1.5, 1.5]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isHovered ? 1.8 : 0.8}
          wireframe
        />
      </mesh>

      {/* Inner Nested Cube */}
      <mesh ref={innerBox}>
        <boxGeometry args={[0.9, 0.9, 0.9]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={isHovered ? 1.4 : 0.6}
          wireframe
        />
      </mesh>

      {/* Central Quantum Qubit Core */}
      <mesh ref={quantumCore}>
        <dodecahedronGeometry args={[0.4, 0]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive={color}
          emissiveIntensity={isHovered ? 2.5 : 1.2}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>
    </group>
  );
}

export function TechCardScene({
  type,
  isHovered,
  color,
}: TechModelProps) {
  return (
    <div className="w-full h-48 relative">
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color={color} />
        <pointLight position={[-5, -5, -5]} intensity={1.0} color="#38bdf8" />

        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
          {type === 'ai' && <AIModel isHovered={isHovered} color={color} />}
          {type === 'robotics' && <RoboticsModel isHovered={isHovered} color={color} />}
          {type === 'quantum' && <QuantumModel isHovered={isHovered} color={color} />}
        </Float>
      </Canvas>
    </div>
  );
}
