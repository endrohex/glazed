import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CandyObject {
  type: 'marshmallow' | 'jellybean' | 'star' | 'bubble';
  position: THREE.Vector3;
  rotation: THREE.Euler;
  scale: THREE.Vector3;
  color: string;
  speed: number;
  rotationSpeed: THREE.Vector3;
  phase: number;
}

const marshmallowGeo = new THREE.CapsuleGeometry(0.5, 0.5, 8, 16);
const jellybeanGeo = new THREE.SphereGeometry(0.5, 16, 16); // optimized segments from 32 to 16
const starGeo = new THREE.DodecahedronGeometry(0.5, 0);
const bubbleGeo = jellybeanGeo; // reuse sphere geometry

export const BackgroundCandies: React.FC = React.memo(() => {
  const count = 28;
  const groupRef = useRef<THREE.Group>(null);

  const candies = useMemo(() => {
    const list: CandyObject[] = [];
    const types: CandyObject['type'][] = ['marshmallow', 'jellybean', 'star', 'bubble'];
    const colors = [
      '#ff6b8b', // Strawberry Pink
      '#74c0fc', // Cotton Candy Blue
      '#8ce99a', // Mint Green
      '#ffe066', // Lemon Yellow
      '#ffd8a8', // Peach
      '#d0bfff', // Lavender
    ];

    for (let i = 0; i < count; i++) {
      // Position them in a frustum behind the model (z = -3 to -12)
      const z = THREE.MathUtils.randFloat(-3, -12);
      // Outer boundaries grow wider the further back they are (parallax helper)
      const rangeX = 3 + Math.abs(z) * 0.6;
      const rangeY = 2 + Math.abs(z) * 0.4;
      const x = THREE.MathUtils.randFloat(-rangeX, rangeX);
      const y = THREE.MathUtils.randFloat(-rangeY, rangeY);

      const type = types[Math.floor(Math.random() * types.length)];
      const color = colors[Math.floor(Math.random() * colors.length)];

      const scaleVal = type === 'bubble' 
        ? THREE.MathUtils.randFloat(0.15, 0.4)
        : THREE.MathUtils.randFloat(0.2, 0.45);

      const scale = new THREE.Vector3(scaleVal, scaleVal, scaleVal);
      // Squash/stretch for specific shapes
      if (type === 'jellybean') {
        scale.set(scaleVal * 1.5, scaleVal * 0.8, scaleVal * 0.8);
      } else if (type === 'marshmallow') {
        scale.set(scaleVal * 1.1, scaleVal * 1.1, scaleVal * 1.4);
      }

      list.push({
        type,
        position: new THREE.Vector3(x, y, z),
        rotation: new THREE.Euler(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI
        ),
        scale,
        color,
        speed: THREE.MathUtils.randFloat(0.05, 0.18),
        rotationSpeed: new THREE.Vector3(
          THREE.MathUtils.randFloat(-0.2, 0.2),
          THREE.MathUtils.randFloat(-0.2, 0.2),
          THREE.MathUtils.randFloat(-0.2, 0.2)
        ),
        phase: Math.random() * 100,
      });
    }
    return list;
  }, []);

  // Animate floating candies
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    candies.forEach((candy, idx) => {
      const mesh = meshRefs.current[idx];
      if (!mesh) return;

      // Slow bobbing movement up/down and left/right
      const offsetPos = new THREE.Vector3(
        candy.position.x + Math.sin(time * candy.speed + candy.phase) * 0.25,
        candy.position.y + Math.cos(time * candy.speed * 0.8 + candy.phase) * 0.25,
        candy.position.z
      );

      mesh.position.copy(offsetPos);

      // Continuous rotation
      mesh.rotation.x = candy.rotation.x + time * candy.rotationSpeed.x * 0.3;
      mesh.rotation.y = candy.rotation.y + time * candy.rotationSpeed.y * 0.3;
      mesh.rotation.z = candy.rotation.z + time * candy.rotationSpeed.z * 0.3;
    });

    // Parallax based on mouse position
    if (groupRef.current) {
      const targetX = state.pointer.x * 0.6;
      const targetY = state.pointer.y * 0.4;
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.05);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.05);
    }
  });

  return (
    <group ref={groupRef}>
      {candies.map((candy, idx) => {
        let geometry: THREE.BufferGeometry;

        // Select geometry based on candy type
        switch (candy.type) {
          case 'marshmallow':
            geometry = marshmallowGeo;
            break;
          case 'jellybean':
            geometry = jellybeanGeo;
            break;
          case 'star':
            geometry = starGeo;
            break;
          case 'bubble':
          default:
            geometry = bubbleGeo;
            break;
        }

        const isBubble = candy.type === 'bubble';

        return (
          <mesh
            key={idx}
            ref={(el) => {
              meshRefs.current[idx] = el;
            }}
            geometry={geometry}
            position={candy.position}
            rotation={candy.rotation}
            scale={candy.scale}
            castShadow
            receiveShadow
          >
            {isBubble ? (
              // Glossy glass candy bubbles
              <meshPhysicalMaterial
                color={candy.color}
                roughness={0.05}
                transmission={0.9}
                thickness={1.5}
                ior={1.3}
                clearcoat={1.0}
                clearcoatRoughness={0.1}
              />
            ) : (
              // Semi-matte fluffy candy/marshmallow look
              <meshPhysicalMaterial
                color={candy.color}
                roughness={0.4}
                clearcoat={0.3}
                clearcoatRoughness={0.2}
                transmission={0.1}
                thickness={0.2}
              />
            )}
          </mesh>
        );
      })}
    </group>
  );
});
