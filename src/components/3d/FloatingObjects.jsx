import React, { useMemo } from 'react';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

export function FloatingObjects() {
  // Memoized materials for glowing floating primitives
  const materials = useMemo(() => {
    return {
      purpleWire: new THREE.MeshStandardMaterial({
        color: '#7C5CFC',
        wireframe: true,
        emissive: '#522be3',
        emissiveIntensity: 0.6,
      }),
      cyanGlass: new THREE.MeshPhysicalMaterial({
        color: '#00F0FF',
        transmission: 0.8,
        opacity: 1,
        transparent: true,
        roughness: 0.1,
        ior: 1.5,
        thickness: 0.5,
      }),
      pinkNeon: new THREE.MeshStandardMaterial({
        color: '#FF2A85',
        emissive: '#d6005c',
        emissiveIntensity: 0.8,
        roughness: 0.2,
      }),
      goldMetallic: new THREE.MeshStandardMaterial({
        color: '#FFB800',
        metalness: 0.9,
        roughness: 0.2,
      }),
    };
  }, []);

  return (
    <group>
      {/* Floating Diamond / Icosahedron (Top Right) */}
      <Float speed={2.5} rotationIntensity={1.5} floatIntensity={1.8} position={[2.8, 1.8, 0.8]}>
        <mesh material={materials.purpleWire} scale={0.55}>
          <icosahedronGeometry args={[1, 0]} />
        </mesh>
      </Float>

      {/* Floating TorusKnot / Code Loop (Top Left) */}
      <Float speed={2.0} rotationIntensity={2.0} floatIntensity={1.2} position={[-2.8, 1.6, -0.5]}>
        <mesh material={materials.cyanGlass} scale={0.4}>
          <torusKnotGeometry args={[0.8, 0.25, 64, 16]} />
        </mesh>
      </Float>

      {/* Floating Cube (Bottom Left) */}
      <Float speed={3.0} rotationIntensity={1.8} floatIntensity={2.0} position={[-2.7, -1.2, 1.0]}>
        <mesh material={materials.pinkNeon} scale={0.35} rotation={[0.4, 0.8, 0]}>
          <boxGeometry args={[1, 1, 1]} />
        </mesh>
      </Float>

      {/* Floating Ring / Donut (Bottom Right) */}
      <Float speed={2.2} rotationIntensity={1.2} floatIntensity={1.5} position={[2.7, -1.0, 0.5]}>
        <mesh material={materials.goldMetallic} scale={0.4} rotation={[1.2, 0.5, 0]}>
          <torusGeometry args={[0.9, 0.25, 16, 32]} />
        </mesh>
      </Float>

      {/* Floating Octahedron (Far Back Left) */}
      <Float speed={1.8} rotationIntensity={1.0} floatIntensity={1.0} position={[-1.8, 2.4, -2.0]}>
        <mesh material={materials.cyanGlass} scale={0.4}>
          <octahedronGeometry args={[1, 0]} />
        </mesh>
      </Float>
    </group>
  );
}
