'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function HologramGrid() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const count = 100;
  const dummy = new THREE.Object3D();

  useFrame((state) => {
    if (!meshRef.current) return;
    
    const time = state.clock.getElapsedTime();
    
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const x = (i % 10) * 2 - 9;
      const z = Math.floor(i / 10) * 2 - 9;
      const y = Math.sin(time + x * 0.5 + z * 0.5) * 0.5;
      
      dummy.position.set(x, y - 2, z);
      dummy.scale.setScalar(1 - Math.abs(y));
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <boxGeometry args={[1, 0.1, 1]} />
      <meshBasicMaterial color="#00f3ff" wireframe transparent opacity={0.3} />
    </instancedMesh>
  );
}
