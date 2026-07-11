import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import { EffectComposer, Bloom, DepthOfField, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import * as THREE from 'three';

interface CanvasViewProps {
  children: React.ReactNode;
  performanceSettings?: boolean;
}

export const CanvasView: React.FC<CanvasViewProps> = ({ children }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    >
      {/* High-performance CSS Vignette overlay for mobile */}
      {isMobile && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background: 'radial-gradient(circle, transparent 45%, rgba(0,0,0,0.18) 100%)',
            zIndex: 2,
          }}
        />
      )}
      <Canvas
        shadows
        dpr={[1, 1.3]} // Adaptive DPR for performance, max 1.3 on mobile
        camera={{ position: [0, 0, 4.5], fov: 45, near: 0.1, far: 25 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
        }}
        style={{ pointerEvents: 'auto' }}
      >
        {/* Soft Ambient Light */}
        <ambientLight intensity={1.8} color="#fff5f5" />

        {/* Key Light (Warm, Pastel Pink) */}
        <directionalLight
          position={[5, 8, 4]}
          intensity={3.2}
          color="#ffb7c5"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-far={20}
          shadow-camera-left={-3}
          shadow-camera-right={3}
          shadow-camera-top={3}
          shadow-camera-bottom={-3}
          shadow-bias={-0.0005}
        />

        {/* Fill Light (Cool Cotton Candy Blue) */}
        <directionalLight
          position={[-5, -2, 2]}
          intensity={1.5}
          color="#74c0fc"
        />

        {/* Rim Light (Highlights glossiness from behind/top) */}
        <pointLight
          position={[-2, 6, -4]}
          intensity={4.0}
          distance={15}
          color="#ffd8a8"
        />

        <Suspense fallback={null}>
          {/* Environment provides realistic HDR reflections */}
          <Environment preset="sunset" />
          
          {children}

          {/* Post Processing Effects — disabled on mobile/tablet to boost FPS */}
          {!isMobile && (
            <EffectComposer enableNormalPass={false} multisampling={0}>
              <DepthOfField
                focusDistance={0.038} // focusing on z=0 model
                focalLength={0.14}
                bokehScale={3.0} // slightly reduced for performance
              />
              <Bloom
                luminanceThreshold={0.6} // raised to filter out dimmer elements
                luminanceSmoothing={0.7}
                intensity={0.4}
                mipmapBlur
              />
              <ChromaticAberration
                offset={new THREE.Vector2(0.0008, 0.0008)}
              />
              <Vignette
                offset={0.15}
                darkness={0.8}
              />
            </EffectComposer>
          )}
        </Suspense>
      </Canvas>
    </div>
  );
};
