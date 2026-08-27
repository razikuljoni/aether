import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function RotatingRings() {
  const outerRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (outerRef.current) {
      outerRef.current.rotation.x += delta * 1.2;
      outerRef.current.rotation.y += delta * 0.8;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 1.5;
      innerRef.current.rotation.z += delta * 1.1;
    }
    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 2;
    }
  });

  return (
    <group>
      {/* Outer Cyan Ring */}
      <group ref={outerRef}>
        <mesh>
          <torusGeometry args={[1.5, 0.04, 16, 64]} />
          <meshBasicMaterial color="#00F0FF" wireframe />
        </mesh>
      </group>

      {/* Inner Amber Ring */}
      <group ref={innerRef}>
        <mesh>
          <torusGeometry args={[1.0, 0.03, 16, 64]} />
          <meshBasicMaterial color="#FFB800" wireframe />
        </mesh>
      </group>

      {/* Core Octahedron */}
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.5, 0]} />
        <meshBasicMaterial color="#00F0FF" wireframe />
      </mesh>
    </group>
  );
}

export function AetherLoader({ label = 'SYNCING REMOTE MODULE...' }: { label?: string }) {
  return (
    <div className="w-full h-[calc(100vh-60px)] flex flex-col items-center justify-center relative bg-[#05070A]/80 backdrop-blur-sm z-20 font-mono">
      <div className="w-64 h-64 relative">
        <Canvas dpr={[1, 2]}>
          <ambientLight intensity={0.5} />
          <RotatingRings />
        </Canvas>
      </div>

      <div className="mt-4 flex flex-col items-center space-y-2">
        <span className="text-[#00F0FF] text-sm tracking-[0.25em] font-semibold animate-pulse">
          {label}
        </span>
        <div className="w-48 h-1 bg-[#0D1117] rounded-full overflow-hidden border border-[rgba(0,240,255,0.3)]">
          <div className="w-full h-full bg-gradient-to-r from-[#00F0FF] via-[#FFB800] to-[#00F0FF] animate-[shimmer_1.5s_infinite]" />
        </div>
      </div>
    </div>
  );
}
