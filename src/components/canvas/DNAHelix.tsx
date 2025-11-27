'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function DNAHelix() {
  const groupRef = useRef<THREE.Group>(null);
  const count = 50; // Number of base pairs
  const radius = 2;
  const height = 8;

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const angle = t * Math.PI * 4; // 2 full turns
      const y = (t - 0.5) * height;
      
      const x1 = Math.cos(angle) * radius;
      const z1 = Math.sin(angle) * radius;
      
      const x2 = Math.cos(angle + Math.PI) * radius;
      const z2 = Math.sin(angle + Math.PI) * radius;
      
      temp.push({ x: x1, y, z: z1 });
      temp.push({ x: x2, y, z: z2 });
    }
    return temp;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();
    groupRef.current.rotation.y = time * 0.2;
    groupRef.current.position.y = Math.sin(time * 0.5) * 0.5;
  });

  return (
    <group ref={groupRef}>
      {/* Skeletal nodes - smaller silver spheres */}
      {particles.map((p, i) => (
        <mesh key={i} position={[p.x, p.y, p.z]}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial 
            color="#c0c0c0" 
            metalness={0.9}
            roughness={0.2}
            emissive="#888888"
            emissiveIntensity={0.3}
          />
        </mesh>
      ))}
      
      {/* Connecting rungs - horizontal silver lines */}
      {Array.from({ length: count }).map((_, i) => {
        const p1 = particles[i * 2];
        const p2 = particles[i * 2 + 1];
        const points = [
          new THREE.Vector3(p1.x, p1.y, p1.z),
          new THREE.Vector3(p2.x, p2.y, p2.z)
        ];
        
        return (
          <line key={`rung-${i}`}>
            <bufferGeometry attach="geometry" onUpdate={self => self.setFromPoints(points)} />
            <lineBasicMaterial attach="material" color="#b0b0b0" transparent opacity={0.4} linewidth={2} />
          </line>
        );
      })}
      
      {/* Spiral backbone - vertical silver lines */}
      {[0, 1].map((strand) => {
        const backbonePoints: THREE.Vector3[] = [];
        for (let i = 0; i < count; i++) {
          const p = particles[i * 2 + strand];
          backbonePoints.push(new THREE.Vector3(p.x, p.y, p.z));
        }
        
        return (
          <line key={`backbone-${strand}`}>
            <bufferGeometry attach="geometry" onUpdate={self => self.setFromPoints(backbonePoints)} />
            <lineBasicMaterial attach="material" color="#d0d0d0" transparent opacity={0.6} linewidth={2} />
          </line>
        );
      })}
    </group>
  );
}
