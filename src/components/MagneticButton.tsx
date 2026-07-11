import React, { useRef, useState } from 'react';
import { motion, useSpring } from 'motion/react';

// Adapted from ReactBits.dev magnetic button pattern
// Moves button content toward the cursor with a spring-physics magnetic effect

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  strength?: number;
  style?: React.CSSProperties;
  className?: string;
  id?: string;
}

const SPRING_CONFIG = { damping: 15, stiffness: 180, mass: 0.8 };

export const MagneticButton: React.FC<MagneticButtonProps> = React.memo(({
  children,
  onClick,
  strength = 0.35,
  style = {},
  className = '',
  id,
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useSpring(0, SPRING_CONFIG);
  const y = useSpring(0, SPRING_CONFIG);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * strength);
    y.set((e.clientY - cy) * strength);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      id={id}
      className={className}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        x,
        y,
        scale: isHovered ? 1.06 : 1,
        border: 'none',
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      transition={{ scale: { type: 'spring', stiffness: 400, damping: 20 } }}
    >
      {children}
    </motion.button>
  );
});
