import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticleSystemProps {
  meltProgress: number;
}

export const ParticleSystem: React.FC<ParticleSystemProps> = React.memo(({ meltProgress }) => {
  const dustCount = 150;
  const dripCount = 30;

  const dustMeshRef = useRef<THREE.InstancedMesh>(null);
  const dripMeshRef = useRef<THREE.InstancedMesh>(null);

  // Temporary objects for calculations
  const tempObject = useMemo(() => new THREE.Object3D(), []);
  const tempColor = useMemo(() => new THREE.Color(), []);

  // 1. Initialize Dust Particles (floating around)
  const dustData = useMemo(() => {
    const data = [];
    const colors = ['#ffd8a8', '#ff6b8b', '#74c0fc', '#8ce99a', '#d0bfff', '#ffe066'];
    for (let i = 0; i < dustCount; i++) {
      const theta = THREE.MathUtils.randFloat(0, Math.PI * 2);
      const phi = THREE.MathUtils.randFloat(0, Math.PI);
      const distance = THREE.MathUtils.randFloat(1.5, 4.5);
      
      const x = distance * Math.sin(phi) * Math.cos(theta);
      const y = distance * Math.sin(phi) * Math.sin(theta) + 0.5; // Offset slightly up
      const z = distance * Math.cos(phi);

      data.push({
        position: new THREE.Vector3(x, y, z),
        speed: THREE.MathUtils.randFloat(0.1, 0.4),
        scale: THREE.MathUtils.randFloat(0.015, 0.045),
        color: colors[Math.floor(Math.random() * colors.length)],
        phase: Math.random() * 100,
        axis: new THREE.Vector3(Math.random(), Math.random(), Math.random()).normalize(),
      });
    }
    return data;
  }, []);

  // 2. Initialize Cream Drip Particles
  const dripData = useMemo(() => {
    const data = [];
    for (let i = 0; i < dripCount; i++) {
      data.push({
        position: new THREE.Vector3(
          THREE.MathUtils.randFloat(-0.4, 0.4),
          THREE.MathUtils.randFloat(0.5, 1.2), // start near the ice cream scoops
          THREE.MathUtils.randFloat(-0.4, 0.4)
        ),
        speed: THREE.MathUtils.randFloat(1.5, 3.0),
        scale: THREE.MathUtils.randFloat(0.03, 0.08),
        active: false,
        delay: Math.random() * 5, // random delay before dripping
        progress: 0,
      });
    }
    return data;
  }, []);

  // Set static instanced colors once on mount to save CPU/GPU overhead
  useEffect(() => {
    if (dustMeshRef.current) {
      dustData.forEach((p, i) => {
        tempColor.set(p.color);
        dustMeshRef.current!.setColorAt(i, tempColor);
      });
      if (dustMeshRef.current.instanceColor) {
        dustMeshRef.current.instanceColor.needsUpdate = true;
      }
    }
    if (dripMeshRef.current) {
      for (let i = 0; i < dripCount; i++) {
        tempColor.set(i % 2 === 0 ? '#fff9db' : '#fff5f5');
        dripMeshRef.current!.setColorAt(i, tempColor);
      }
      if (dripMeshRef.current.instanceColor) {
        dripMeshRef.current.instanceColor.needsUpdate = true;
      }
    }
  }, [dustData, tempColor]);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    // -- Update Sugar Dust --
    if (dustMeshRef.current) {
      dustData.forEach((p, i) => {
        // Soft orbital floating motion
        const currentAngle = time * p.speed + p.phase;
        
        // Displace position with tiny sin waves
        const x = p.position.x + Math.sin(currentAngle) * 0.1;
        const y = p.position.y + Math.cos(currentAngle * 0.8) * 0.1;
        const z = p.position.z + Math.sin(currentAngle * 1.2) * 0.1;

        tempObject.position.set(x, y, z);
        
        // Pulse size slightly based on sine wave
        const pulse = p.scale * (1.0 + Math.sin(time * 2.0 + p.phase) * 0.3);
        tempObject.scale.set(pulse, pulse, pulse);
        
        // Spin dust particles
        tempObject.rotateOnAxis(p.axis, 0.01);
        tempObject.updateMatrix();

        dustMeshRef.current!.setMatrixAt(i, tempObject.matrix);
      });
      dustMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    // -- Update Cream Drips (only if meltProgress > 0) --
    if (dripMeshRef.current) {
      dripData.forEach((p, i) => {
        // Drips activate based on meltProgress and delay
        const threshold = p.delay / 5.0; // normalised threshold
        const isDripping = meltProgress > threshold;

        if (isDripping) {
          p.active = true;
        }

        if (p.active) {
          // Accelerate downwards
          p.progress += delta * p.speed * (0.5 + meltProgress * 0.5);

          // Calculate current falling position
          const currentY = p.position.y - p.progress * p.progress * 4.0; // Gravity curve
          
          // Reset when they hit the "ground" puddle floor (y = -1.8)
          if (currentY < -1.8) {
            p.progress = 0;
            p.active = meltProgress > threshold; // stay active if we are still melting
          }

          tempObject.position.set(p.position.x, Math.max(-1.8, currentY), p.position.z);
          
          // Drop shape stretching: longer as it falls
          const stretch = 1.0 + p.progress * 0.8;
          const squeeze = 1.0 / Math.sqrt(stretch);
          
          // Droplets scale down when hitting ground (splashing) or are hidden
          const finalScale = currentY <= -1.8 ? 0 : p.scale * (meltProgress + 0.1);

          tempObject.scale.set(finalScale * squeeze, finalScale * stretch, finalScale * squeeze);
          tempObject.rotation.set(0, 0, 0);
        } else {
          tempObject.position.set(0, 999, 0); // Hide
          tempObject.scale.set(0, 0, 0);
        }

        tempObject.updateMatrix();
        dripMeshRef.current!.setMatrixAt(i, tempObject.matrix);
      });
      dripMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Sugar Dust Instanced Mesh */}
      <instancedMesh ref={dustMeshRef} args={[null as any, null as any, dustCount]}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshBasicMaterial 
          transparent 
          opacity={0.7}
          toneMapped={false}
        />
      </instancedMesh>

      {/* Drip Cream Instanced Mesh */}
      <instancedMesh ref={dripMeshRef} args={[null as any, null as any, dripCount]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshPhysicalMaterial
          roughness={0.1}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          transmission={0.2}
          thickness={0.5}
        />
      </instancedMesh>
    </group>
  );
});
