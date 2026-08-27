import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useAetherStore, AetherState } from '@aether/shared';

function DistortedOrb() {
  const meshRef = useRef<THREE.Mesh>(null);
  const aiStatus = useAetherStore((state: AetherState) => state.aiStatus);

  useFrame((state, delta) => {
    if (meshRef.current) {
      const speed = aiStatus === 'thinking' ? 4.0 : 1.0;
      meshRef.current.rotation.x += delta * 0.5 * speed;
      meshRef.current.rotation.y += delta * 0.8 * speed;

      const scale = 1.0 + Math.sin(state.clock.getElapsedTime() * (aiStatus === 'thinking' ? 12 : 3)) * 0.08;
      meshRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1.2, 3]} />
      <meshBasicMaterial
        color={aiStatus === 'thinking' ? '#FFB800' : '#00F0FF'}
        wireframe
      />
    </mesh>
  );
}

export function AiOrb() {
  const aiStatus = useAetherStore((state: AetherState) => state.aiStatus);

  return (
    <div className="w-full bg-[#0D1117]/70 backdrop-blur-md border border-[rgba(0,240,255,0.25)] rounded-lg p-6 flex flex-col items-center justify-between shadow-[0_0_25px_rgba(0,240,255,0.08)] font-mono h-[300px]">
      <div className="w-full flex justify-between items-center">
        <span className="text-xs font-bold text-[#E6EDF3] tracking-widest uppercase">
          AETHER NEURAL ORB
        </span>
        <span
          className={`text-[10px] px-2 py-0.5 rounded border uppercase ${
            aiStatus === 'thinking'
              ? 'text-[#FFB800] bg-[#FFB800]/10 border-[#FFB800]/40 animate-pulse'
              : 'text-[#00F0FF] bg-[#00F0FF]/10 border-[#00F0FF]/40'
          }`}
        >
          STATUS: {aiStatus}
        </span>
      </div>

      <div className="w-44 h-44 relative">
        <Canvas camera={{ position: [0, 0, 3.2] }}>
          <ambientLight intensity={0.5} />
          <DistortedOrb />
        </Canvas>
      </div>

      <div className="text-[10px] text-[#8B949E] tracking-widest">
        NEURAL PROCESSING UNIT // MODEL: AETHER-LLM-V4
      </div>
    </div>
  );
}
