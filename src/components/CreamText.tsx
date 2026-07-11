import React, { useRef, useMemo } from 'react';
import { Text3D, Center } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CreamTextProps {
  meltProgressRef: React.RefObject<number>;
}

export const CreamText: React.FC<CreamTextProps> = React.memo(({ meltProgressRef }) => {
  const textRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.MeshPhysicalMaterial>(null);

  // Custom uniforms for the glossy cream text shader
  const uniforms = useMemo(() => {
    return {
      uTime: { value: 0.0 },
      uEmergence: { value: 0.0 }, // 0 to 1 as text rises
    };
  }, []);

  // Set up the onBeforeCompile shader patch
  const onBeforeCompile = (shader: any) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uEmergence = uniforms.uEmergence;

    // Vertex Shader: Pass local position
    shader.vertexShader = `
      varying vec3 vLocalPosition;
    ` + shader.vertexShader;

    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `
      #include <begin_vertex>
      vLocalPosition = vec3(position);
      `
    );

    // Fragment Shader: Add sliding glossy caramel highlight sweep and slight vertical wave
    shader.fragmentShader = `
      varying vec3 vLocalPosition;
      uniform float uTime;
      uniform float uEmergence;
    ` + shader.fragmentShader;

    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <dithering_fragment>',
      `
      #include <dithering_fragment>
      
      // Traveling gloss sweep
      // Travels from left to right (-4.0 to 4.0 in local X coordinate)
      float sweepSpeed = 1.2;
      float sweepPos = mod(uTime * sweepSpeed, 10.0) - 5.0; 
      float sweepWidth = 0.7;
      
      // Compute glossy reflection mask
      float highlight = smoothstep(sweepPos - sweepWidth, sweepPos, vLocalPosition.x) * 
                        smoothstep(sweepPos + sweepWidth, sweepPos, vLocalPosition.x);
                        
      // Add a creamy gloss color overlay (golden caramel shimmer)
      vec3 glossColor = vec3(1.0, 0.85, 0.65) * 0.65;
      gl_FragColor.rgb += glossColor * highlight * uEmergence;
      `
    );
  };

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    uniforms.uTime.value = time;

    const meltProgress = meltProgressRef.current ?? 0;
    // Text emerges when meltProgress is > 0.55
    // Map meltProgress [0.55, 1.0] -> emergence [0.0, 1.0]
    const emergence = THREE.MathUtils.clamp(
      (meltProgress - 0.55) / 0.45,
      0,
      1
    );
    uniforms.uEmergence.value = emergence;

    if (textRef.current) {
      // 1. Move text upwards as it emerges
      // At 0 progress, it is hidden below the cone (y = -3.0). At 1.0 progress, it rises to center (y = 0.3)
      const targetY = -2.5 + emergence * 2.8;
      textRef.current.position.y = THREE.MathUtils.lerp(textRef.current.position.y, targetY, 0.1);

      // 2. Swelling/inflating scaling effect
      // At emergence = 0, scale is tiny. It pops up with a springy ease
      const scaleVal = emergence === 0 ? 0.001 : 0.8 + Math.sin(emergence * Math.PI * 0.5) * 0.4;
      textRef.current.scale.set(scaleVal, scaleVal, scaleVal);

      // 3. Gentle breathing rotation
      textRef.current.rotation.y = Math.sin(time * 0.8) * 0.08 + state.pointer.x * 0.15;
      textRef.current.rotation.x = Math.cos(time * 0.6) * 0.05 + state.pointer.y * 0.1;
    }
  });

  return (
    <group ref={textRef} position={[0, -2.5, 0.5]} scale={[0.001, 0.001, 0.001]}>
      <Center>
        {/* We use a bold sans-serif font from jsDelivr */}
        <Text3D
          font="https://cdn.jsdelivr.net/npm/three@0.160.0/examples/fonts/droid/droid_sans_bold.typeface.json"
          size={0.65}
          height={0.25}
          curveSegments={12} // Optimized from 24 to 12
          bevelEnabled
          bevelThickness={0.06}
          bevelSize={0.04}
          bevelOffset={0}
          bevelSegments={4} // Optimized from 8 to 4
          castShadow
          receiveShadow
        >
          ICE CREAM
          {/* Thick, shiny, creamy vanilla material */}
          <meshPhysicalMaterial
            ref={materialRef}
            color="#fffcf0" // Rich creamy off-white
            roughness={0.08}
            metalness={0.02}
            clearcoat={1.0}
            clearcoatRoughness={0.05}
            transmission={0.15}
            thickness={0.3}
            onBeforeCompile={onBeforeCompile}
          />
        </Text3D>
      </Center>
    </group>
  );
});
