import React, { useState } from 'react';

// Optimized ShinyText component
// Creates a shimmer sweep across text using pure CSS keyframe animations,
// eliminating the CPU overhead of Javascript requestAnimationFrame ticks.

interface ShinyTextProps {
  text: string;
  color?: string;
  shineColor?: string;
  speed?: number;
  className?: string;
  style?: React.CSSProperties;
  disabled?: boolean;
}

export const ShinyText: React.FC<ShinyTextProps> = React.memo(({
  text,
  color = 'var(--text-primary)',
  shineColor = 'rgba(255,255,255,0.85)',
  speed = 3,
  className = '',
  style = {},
  disabled = false,
}) => {
  const [hover, setHover] = useState(false);

  // Stop animation on hover or when disabled
  const isAnimated = !disabled && !hover;

  return (
    <span
      className={className}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-block',
        position: 'relative',
        color,
        backgroundImage: `linear-gradient(
          110deg,
          ${color} 20%,
          ${shineColor} 40%,
          ${color} 60%
        )`,
        backgroundSize: '250% 100%',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        animation: isAnimated ? `shinySwipe ${speed}s linear infinite` : 'none',
        ...style,
      }}
    >
      {text}
    </span>
  );
});
