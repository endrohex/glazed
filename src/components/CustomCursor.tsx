import React, { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  angle: number;
  spin: number;
}

const CANDY_COLORS = [
  '#ff6b8b', // Strawberry Pink
  '#74c0fc', // Cotton Candy Blue
  '#8ce99a', // Mint Green
  '#ffe066', // Lemon Yellow
  '#ffd8a8', // Soft Peach
  '#d0bfff', // Lavender
];

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const mousePos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const lastMousePos = useRef({ x: 0, y: 0 });
  const particles = useRef<Particle[]>([]);

  useEffect(() => {
    // Hidden on touch devices
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    setIsVisible(true);

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      // Spawn trail particles if mouse moved enough
      const dx = mousePos.current.x - lastMousePos.current.x;
      const dy = mousePos.current.y - lastMousePos.current.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 5 && canvasRef.current) {
        const count = Math.min(Math.floor(dist / 6), 3);
        for (let i = 0; i < count; i++) {
          const color = CANDY_COLORS[Math.floor(Math.random() * CANDY_COLORS.length)];
          particles.current.push({
            x: mousePos.current.x + (Math.random() - 0.5) * 8,
            y: mousePos.current.y + (Math.random() - 0.5) * 8,
            vx: (Math.random() - 0.5) * 1.5 - dx * 0.05,
            vy: (Math.random() - 0.5) * 1.5 - dy * 0.05 - 0.2, // Drift slightly upwards
            size: Math.random() * 6 + 3,
            color,
            alpha: 0.9,
            decay: Math.random() * 0.015 + 0.01,
            angle: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.05,
          });
        }
        lastMousePos.current = { x: mousePos.current.x, y: mousePos.current.y };
      }
    };

    const onMouseDown = () => {
      setIsClicked(true);
      // Spawn extra particles on click
      for (let i = 0; i < 15; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 3 + 1;
        const color = CANDY_COLORS[Math.floor(Math.random() * CANDY_COLORS.length)];
        particles.current.push({
          x: mousePos.current.x,
          y: mousePos.current.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 5 + 2,
          color,
          alpha: 1.0,
          decay: Math.random() * 0.02 + 0.02,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.1,
        });
      }
    };

    const onMouseUp = () => setIsClicked(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    // Track Hover states for links/buttons
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.getAttribute('role') === 'button' ||
        target.classList.contains('interactive')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mouseover', handleMouseOver);

    // Canvas render loop
    let animFrameId: number;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');

    const resizeCanvas = () => {
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize ring position to mouse position immediately to avoid lag on entry
    ringPos.current = { x: mousePos.current.x, y: mousePos.current.y };

    const tick = () => {
      // 1. Move HTML cursors via direct DOM styles for reliable GPU translations
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0) translate(-50%, -50%)`;
      }
      
      if (ringRef.current) {
        // Damping spring simulation
        const dx = mousePos.current.x - ringPos.current.x;
        const dy = mousePos.current.y - ringPos.current.y;
        ringPos.current.x += dx * 0.15;
        ringPos.current.y += dy * 0.15;
        
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      // 2. Draw canvas particles
      if (canvas && ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = particles.current.length - 1; i >= 0; i--) {
          const p = particles.current[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.98;
          p.vy *= 0.98;
          p.alpha -= p.decay;
          p.angle += p.spin;

          if (p.alpha <= 0) {
            particles.current.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.fillStyle = p.color;

          ctx.beginPath();
          if (p.size > 5.5) {
            // Star particle
            const spikes = 4;
            const outerRadius = p.size;
            const innerRadius = p.size * 0.4;
            let rot = (Math.PI / 2) * 3;
            let cx = 0, cy = 0;
            const step = Math.PI / spikes;

            ctx.moveTo(0, -outerRadius);
            for (let j = 0; j < spikes; j++) {
              cx = Math.cos(rot) * outerRadius;
              cy = Math.sin(rot) * outerRadius;
              ctx.lineTo(cx, cy);
              rot += step;

              cx = Math.cos(rot) * innerRadius;
              cy = Math.sin(rot) * innerRadius;
              ctx.lineTo(cx, cy);
              rot += step;
            }
            ctx.lineTo(0, -outerRadius);
            ctx.closePath();
            ctx.fill();
          } else {
            // Circle/Bubble particle
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
            // Shiny glint
            ctx.fillStyle = '#ffffff';
            ctx.globalAlpha = p.alpha * 0.6;
            ctx.beginPath();
            ctx.arc(-p.size * 0.3, -p.size * 0.3, p.size * 0.25, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      animFrameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animFrameId);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 9998,
        }}
      />
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '10px',
          height: '10px',
          backgroundColor: isHovered ? 'var(--strawberry)' : 'var(--chocolate)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 10000,
          transition: 'background-color 0.2s, width 0.2s, height 0.2s',
          transform: 'translate3d(0, 0, 0) translate(-50%, -50%)',
          ...(isHovered && { width: '6px', height: '6px' }),
        }}
      />
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '40px',
          height: '40px',
          border: `2px solid ${isHovered ? 'var(--strawberry)' : 'var(--chocolate)'}`,
          backgroundColor: isHovered ? 'rgba(255, 107, 139, 0.15)' : 'transparent',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          transition: 'width 0.3s, height 0.3s, border-color 0.3s, background-color 0.3s',
          transform: 'translate3d(0, 0, 0) translate(-50%, -50%)',
          ...(isHovered && {
            width: '64px',
            height: '64px',
            borderColor: 'var(--strawberry)',
          }),
          ...(isClicked && {
            width: '32px',
            height: '32px',
          }),
        }}
      />
    </>
  );
};
