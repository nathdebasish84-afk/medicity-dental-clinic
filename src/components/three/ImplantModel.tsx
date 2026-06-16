'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

export default function ImplantModel() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <Float
      speed={3}
      rotationIntensity={2}
      floatIntensity={2}
    >
      <group scale={0.8}>
        {/* Stylized Dental Implant (Screw and Abutment) */}
        {/* Abutment (Top part) */}
        <mesh position={[0, 1.5, 0]}>
          <cylinderGeometry args={[0.4, 0.4, 1, 32]} />
          <meshStandardMaterial 
            color="#FFFFFF" 
            roughness={0.1} 
            metalness={0.9} 
            emissive="#7DD3FC" 
            emissiveIntensity={0.2} 
          />
        </mesh>
        
        {/* Screw (Bottom part) */}
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[0.35, 0.2, 3, 32]} />
          <meshStandardMaterial color="#3B82F6" roughness={0.2} metalness={1} />
        </mesh>
        
        {/* Threading rings */}
        {[...Array(8)].map((_, i) => (
          <mesh key={i} position={[0, -1.8 + i * 0.4, 0]}>
            <torusGeometry args={[0.35, 0.05, 16, 32]} />
            <meshStandardMaterial color="#1D4ED8" />
          </mesh>
        ))}
      </group>
    </Float>
  );
}
