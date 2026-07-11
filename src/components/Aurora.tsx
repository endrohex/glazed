import React, { useEffect, useRef } from 'react';
import { Renderer, Program, Mesh, Triangle } from 'ogl';

// Candy-flavored Aurora WebGL background — adapted from ReactBits.dev Aurora component
// Uses OGL (tiny WebGL library) to render a smooth noise-based gradient on canvas

interface AuroraProps {
  colorStops?: string[];
  amplitude?: number;
  speed?: number;
  blend?: number;
}

function hexToRgb(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  return [r, g, b];
}

const VERT = `#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAG = `#version 300 es
precision highp float;
out vec4 fragColor;
uniform float uTime;
uniform float uAmplitude;
uniform vec3 uColorStops[3];
uniform vec2 uResolution;
uniform float uBlend;

// Modulo 289 without divide
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

// Simplex noise 2D
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy) );
  vec2 x0 = v -   i + dot(i, C.xx) ;
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0) )
    + i.x + vec3(0.0, i1.x, 1.0) );
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m ;
  m = m*m ;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 a0 = x - floor(x + 0.5);
  vec3 g = sin(x * 6.28318530718);
  m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
  vec3 v1 = vec3(0.0);
  v1.x = a0.x  * x0.x  + g.x  * x0.y;
  v1.yz = a0.yz * x12.xz + g.yz * x12.yw;
  return 130.0 * dot(m, v1);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  
  // Create flowing aurora coordinate distortion
  float n1 = snoise(uv * 1.5 + vec2(0.0, uTime * 0.1));
  float n2 = snoise(uv * 2.5 - vec2(uTime * 0.08, 0.0));
  
  float dist = n1 * 0.4 + n2 * 0.2;
  float factor = clamp((uv.y + dist * uAmplitude - 0.15) / 0.7, 0.0, 1.0);
  
  // Blend colors
  vec3 c1 = uColorStops[0];
  vec3 c2 = uColorStops[1];
  vec3 c3 = uColorStops[2];
  
  vec3 col;
  if (factor < 0.5) {
    col = mix(c3, c1, factor * 2.0);
  } else {
    col = mix(c1, c2, (factor - 0.5) * 2.0);
  }
  
  // Vignette softness at edges
  float vignette = 1.0 - smoothstep(0.5, 1.5, length((uv - 0.5) * 1.8));
  col = mix(vec3(1.0), col, clamp(vignette + 0.3, 0.0, 1.0));
  
  float alpha = mix(0.0, uBlend, vignette * 0.85);
  fragColor = vec4(col, alpha);
}
`;

export const Aurora: React.FC<AuroraProps> = React.memo(({
  colorStops = ['#ffaec9', '#d0bfff', '#74c0fc'],
  amplitude = 1.2,
  speed = 0.5,
  blend = 0.7,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<Renderer | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderer = new Renderer({ alpha: true, premultipliedAlpha: false });
    rendererRef.current = renderer;
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    container.appendChild(gl.canvas);

    const c0 = hexToRgb(colorStops[0] || '#ffaec9');
    const c1 = hexToRgb(colorStops[1] || '#d0bfff');
    const c2 = hexToRgb(colorStops[2] || '#74c0fc');

    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex: VERT,
      fragment: FRAG,
      uniforms: {
        uTime: { value: 0 },
        uAmplitude: { value: amplitude },
        uColorStops: { value: [c0, c1, c2] },
        uResolution: { value: [container.offsetWidth, container.offsetHeight] },
        uBlend: { value: blend },
      },
    });

    const mesh = new Mesh(gl, { geometry, program });

    const resize = () => {
      renderer.setSize(container.offsetWidth, container.offsetHeight);
      program.uniforms.uResolution.value = [container.offsetWidth, container.offsetHeight];
    };

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();

    let isVisible = false;
    let animFrameId = 0;
    let accumulatedTime = 0;
    let lastTime = performance.now();

    const animate = () => {
      const now = performance.now();
      const delta = (now - lastTime) * 0.001 * speed;
      lastTime = now;
      accumulatedTime += delta;

      program.uniforms.uTime.value = accumulatedTime;
      renderer.render({ scene: mesh });
      animFrameId = requestAnimationFrame(animate);
    };

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!isVisible) {
          isVisible = true;
          lastTime = performance.now();
          animFrameId = requestAnimationFrame(animate);
        }
      } else {
        if (isVisible) {
          isVisible = false;
          cancelAnimationFrame(animFrameId);
        }
      }
    }, { threshold: 0.01 });

    io.observe(container);

    return () => {
      if (isVisible) {
        cancelAnimationFrame(animFrameId);
      }
      io.disconnect();
      ro.disconnect();
      if (container.contains(gl.canvas)) container.removeChild(gl.canvas);
      renderer.gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [colorStops, amplitude, speed, blend]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        borderRadius: 'inherit',
        pointerEvents: 'none',
      }}
    />
  );
});
