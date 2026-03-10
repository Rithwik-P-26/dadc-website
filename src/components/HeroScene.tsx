"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function WireframeTorus() {
  const meshRef = useRef<THREE.Mesh>(null);
  const smoothMouse = useRef({ x: 0, y: 0 });
  const targetMouse = useRef({ x: 0, y: 0 });

  const { viewport } = useThree();

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Smooth mouse tracking with exponential lerp (frame-rate independent)
    const lerpFactor = 1 - Math.pow(0.04, delta);
    smoothMouse.current.x += (targetMouse.current.x - smoothMouse.current.x) * lerpFactor;
    smoothMouse.current.y += (targetMouse.current.y - smoothMouse.current.y) * lerpFactor;

    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = t * 0.08 + smoothMouse.current.y * 0.12;
    meshRef.current.rotation.y = t * 0.1 + smoothMouse.current.x * 0.12;
    meshRef.current.rotation.z = t * 0.03;
  });

  useFrame(({ pointer }) => {
    targetMouse.current.x = pointer.x * viewport.width * 0.5;
    targetMouse.current.y = pointer.y * viewport.height * 0.5;
  });

  return (
    <Float speed={0.6} rotationIntensity={0.08} floatIntensity={0.2}>
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1.8, 0.6, 100, 16, 2, 3]} />
        <meshStandardMaterial
          color="#ffffff"
          wireframe
          transparent
          opacity={0.28}
        />
      </mesh>
    </Float>
  );
}

function Particles() {
  const count = 150;
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.012;
    pointsRef.current.rotation.x = state.clock.getElapsedTime() * 0.006;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial color="#ffffff" size={0.02} transparent opacity={0.25} sizeAttenuation />
    </points>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop="always"
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={0.5} />
        <pointLight position={[-5, -5, -5]} intensity={0.2} />
        <WireframeTorus />
        <Particles />
      </Canvas>
    </div>
  );
}
