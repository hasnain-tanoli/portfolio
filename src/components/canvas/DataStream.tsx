'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function DataStream() {
  const groupRef = useRef<THREE.Group>(null);
  const count = 50;

  const streams = useMemo(() => {
    return Array.from({ length: count }).map(() => ({
      x: (Math.random() - 0.5) * 20,
      y: Math.random() * 20,
      z: (Math.random() - 0.5) * 10,
      speed: Math.random() * 0.2 + 0.1,
      length: Math.random() * 5 + 2
    }));
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    
    groupRef.current.children.forEach((child, i) => {
      const stream = streams[i];
      child.position.y -= stream.speed;
      if (child.position.y < -10) {
        child.position.y = 10;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {streams.map((s, i) => (
        <mesh key={i} position={[s.x, s.y, s.z]}>
          <boxGeometry args={[0.05, s.length, 0.05]} />
          <meshBasicMaterial color="#00ff9d" transparent opacity={0.4} />
        </mesh>
      ))}
    </group>
  );
}
