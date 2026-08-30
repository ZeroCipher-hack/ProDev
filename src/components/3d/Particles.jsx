import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function Particles({ count = 80 }) {
  const pointsRef = useRef();

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const color1 = new THREE.Color('#7C5CFC');
    const color2 = new THREE.Color('#00F0FF');
    const color3 = new THREE.Color('#FF2A85');

    const tempColor = new THREE.Color();

    for (let i = 0; i < count; i++) {
      // Spread in 3D box space (pushed back away from camera)
      pos[i * 3] = (Math.random() - 0.5) * 10;        // x: -5..+5
      pos[i * 3 + 1] = (Math.random() - 0.5) * 7;     // y: -3.5..+3.5
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2; // z: -5..+1

      // Random gradient color assignment
      const r = Math.random();
      if (r < 0.5) tempColor.copy(color1);
      else if (r < 0.8) tempColor.copy(color2);
      else tempColor.copy(color3);

      col[i * 3] = tempColor.r;
      col[i * 3 + 1] = tempColor.g;
      col[i * 3 + 2] = tempColor.b;
    }

    return [pos, col];
  }, [count]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.05;
      pointsRef.current.rotation.x += delta * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.5}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
