import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function LaptopModel() {
  const laptopGroup = useRef();

  // Create a canvas texture for the laptop screen displaying futuristic code/dashboard UI
  const screenTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 640;
    const ctx = canvas.getContext('2d');

    // Background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 1024, 640);
    bgGrad.addColorStop(0, '#050515');
    bgGrad.addColorStop(1, '#0d0d2b');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1024, 640);

    // Top window bar
    ctx.fillStyle = '#141438';
    ctx.fillRect(0, 0, 1024, 48);
    
    // Window control buttons (red, yellow, green)
    ctx.fillStyle = '#ff5f56';
    ctx.beginPath(); ctx.arc(24, 24, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffbd2e';
    ctx.beginPath(); ctx.arc(48, 24, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#27c93f';
    ctx.beginPath(); ctx.arc(72, 24, 8, 0, Math.PI * 2); ctx.fill();

    // Title
    ctx.fillStyle = '#7C5CFC';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('DevPro Engine v3.0 — AI & Security Workspace', 110, 32);

    // Sidebar & main IDE area
    ctx.fillStyle = '#0a0a20';
    ctx.fillRect(20, 68, 240, 550);

    // Sidebar files
    ctx.font = '16px monospace';
    ctx.fillStyle = '#00F0FF';
    ctx.fillText('> src/Agent.ai', 40, 105);
    ctx.fillStyle = '#997BFF';
    ctx.fillText('> src/Security.ts', 40, 140);
    ctx.fillStyle = '#8888b0';
    ctx.fillText('> src/Cloud.config', 40, 175);
    ctx.fillText('> src/FullStack.jsx', 40, 210);

    // Main editor code text
    ctx.font = '18px monospace';
    const codeLines = [
      { text: '// DevPro Cyber-AI Orchestrator', color: '#6272a4' },
      { text: 'import { SecurityEngine, AIModule } from "@devpro/core";', color: '#ff79c6' },
      { text: '', color: '' },
      { text: 'export async function deployNextGenProduct(client) {', color: '#50fa7b' },
      { text: '   const ai = await AIModule.initialize({ mode: "Autonomous" });', color: '#f1fa8c' },
      { text: '   const shield = await SecurityEngine.auditAndProtect(client);', color: '#8be9fd' },
      { text: '   ', color: '' },
      { text: '   console.log("🚀 System Status: 100% Secure & Scalable");', color: '#00F0FF' },
      { text: '   return { success: true, performanceBoost: "10x" };', color: '#ffb86c' },
      { text: '}', color: '#50fa7b' },
    ];

    let y = 110;
    codeLines.forEach((line) => {
      if (line.text) {
        ctx.fillStyle = line.color;
        ctx.fillText(line.text, 280, y);
      }
      y += 32;
    });

    // High-tech charts in bottom right
    ctx.fillStyle = '#141438';
    ctx.fillRect(280, 440, 710, 170);
    
    ctx.fillStyle = '#7C5CFC';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText('REAL-TIME SYSTEM METRICS', 300, 470);

    // Glowing graph bar visuals
    const barHeights = [40, 75, 55, 90, 110, 80, 130, 95, 120];
    barHeights.forEach((h, i) => {
      const grad = ctx.createLinearGradient(0, 600 - h, 0, 600);
      grad.addColorStop(0, '#00F0FF');
      grad.addColorStop(1, '#7C5CFC');
      ctx.fillStyle = grad;
      ctx.fillRect(310 + i * 40, 580 - h, 28, h);
    });

    // Circular status radar
    ctx.strokeStyle = '#00F0FF';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(880, 525, 45, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#00F0FF';
    ctx.font = '14px sans-serif';
    ctx.fillText('PROTECTED', 840, 530);

    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  }, []);

  // Material definitions using useMemo for performance optimization
  const materials = useMemo(() => {
    return {
      body: new THREE.MeshStandardMaterial({
        color: '#12132a',
        metalness: 0.8,
        roughness: 0.25,
      }),
      bodyBevel: new THREE.MeshStandardMaterial({
        color: '#28284d',
        metalness: 0.9,
        roughness: 0.1,
      }),
      keyboardBase: new THREE.MeshStandardMaterial({
        color: '#080815',
        roughness: 0.5,
      }),
      key: new THREE.MeshStandardMaterial({
        color: '#1a1a36',
        roughness: 0.4,
      }),
      glowBar: new THREE.MeshBasicMaterial({
        color: '#7C5CFC',
      }),
      glowCyan: new THREE.MeshBasicMaterial({
        color: '#00F0FF',
      }),
      screenFrame: new THREE.MeshStandardMaterial({
        color: '#080812',
        metalness: 0.9,
        roughness: 0.1,
      }),
      screenDisplay: new THREE.MeshBasicMaterial({
        map: screenTexture,
      }),
    };
  }, [screenTexture]);

  // Subtle floating animation for the laptop
  useFrame((state) => {
    if (laptopGroup.current) {
      laptopGroup.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.08;
    }
  });

  return (
    <group ref={laptopGroup} position={[0, -0.6, 0]} rotation={[0.2, -0.35, 0]} scale={1.1}>
      {/* LAPTOP BASE */}
      {/* Main Base Body */}
      <mesh material={materials.body} position={[0, 0, 0]}>
        <boxGeometry args={[3.6, 0.14, 2.4]} />
      </mesh>

      {/* Base Front Glowing Strip */}
      <mesh material={materials.glowCyan} position={[0, -0.01, 1.21]}>
        <boxGeometry args={[3.5, 0.04, 0.02]} />
      </mesh>

      {/* Keyboard Area Recess */}
      <mesh material={materials.keyboardBase} position={[0, 0.08, -0.2]}>
        <boxGeometry args={[3.2, 0.02, 1.4]} />
      </mesh>

      {/* Simulated Keyboard Keys (Grid) */}
      <group position={[-1.4, 0.1, -0.75]}>
        {Array.from({ length: 5 }).map((_, row) =>
          Array.from({ length: 13 }).map((_, col) => (
            <mesh
              key={`key-${row}-${col}`}
              material={materials.key}
              position={[col * 0.23, 0, row * 0.23]}
            >
              <boxGeometry args={[0.2, 0.03, 0.2]} />
            </mesh>
          ))
        )}
      </group>

      {/* Trackpad */}
      <mesh material={materials.bodyBevel} position={[0, 0.085, 0.65]}>
        <boxGeometry args={[1.0, 0.01, 0.7]} />
      </mesh>
      {/* Trackpad Border Glow */}
      <mesh material={materials.glowBar} position={[0, 0.09, 1.0]}>
        <boxGeometry args={[1.02, 0.01, 0.02]} />
      </mesh>

      {/* LAPTOP HINGE */}
      <mesh material={materials.bodyBevel} position={[0, 0.07, -1.2]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.07, 0.07, 3.4, 16]} />
      </mesh>

      {/* LAPTOP SCREEN (LID) */}
      <group position={[0, 0.07, -1.2]} rotation={[-0.25, 0, 0]}>
        {/* Lid Back Frame */}
        <mesh material={materials.screenFrame} position={[0, 1.15, 0]}>
          <boxGeometry args={[3.6, 2.3, 0.08]} />
        </mesh>

        {/* DevPro Logo on Lid Back (Subtle) */}
        <mesh material={materials.glowBar} position={[0, 1.15, -0.045]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.25, 0.25, 0.01, 32]} />
        </mesh>

        {/* Screen Bevel Glass */}
        <mesh material={materials.screenDisplay} position={[0, 1.15, 0.042]}>
          <planeGeometry args={[3.4, 2.1]} />
        </mesh>
      </group>
    </group>
  );
}
