import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

function StarshipMesh({ isHovered }: { isHovered: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * (isHovered ? 0.8 : 0.4);
      const targetScale = isHovered ? 1.15 : 1.0;
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.6;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Ship Main Body */}
      <mesh position={[0, 0, 0]}>
        <coneGeometry args={[0.8, 3, 4]} />
        <meshBasicMaterial color="#00F0FF" wireframe />
      </mesh>

      {/* Wings */}
      <mesh position={[1.2, -0.5, 0]} rotation={[0, 0, -Math.PI / 4]}>
        <boxGeometry args={[1.5, 0.1, 0.8]} />
        <meshBasicMaterial color="#00F0FF" wireframe />
      </mesh>
      <mesh position={[-1.2, -0.5, 0]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[1.5, 0.1, 0.8]} />
        <meshBasicMaterial color="#00F0FF" wireframe />
      </mesh>

      {/* Thruster Ring */}
      <mesh ref={ringRef} position={[0, -1.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.9, 0.05, 16, 32]} />
        <meshBasicMaterial color="#FFB800" wireframe />
      </mesh>

      {/* Drei HTML Callouts when hovered */}
      {isHovered && (
        <>
          <Html position={[1.8, 0.5, 0]} center>
            <div className="bg-[#0D1117]/90 backdrop-blur-md border border-[#00F0FF] p-2 rounded text-[10px] font-mono text-[#00F0FF] whitespace-nowrap shadow-[0_0_15px_#00F0FF] pointer-events-none animate-pulse">
              [SYSTEM] QUANTUM SHIELD GEN: 98%
            </div>
          </Html>
          <Html position={[-1.8, -0.5, 0]} center>
            <div className="bg-[#0D1117]/90 backdrop-blur-md border border-[#FFB800] p-2 rounded text-[10px] font-mono text-[#FFB800] whitespace-nowrap shadow-[0_0_15px_#FFB800] pointer-events-none animate-pulse">
              [ENGINE] ION DRIVE MATRIX: NOMINAL
            </div>
          </Html>
        </>
      )}
    </group>
  );
}

export function ShipHologram() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="w-full h-[360px] relative rounded-lg border border-[rgba(0,240,255,0.25)] bg-[#0D1117]/70 backdrop-blur-md p-4 overflow-hidden flex flex-col justify-between shadow-[0_0_25px_rgba(0,240,255,0.08)] group transition-all hover:border-[#00F0FF]/60 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Card Header */}
      <div className="flex justify-between items-center z-10 font-mono">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-ping" />
          <span className="text-xs font-bold text-[#E6EDF3] tracking-widest uppercase">
            AETHER I // STARSHIP HOLOGRAM
          </span>
        </div>
        <span className="text-[10px] text-[#8B949E]">HOVER TO INSPECT CALLOUTS</span>
      </div>

      {/* 3D Canvas */}
      <div className="absolute inset-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }} dpr={[1, 2]}>
          <ambientLight intensity={0.5} />
          <StarshipMesh isHovered={isHovered} />
        </Canvas>
      </div>

      {/* Card Footer Readout */}
      <div className="z-10 flex justify-between items-end font-mono text-[10px] text-[#8B949E]">
        <div>
          <div>MODEL: AETHER-CLASS EXPLORER</div>
          <div>STATUS: ORBITAL DEPLOYMENT</div>
        </div>
        <div className="text-right text-[#00F0FF]">
          HOLO-LINK: ACTIVE
        </div>
      </div>
    </div>
  );
}
