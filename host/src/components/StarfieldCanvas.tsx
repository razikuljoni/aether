import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useAetherStore } from '@aether/shared';

const NebulaShaderMaterial = {
  uniforms: {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uWarp: { value: 0 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec2 uMouse;
    uniform float uWarp;
    varying vec2 vUv;

    // Simplex Noise functions
    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

    float snoise(vec2 v) {
      const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                         -0.577350269189626, 0.024390243902439);
      vec2 i  = floor(v + dot(v, C.yy) );
      vec2 x0 = v -   i + dot(i, C.xx);
      vec2 i1;
      i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
      vec4 x12 = x0.xyxy + C.xxzz;
      x12.xy -= i1;
      i = mod289(i);
      vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
        + i.x + vec3(0.0, i1.x, 1.0 ));
      vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
      m = m*m ;
      m = m*m ;
      vec3 x = 2.0 * fract(p * C.www) - 1.0;
      vec3 h = abs(x) - 0.5;
      vec3 ox = floor(x + 0.5);
      vec3 a0 = x - ox;
      m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
      vec3 g;
      g.x  = a0.x  * x0.x  + h.x  * x0.y;
      g.yz = a0.yz * x12.xz + h.yz * x12.yw;
      return 130.0 * dot(m, g);
    }

    void main() {
      vec2 st = vUv + uMouse * 0.04;
      float time = uTime * 0.05;

      float n = snoise(st * 2.5 + vec2(time * 0.2, time * 0.1));
      float n2 = snoise(st * 4.0 - vec2(time * 0.1, time * 0.3));

      vec3 deepSpace = vec3(0.02, 0.03, 0.05);
      vec3 cyanNebula = vec3(0.0, 0.94, 1.0) * 0.15 * max(0.0, n);
      vec3 amberNebula = vec3(1.0, 0.72, 0.0) * 0.08 * max(0.0, n2);

      vec3 finalColor = deepSpace + cyanNebula + amberNebula;

      // Add vignette
      float dist = distance(vUv, vec2(0.5));
      finalColor *= smoothstep(0.8, 0.2, dist);

      gl_FragColor = vec4(finalColor, 1.0);
    }
  `,
};

function StarfieldBackground() {
  const meshRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const warpSpeedActive = useAetherStore((state) => state.warpSpeedActive);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        ...NebulaShaderMaterial,
        depthWrite: false,
      }),
    []
  );

  const { particles, speeds } = useMemo(() => {
    const count = 1200;
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 30;
      spd[i] = 0.02 + Math.random() * 0.05;
    }
    return { particles: pos, speeds: spd };
  }, []);

  useFrame((state, delta) => {
    if (material) {
      material.uniforms.uTime.value += delta;
      material.uniforms.uMouse.value.lerp(
        new THREE.Vector2(state.pointer.x, state.pointer.y),
        0.05
      );
    }

    if (pointsRef.current) {
      const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;
      const speedMult = warpSpeedActive ? 15 : 1;

      for (let i = 0; i < particles.length / 3; i++) {
        positions[i * 3 + 2] += speeds[i] * speedMult;
        if (positions[i * 3 + 2] > 15) {
          positions[i * 3 + 2] = -25;
        }
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
      pointsRef.current.rotation.z += 0.0002;
    }
  });

  return (
    <>
      <mesh ref={meshRef} material={material}>
        <planeGeometry args={[2, 2]} />
      </mesh>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particles, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={warpSpeedActive ? 0.25 : 0.06}
          color="#00F0FF"
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
}

export function StarfieldCanvas() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <Canvas dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <StarfieldBackground />
      </Canvas>
    </div>
  );
}
