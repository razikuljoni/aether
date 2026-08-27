import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';
import gsap from 'gsap';
import { AtmosphereShaderMaterial } from './AtmosphereShader';
import { useAetherStore, SectorPoint } from '@aether/shared';

function Globe({ onSelectPoint }: { onSelectPoint: (point: SectorPoint) => void }) {
  const globeRef = useRef<THREE.Mesh>(null);
  const atmosphereRef = useRef<THREE.Mesh>(null);
  const pointsGroupRef = useRef<THREE.Group>(null);
  const { camera } = useThree();

  const atmosphereMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        ...AtmosphereShaderMaterial,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        transparent: true,
      }),
    []
  );

  // Generate 500+ points on sphere surface
  const pointsData = useMemo(() => {
    const radius = 2.0;
    const count = 520;
    const items: SectorPoint[] = [];

    const names = [
      'Alpha Centauri', 'Proxima Prime', 'Kepler-186f', 'Gliese 667Cc',
      'Trappist-1e', 'HD 209458b', 'Epsilon Eridani', 'Sirius B Nebula',
      'Sector K-79 Station', 'Orion Outpost', 'Valles Marineris Base'
    ];
    const types: SectorPoint['type'][] = ['Planet', 'Space Station', 'Anomaly', 'Asteroid Belt'];

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;

      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);

      const nameIndex = i % names.length;
      items.push({
        id: `SEC-${1000 + i}`,
        name: `${names[nameIndex]} ${i > 10 ? `[SECTOR ${i}]` : ''}`,
        coordinates: [x, y, z],
        type: types[i % types.length],
        details: {
          atmosphere: i % 2 === 0 ? 'Nitrogen-Oxygen 92%' : 'Methane-Carbon Dense',
          temperature: `${Math.floor(-120 + Math.random() * 300)} K`,
          gravity: `${(0.4 + Math.random() * 1.8).toFixed(2)} G`,
          resources: ['Dark Matter', 'Titanium-IV', 'Helium-3', 'Zero-G Crystals'].slice(0, 2 + (i % 3)),
          threatLevel: i % 5 === 0 ? 'Critical' : i % 3 === 0 ? 'Moderate' : 'Low',
        },
      });
    }
    return items;
  }, []);

  useFrame((_, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.08;
    }
    if (pointsGroupRef.current) {
      pointsGroupRef.current.rotation.y += delta * 0.08;
    }
  });

  const handlePointClick = (point: SectorPoint) => {
    onSelectPoint(point);

    // Zoom camera towards point using GSAP
    const [px, py, pz] = point.coordinates;
    const targetVector = new THREE.Vector3(px * 1.8, py * 1.8, pz * 1.8);

    gsap.to(camera.position, {
      x: targetVector.x,
      y: targetVector.y,
      z: targetVector.z,
      duration: 1.2,
      ease: 'power2.inOut',
    });
  };

  return (
    <group>
      {/* Inner Sphere */}
      <mesh ref={globeRef}>
        <sphereGeometry args={[2.0, 64, 64]} />
        <meshStandardMaterial
          color="#0D1117"
          wireframe
          emissive="#00F0FF"
          emissiveIntensity={0.15}
          roughness={0.8}
        />
      </mesh>

      {/* Outer Atmosphere Glow */}
      <mesh ref={atmosphereRef} material={atmosphereMat} scale={[1.2, 1.2, 1.2]}>
        <sphereGeometry args={[2.0, 64, 64]} />
      </mesh>

      {/* 500+ Interactive Data Points */}
      <group ref={pointsGroupRef}>
        {pointsData.map((pt) => (
          <mesh
            key={pt.id}
            position={pt.coordinates}
            onClick={(e) => {
              e.stopPropagation();
              handlePointClick(pt);
            }}
          >
            <sphereGeometry args={[0.025, 8, 8]} />
            <meshBasicMaterial
              color={
                pt.details.threatLevel === 'Critical'
                  ? '#FF3D00'
                  : pt.details.threatLevel === 'Moderate'
                  ? '#FFB800'
                  : '#00F0FF'
              }
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export function StarGlobe({ onSelectPoint }: { onSelectPoint: (point: SectorPoint) => void }) {
  const warpSpeedActive = useAetherStore((state) => state.warpSpeedActive);

  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 3, 5]} intensity={1.5} />
        <Globe onSelectPoint={onSelectPoint} />
        <OrbitControls enablePan={false} minDistance={3.2} maxDistance={8.0} />

        {/* Postprocessing Bloom & Distortion */}
        <EffectComposer>
          <Bloom
            intensity={warpSpeedActive ? 3.0 : 1.2}
            luminanceThreshold={0.2}
            luminanceSmoothing={0.9}
          />
          {warpSpeedActive ? (
            <ChromaticAberration
              blendFunction={BlendFunction.NORMAL}
              offset={new THREE.Vector2(0.015, 0.015) as any}
              radialModulation={false}
              modulationOffset={0}
            />
          ) : (
            <group />
          )}
        </EffectComposer>
      </Canvas>
    </div>
  );
}
