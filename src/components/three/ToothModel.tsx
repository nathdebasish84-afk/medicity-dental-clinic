'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, useCursor } from '@react-three/drei';
import * as THREE from 'three';

export default function ToothModel() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <Float
      speed={2}
      rotationIntensity={1.5}
      floatIntensity={2}
    >
      <group scale={1.2}>
        {/* Simplified stylized tooth shape using spheres and cylinders */}
        {/* Crown */}
        <mesh ref={meshRef}>
          <boxGeometry args={[1, 1, 1]} />
          <MeshDistortMaterial
            color="#FFFFFF"
            speed={2}
            distort={0.2}
            radius={1}
            emissive="#7DD3FC"
            emissiveIntensity={0.2}
            roughness={0.1}
            metalness={0.8}
          />
        </mesh>
        
        {/* Roots (Stylized) */}
        <mesh position={[-0.3, -1, 0]} rotation={[0, 0, 0.2]}>
          <cylinderGeometry args={[0.2, 0.1, 1]} />
          <meshStandardMaterial color="#F8FAFC" roughness={0.3} />
        </mesh>
        <mesh position={[0.3, -1, 0]} rotation={[0, 0, -0.2]}>
          <cylinderGeometry args={[0.2, 0.1, 1]} />
          <meshStandardMaterial color="#F8FAFC" roughness={0.3} />
        </mesh>
      </group>
    </Float>
  );
}
