import * as THREE from 'three';

export interface MeltUniforms {
  uMeltProgress: { value: number };
  uTime: { value: number };
}

export const createMeltMaterial = (
  color: string,
  roughness: number = 0.5,
  metalness: number = 0.1,
  clearcoat: number = 0.5,
  clearcoatRoughness: number = 0.3
) => {
  const uniforms: MeltUniforms = {
    uMeltProgress: { value: 0.0 },
    uTime: { value: 0.0 },
  };

  const material = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(color),
    roughness,
    metalness,
    clearcoat,
    clearcoatRoughness,
    transmission: 0.1, // Gives a slight subsurface translucent look
    thickness: 0.5,
  });

  material.onBeforeCompile = (shader) => {
    // Expose uniforms
    shader.uniforms.uMeltProgress = uniforms.uMeltProgress;
    shader.uniforms.uTime = uniforms.uTime;

    // Inject uniform declarations at the top of vertex shader
    shader.vertexShader = `
      uniform float uMeltProgress;
      uniform float uTime;
    \n` + shader.vertexShader;

    // Patch the vertex shader to displace positions
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `
      #include <begin_vertex>
      
      if (uMeltProgress > 0.0) {
        // We calculate height relative to local center
        // Vertices at the top (y > 0) melt and sag down more
        float heightFactor = clamp((transformed.y + 0.8) / 1.6, 0.0, 1.0);
        
        // Basic downward sag
        float sag = uMeltProgress * 1.5 * heightFactor;
        
        // Simplex/sine noise waves for dripping folds
        // Uses world-like coordinates to make drips lock in space
        float noise = sin(transformed.x * 8.0 + uTime * 1.5) * 
                      cos(transformed.z * 8.0 + uTime * 1.0) * 
                      sin(transformed.y * 4.0) * 0.15;
                      
        // Combine sag and drip noise
        transformed.y -= sag * (1.0 + noise * 0.4);
        
        // Bulging effect in X and Z as the material compresses downwards
        // Radial distance from center
        float radialFactor = length(transformed.xz);
        if (radialFactor > 0.01) {
          // As it melts down, lower sections swell outwards
          float swell = sin(heightFactor * 3.14159265) * 0.6 * uMeltProgress;
          transformed.x += (transformed.x / radialFactor) * swell * (1.0 + noise * 0.2);
          transformed.z += (transformed.z / radialFactor) * swell * (1.0 + noise * 0.2);
        }
      }
      `
    );
  };

  // Attach reference to uniforms directly to the material so they can be animated
  (material as any).customUniforms = uniforms;

  return material;
};
