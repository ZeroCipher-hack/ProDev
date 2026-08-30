import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import { LaptopModel } from './LaptopModel';
import { FloatingObjects } from './FloatingObjects';
import { Particles } from './Particles';

// Interactive Mouse Parallax Container
function InteractiveGroup({ children }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;
    // Smooth lerp camera/group rotation towards mouse pointer
    const targetY = state.pointer.x * 0.35;
    const targetX = -state.pointer.y * 0.25;

    groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.05;
    groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.05;
  });

  return <group ref={groupRef}>{children}</group>;
}

export function HeroScene() {
  return (
    <div className="w-full h-[450px] sm:h-[550px] lg:h-[650px] relative">
      <Canvas
        camera={{ position: [0, 0.5, 5.2], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          {/* Ambient Light */}
          <ambientLight intensity={0.6} />

          {/* Directional Lights with Purple & Cyan accent tones */}
          <directionalLight position={[5, 8, 5]} intensity={1.8} color="#ffffff" />
          <directionalLight position={[-5, 3, -2]} intensity={1.5} color="#7C5CFC" />
          <directionalLight position={[0, -4, 3]} intensity={0.8} color="#00F0FF" />

          {/* Point lights for local glow */}
          <pointLight position={[2, 2, 2]} color="#00F0FF" intensity={2} distance={6} />
          <pointLight position={[-2, -1, 1]} color="#7C5CFC" intensity={2.5} distance={6} />

          {/* Interactive Mouse Parallax Content */}
          <InteractiveGroup>
            <LaptopModel />
            <FloatingObjects />
            <Particles count={90} />
          </InteractiveGroup>

          {/* Soft Ground Shadow beneath laptop */}
          <ContactShadows
            position={[0, -1.25, 0]}
            opacity={0.65}
            scale={10}
            blur={2.5}
            far={4}
            color="#7C5CFC"
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
