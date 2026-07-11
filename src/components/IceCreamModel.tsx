import React, { useRef, useEffect, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface IceCreamModelProps {
  meltProgress: number;
  isBuilderMode?: boolean;
  builderScoops?: string[]; // bgColor hex strings from FlavorBuilder
  showCherry?: boolean;
  showSprinkles?: boolean;
}

const SPRINKLE_COLORS = ['#ff6b8b', '#74c0fc', '#ffe066', '#d0bfff', '#8ce99a', '#ffffff'];

// Map FlavorBuilder bgColors → actual ice cream scoop render colors
const BG_TO_SCOOP_COLOR: Record<string, string> = {
  '#fffcf0': '#f5e6c8',  // Vanilla → warm cream
  '#ffecf1': '#ffb3c6',  // Strawberry → candy pink
  '#ede9fe': '#c4b5fd',  // Lavender → soft purple
  '#ecfdf5': '#6ee7b7',  // Mint → mint green
  '#4d382b': '#6b3a2a',  // Chocolate → rich brown (NOT black)
  '#fce7f3': '#f9a8d4',  // Bubblegum → bubblegum rose
};

function getScoopColor(bgColor: string): string {
  return BG_TO_SCOOP_COLOR[bgColor] ?? '#f5e6c8';
}

export const IceCreamModel: React.FC<IceCreamModelProps> = ({
  meltProgress,
  isBuilderMode = false,
  builderScoops = ['#ffecf1', '#fffcf0', '#4d382b'],
  showCherry = false,
  showSprinkles = false,
}) => {
  const { scene: rawScene } = useGLTF('/assets/ice_cream.glb');
  // Clone the scene so each mount gets its own independent graph
  const scene = useMemo(() => rawScene.clone(true), [rawScene]);

  const modelRef = useRef<THREE.Group>(null);
  const orbitRef = useRef(0);
  const prevModeRef = useRef(isBuilderMode);

  // Stable uniform refs — updated every frame without causing re-renders
  const uMeltProgress = useRef({ value: 0.0 });
  const uTime        = useRef({ value: 0.0 });

  // Physical material cache for builder mode
  const physCache = useRef<Record<string, THREE.MeshPhysicalMaterial>>({});
  const getBuilderMat = (bgColor: string): THREE.MeshPhysicalMaterial => {
    const scoopColor = getScoopColor(bgColor);
    if (!physCache.current[scoopColor]) {
      physCache.current[scoopColor] = new THREE.MeshPhysicalMaterial({
        color:               new THREE.Color(scoopColor),
        roughness:           0.12,
        metalness:           0.0,
        clearcoat:           1.0,
        clearcoatRoughness:  0.08,
        transmission:        0.08,
        thickness:           0.3,
      });
    }
    return physCache.current[scoopColor];
  };

  // ── Collect, classify and sort meshes after clone ─────────────────────
  const { scoopMeshes } = useMemo(() => {
    const scoops: THREE.Mesh[] = [];
    const cones: THREE.Mesh[]  = [];
    const all:   THREE.Mesh[]  = [];

    scene.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      child.castShadow    = true;
      child.receiveShadow = true;
      all.push(child);

      const n = child.name.toLowerCase();
      // Cone/waffle/holder = the base structure
      const isCone =
        n.includes('cone') ||
        n.includes('waffle') ||
        n.includes('holder') ||
        n.includes('stick') ||
        n.includes('base');

      // Scoop = ice cream scoop mesh (not cone)
      const isScoop =
        !isCone &&
        (n.includes('cream') || n.includes('ice') || n.includes('scoop') || n.includes('ball') || n.includes('sphere'));

      if (isScoop) {
        child.geometry.computeBoundingBox();
        scoops.push(child);
      } else if (isCone) {
        cones.push(child);
      } else {
        // Unknown mesh — check by geometry size; if tall/thin it's likely a scoop
        child.geometry.computeBoundingBox();
        const box = child.geometry.boundingBox!;
        const h = box.max.y - box.min.y;
        const w = Math.max(box.max.x - box.min.x, box.max.z - box.min.z);
        if (h > 0.1 && w > 0.1) {
          // Treat as scoop if it has reasonable dimensions
          scoops.push(child);
        }
      }
    });

    // If we found no scoops at all but have meshes, treat everything non-cone as scoop
    const finalScoops = scoops.length > 0 ? scoops : all.filter(m => !cones.includes(m));

    // Sort by vertical center (lowest Y = bottom scoop)
    finalScoops.sort((a, b) => {
      const ca = new THREE.Vector3();
      const cb = new THREE.Vector3();
      (a.geometry.boundingBox ?? new THREE.Box3().setFromObject(a)).getCenter(ca);
      (b.geometry.boundingBox ?? new THREE.Box3().setFromObject(b)).getCenter(cb);
      return ca.y - cb.y;
    });

    // Enhance cone materials
    cones.forEach((mesh) => {
      const mat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
      if (mat instanceof THREE.MeshStandardMaterial) {
        mat.roughness = 0.8;
        mat.metalness = 0.03;
        if (!mat.map) mat.color.set('#d99b52');
      }
    });

    return { scoopMeshes: finalScoops, coneMeshes: cones, allMeshes: all };
  }, [scene]);

  // Stash original materials to restore when leaving builder mode
  const originalMaterials = useMemo(() => {
    return scoopMeshes.map((m) =>
      Array.isArray(m.material)
        ? (m.material as THREE.Material[]).map(mat => mat.clone())
        : (m.material as THREE.Material).clone()
    );
  }, [scoopMeshes]);

  // ── Patch melt shader onto original scoop materials (once) ────────────
  useEffect(() => {
    scoopMeshes.forEach((mesh) => {
      const mats = Array.isArray(mesh.material)
        ? (mesh.material as THREE.Material[])
        : [mesh.material as THREE.Material];

      mats.forEach((mat) => {
        if ((mat as any)._meltPatched) return;
        (mat as any)._meltPatched = true;

        const uMelt = uMeltProgress.current;
        const uT    = uTime.current;

        mat.onBeforeCompile = (shader) => {
          shader.uniforms.uMeltProgress = uMelt;
          shader.uniforms.uTime         = uT;
          shader.vertexShader =
            `uniform float uMeltProgress;\nuniform float uTime;\n` +
            shader.vertexShader;
          shader.vertexShader = shader.vertexShader.replace(
            '#include <begin_vertex>',
            `#include <begin_vertex>
            if (uMeltProgress > 0.001) {
              float hf  = clamp((transformed.y + 0.8) / 1.6, 0.0, 1.0);
              float sag = uMeltProgress * 1.4 * hf;
              float nx  = sin(transformed.x * 7.0 + uTime * 1.4) *
                          cos(transformed.z * 7.0 + uTime * 0.9) *
                          sin(transformed.y * 3.5) * 0.12;
              transformed.y -= sag * (1.0 + nx * 0.35);
              float r = length(transformed.xz);
              if (r > 0.01) {
                float sw = sin(hf * 3.14159) * 0.55 * uMeltProgress;
                transformed.x += (transformed.x / r) * sw * (1.0 + nx * 0.18);
                transformed.z += (transformed.z / r) * sw * (1.0 + nx * 0.18);
              }
            }`
          );
        };
      });
    });
  }, [scoopMeshes]);

  // ── Switch between builder and story materials ────────────────────────
  useEffect(() => {
    prevModeRef.current = isBuilderMode;

    if (isBuilderMode) {
      // Builder mode: group scoops into slots (every ~2 submeshes = 1 visual scoop)
      // Use a simple approach: divide sorted scoops evenly into builderScoops.length slots
      const total = scoopMeshes.length;
      const slots = builderScoops.length;

      scoopMeshes.forEach((mesh, idx) => {
        // Map mesh index to scoop slot
        const slot = Math.min(Math.floor((idx / total) * slots), slots - 1);
        mesh.visible  = true;
        mesh.material = getBuilderMat(builderScoops[slot]);
      });
    } else {
      // Story mode: restore cloned original materials and re-mark for shader patch
      scoopMeshes.forEach((mesh, idx) => {
        mesh.visible = true;
        const orig = originalMaterials[idx];
        if (orig) {
          if (Array.isArray(orig)) {
            mesh.material = orig.map(m => { m.needsUpdate = true; return m; });
          } else {
            (orig as THREE.Material).needsUpdate = true;
            mesh.material = orig as THREE.Material;
          }
        }
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isBuilderMode, builderScoops, scoopMeshes]);

  // ── Sprinkle data (stable random layout) ─────────────────────────────
  const sprinkles = useMemo(() =>
    Array.from({ length: 36 }, () => {
      const theta  = Math.random() * Math.PI * 2;
      const phi    = Math.random() * (Math.PI / 2);
      const r      = 0.44;
      return {
        position: new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.cos(phi) * 0.88,
          r * Math.sin(phi) * Math.sin(theta)
        ),
        rotation: new THREE.Euler(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI
        ),
        color:  SPRINKLE_COLORS[Math.floor(Math.random() * SPRINKLE_COLORS.length)],
        scaleZ: 0.055 + Math.random() * 0.03,
      };
    }),
  []);

  const topScoopHeight = useMemo(() => {
    if (builderScoops.length === 1) return 0.25;
    if (builderScoops.length === 2) return 0.76;
    return 1.28;
  }, [builderScoops.length]);

  // ── Per-frame update ──────────────────────────────────────────────────
  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Update melt shader uniforms directly (zero React overhead)
    uMeltProgress.current.value = isBuilderMode ? 0.0 : meltProgress;
    uTime.current.value         = t;

    if (!modelRef.current) return;

    // Gentle breathing bob
    const bob = Math.sin(t * 1.4) * 0.045;
    modelRef.current.position.y = isBuilderMode
      ? bob - 0.25
      : bob - meltProgress * 0.72;

    // Scale squeeze on melt
    const s = isBuilderMode ? 1.0 : Math.max(0.72, 1.0 - meltProgress * 0.26);
    modelRef.current.scale.setScalar(s);

    // Bounded slow orbit (accumulates, resets cleanly at 2π)
    orbitRef.current = (orbitRef.current + 0.00022) % (Math.PI * 2);

    // Mouse-follow tilt
    const tRotY = state.pointer.x * 0.38 + orbitRef.current;
    const tRotX = -state.pointer.y * 0.18; // negative = tilt toward pointer

    modelRef.current.rotation.y = THREE.MathUtils.lerp(
      modelRef.current.rotation.y, tRotY, 0.055
    );
    modelRef.current.rotation.x = THREE.MathUtils.lerp(
      modelRef.current.rotation.x, tRotX, 0.055
    );
  });

  return (
    <group ref={modelRef} dispose={null} position={[0, -0.55, 0]}>
      <primitive object={scene} />

      {isBuilderMode && builderScoops.length > 0 && (
        <group position={[0, topScoopHeight, 0]}>
          {showCherry && (
            <group position={[0, 0.44, 0]}>
              <mesh castShadow>
                <sphereGeometry args={[0.14, 16, 16]} />
                <meshPhysicalMaterial color="#d90429" roughness={0.04} clearcoat={1} clearcoatRoughness={0.04} />
              </mesh>
              <mesh position={[0.04, 0.17, 0]} rotation={[0, 0, -0.28]} castShadow>
                <cylinderGeometry args={[0.011, 0.011, 0.22, 8]} />
                <meshStandardMaterial color="#3d2b1a" roughness={0.85} />
              </mesh>
            </group>
          )}
          {showSprinkles &&
            sprinkles.map((sp, i) => (
              <mesh
                key={i}
                position={sp.position}
                rotation={sp.rotation}
                scale={[0.019, 0.019, sp.scaleZ]}
                castShadow
              >
                <cylinderGeometry args={[1, 1, 1, 8]} />
                <meshPhysicalMaterial color={sp.color} roughness={0.18} clearcoat={0.6} />
              </mesh>
            ))
          }
        </group>
      )}
    </group>
  );
};

useGLTF.preload('/assets/ice_cream.glb');
