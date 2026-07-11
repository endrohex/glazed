import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface IceCreamPreview2DProps {
  builderScoops: string[];
  showCherry: boolean;
  showSprinkles: boolean;
  containerType: 'cone' | 'cup';
  activeScoopIdx: number;
  setActiveScoopIdx: (idx: number) => void;
}

const FLAVOR_DETAILS: Record<string, {
  name: string;
  gradStart: string;
  gradEnd: string;
  shadow: string;
  highlight: string;
  textureType: 'none' | 'specks' | 'chips' | 'swirls' | 'lavender';
  textureColor?: string;
  secondaryTextureColor?: string;
}> = {
  '#fffcf0': { // Madagascar Vanilla
    name: 'Vanilla',
    gradStart: '#ffffff',
    gradEnd: '#fbf5e6',
    shadow: '#e5d7be',
    highlight: '#ffffff',
    textureType: 'specks',
    textureColor: '#5c4a3c',
  },
  '#ffecf1': { // Sun Strawberry
    name: 'Strawberry',
    gradStart: '#fff0f3',
    gradEnd: '#ffa3b8',
    shadow: '#e07690',
    highlight: '#fff5f7',
    textureType: 'swirls',
    textureColor: '#ff6b8b',
  },
  '#ede9fe': { // Wild Lavender
    name: 'Lavender',
    gradStart: '#f3f0ff',
    gradEnd: '#c0aeff',
    shadow: '#9d84f5',
    highlight: '#faf8ff',
    textureType: 'lavender',
    textureColor: '#7c3aed',
    secondaryTextureColor: '#ffffff',
  },
  '#ecfdf5': { // Cool Mint Cream
    name: 'Mint',
    gradStart: '#f0fdf4',
    gradEnd: '#86efac',
    shadow: '#53d78c',
    highlight: '#f6fffb',
    textureType: 'chips',
    textureColor: '#3d2b1a',
  },
  '#4d382b': { // Belgian Chocolate
    name: 'Chocolate',
    gradStart: '#7c543e',
    gradEnd: '#3d2516',
    shadow: '#2a170c',
    highlight: '#9c6f54',
    textureType: 'none',
  },
  '#fce7f3': { // Bubblegum Dream
    name: 'Bubblegum',
    gradStart: '#fdf2f8',
    gradEnd: '#f472b6',
    shadow: '#db2777',
    highlight: '#fff1f8',
    textureType: 'swirls',
    textureColor: '#60a5fa',
    secondaryTextureColor: '#ec4899',
  },
};

const SPRINKLE_POSITIONS = [
  { dx: -42, dy: -35, angle: 25, color: '#ff6b8b' },
  { dx: -20, dy: -52, angle: -15, color: '#ffe066' },
  { dx: 12, dy: -55, angle: 45, color: '#74c0fc' },
  { dx: 38, dy: -38, angle: -30, color: '#8ce99a' },
  { dx: -28, dy: -18, angle: 60, color: '#d0bfff' },
  { dx: 2, dy: -32, angle: -45, color: '#ff8787' },
  { dx: 26, dy: -22, angle: 15, color: '#ffffff' },
  { dx: -8, dy: -12, angle: 30, color: '#ff6b8b' },
  { dx: 18, dy: -6, angle: -10, color: '#ffe066' },
];

const VANILLA_SPECKS = [
  { x: -30, y: -20 }, { x: -10, y: -40 }, { x: 20, y: -30 }, { x: 40, y: -10 },
  { x: -40, y: 10 }, { x: -15, y: 0 }, { x: 15, y: 10 }, { x: 35, y: 20 },
  { x: 0, y: 30 }, { x: -25, y: -10 }, { x: 25, y: -15 }, { x: -5, y: 15 }
];

const MINT_CHIPS = [
  { x: -35, y: -15, r: 15, w: 9, h: 7 },
  { x: -10, y: -38, r: 45, w: 10, h: 6 },
  { x: 22, y: -28, r: -20, w: 8, h: 8 },
  { x: 38, y: 2, r: 10, w: 9, h: 7 },
  { x: -22, y: 12, r: 60, w: 7, h: 10 },
  { x: 14, y: 8, r: 35, w: 8, h: 8 },
  { x: 0, y: -12, r: -45, w: 9, h: 6 },
  { x: -4, y: 28, r: 15, w: 8, h: 8 }
];

const LAVENDER_FLOWERS = [
  { x: -30, y: -20, r: 3 }, { x: -10, y: -35, r: 2.2 }, { x: 20, y: -30, r: 3.5 },
  { x: 35, y: -10, r: 2.8 }, { x: -38, y: 10, r: 2.5 }, { x: -15, y: 0, r: 3 },
  { x: 15, y: 12, r: 2.6 }, { x: 30, y: 18, r: 2.2 }, { x: 0, y: 22, r: 3.2 }
];

export const IceCreamPreview2D: React.FC<IceCreamPreview2DProps> = ({
  builderScoops,
  showCherry,
  showSprinkles,
  containerType,
  activeScoopIdx,
  setActiveScoopIdx,
}) => {

  const getScoopPath = (yBase: number) => {
    return `
      M 125,${yBase}
      A 75,75 0 0,1 275,${yBase}
      Q 285,${yBase + 8} 270,${yBase + 16}
      Q 255,${yBase + 24} 245,${yBase + 14}
      Q 230,${yBase + 28} 215,${yBase + 14}
      Q 200,${yBase + 32} 185,${yBase + 14}
      Q 170,${yBase + 26} 155,${yBase + 14}
      Q 140,${yBase + 24} 130,${yBase + 14}
      Q 115,${yBase + 8} 125,${yBase}
      Z
    `;
  };

  const totalScoops = builderScoops.length;
  // Cherry height matches the top of the top scoop.
  // Scoop 0: yBase = 260 -> top at 190.
  // Scoop 1: yBase = 190 -> top at 120.
  // Scoop 2: yBase = 120 -> top at 50.
  const topScoopYBase = 260 - (totalScoops - 1) * 70;
  const cherryY = topScoopYBase - 68;

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <svg
        viewBox="0 0 400 500"
        style={{
          width: '100%',
          height: '100%',
          maxHeight: '440px',
          filter: 'drop-shadow(0 15px 30px rgba(0,0,0,0.08))',
        }}
      >
        <defs>
          {/* Waffle Cone Pattern */}
          <pattern id="waffle-pattern" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="18" height="18" fill="none" />
            <path d="M 0,0 L 0,18 M 0,0 L 18,0" fill="none" stroke="#be7d31" strokeWidth="1.5" opacity="0.3" />
          </pattern>

          {/* Cone Gradient */}
          <linearGradient id="cone-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f5bb7a" />
            <stop offset="50%" stopColor="#dd994c" />
            <stop offset="100%" stopColor="#be7a2d" />
          </linearGradient>

          {/* Glass Cup Gradient */}
          <linearGradient id="glass-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="35%" stopColor="#e0f2fe" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#bae6fd" stopOpacity="0.3" />
          </linearGradient>

          {/* Cherry Gradient */}
          <radialGradient id="cherry-gradient" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ff5e7e" />
            <stop offset="40%" stopColor="#d90429" />
            <stop offset="100%" stopColor="#7a0010" />
          </radialGradient>

          {/* Dynamic Scoop Gradients */}
          {builderScoops.map((bgColor, idx) => {
            const details = FLAVOR_DETAILS[bgColor] || FLAVOR_DETAILS['#fffcf0'];
            return (
              <linearGradient key={`grad-${idx}`} id={`scoop-grad-${idx}`} x1="0%" y1="0%" x2="30%" y2="100%">
                <stop offset="0%" stopColor={details.highlight} />
                <stop offset="25%" stopColor={details.gradStart} />
                <stop offset="100%" stopColor={details.gradEnd} />
              </linearGradient>
            );
          })}
        </defs>

        {/* 1. BACK OF CUP (To layer scoop inside glass) */}
        {containerType === 'cup' && (
          <path
            d="M 120,270 C 120,350 155,375 190,375 L 190,440 L 145,445 L 145,460 L 255,460 L 255,445 L 210,440 L 210,375 C 245,375 280,350 280,270 Z"
            fill="rgba(255,255,255,0.06)"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1.5"
          />
        )}

        {/* 2. CONE BASE */}
        {containerType === 'cone' && (
          <g>
            {/* Main Cone Shape */}
            <path d="M 130,270 L 270,270 L 200,470 Z" fill="url(#cone-gradient)" />
            {/* Waffle Grid Overlay */}
            <path d="M 130,270 L 270,270 L 200,470 Z" fill="url(#waffle-pattern)" />
            {/* Cone Left Highlight */}
            <path d="M 130,270 L 200,470" stroke="rgba(255,255,255,0.25)" strokeWidth="4" fill="none" strokeLinecap="round" />
            {/* Cone Right Shadow */}
            <path d="M 270,270 L 200,470" stroke="rgba(0,0,0,0.15)" strokeWidth="4" fill="none" strokeLinecap="round" />
          </g>
        )}

        {/* 3. SCOOPS STACK (Rendered bottom to top) */}
        {builderScoops.map((bgColor, idx) => {
          const yBase = 260 - idx * 70;
          const details = FLAVOR_DETAILS[bgColor] || FLAVOR_DETAILS['#fffcf0'];
          const isSelected = activeScoopIdx === idx;

          return (
            <g key={idx}>
              {/* Clip path for scoop textures */}
              <clipPath id={`scoop-clip-${idx}`}>
                <path d={getScoopPath(yBase)} />
              </clipPath>

              {/* Main Scoop Body (Interactive) */}
              <motion.path
                d={getScoopPath(yBase)}
                fill={`url(#scoop-grad-${idx})`}
                style={{ cursor: 'pointer' }}
                onClick={() => setActiveScoopIdx(idx)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                animate={{
                  y: [20, 0],
                  scaleY: [0.8, 1],
                  opacity: [0, 1]
                }}
                transition={{
                  type: 'spring',
                  stiffness: 220,
                  damping: 14,
                  delay: idx * 0.08
                }}
              />

              {/* Texture & Highlights Clipped inside scoop */}
              <g clipPath={`url(#scoop-clip-${idx})`} style={{ pointerEvents: 'none' }}>
                {/* 3D Inner Shadow */}
                <path d={`M 125,${yBase + 10} A 75,75 0 0,0 275,${yBase + 10} Z`} fill={details.shadow} opacity="0.45" />

                {/* Flavor-Specific Textures */}
                {details.textureType === 'specks' && details.textureColor && (
                  VANILLA_SPECKS.map((speck, sIdx) => (
                    <circle
                      key={sIdx}
                      cx={200 + speck.x}
                      cy={yBase - 25 + speck.y}
                      r={1.2}
                      fill={details.textureColor}
                      opacity="0.55"
                    />
                  ))
                )}

                {details.textureType === 'chips' && details.textureColor && (
                  MINT_CHIPS.map((chip, cIdx) => (
                    <rect
                      key={cIdx}
                      x={200 + chip.x}
                      y={yBase - 25 + chip.y}
                      width={chip.w}
                      height={chip.h}
                      rx={1.5}
                      transform={`rotate(${chip.r}, ${200 + chip.x}, ${yBase - 25 + chip.y})`}
                      fill={details.textureColor}
                      opacity="0.8"
                    />
                  ))
                )}

                {details.textureType === 'lavender' && details.textureColor && (
                  LAVENDER_FLOWERS.map((f, fIdx) => (
                    <ellipse
                      key={fIdx}
                      cx={200 + f.x}
                      cy={yBase - 25 + f.y}
                      rx={f.r}
                      ry={f.r * 0.5}
                      transform={`rotate(${f.x * 4.5}, ${200 + f.x}, ${yBase - 25 + f.y})`}
                      fill={fIdx % 2 === 0 ? details.textureColor : details.secondaryTextureColor}
                      opacity="0.65"
                    />
                  ))
                )}

                {details.textureType === 'swirls' && details.textureColor && (
                  <>
                    <path
                      d={`M 135,${yBase - 38} Q 180,${yBase - 58} 220,${yBase - 28} T 265,${yBase - 12}`}
                      fill="none"
                      stroke={details.textureColor}
                      strokeWidth="5"
                      strokeLinecap="round"
                      opacity="0.45"
                    />
                    <path
                      d={`M 142,${yBase - 12} Q 195,${yBase - 32} 252,${yBase - 38}`}
                      fill="none"
                      stroke={details.secondaryTextureColor || details.textureColor}
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      opacity="0.4"
                    />
                  </>
                )}

                {/* Soft top-left specular reflection */}
                <path
                  d={`M 142,${yBase - 20} A 65,65 0 0,1 230,${yBase - 52} A 58,58 0 0,0 142,${yBase - 20} Z`}
                  fill="#ffffff"
                  opacity="0.32"
                />
              </g>

              {/* Dotted active outline around the scoop if selected */}
              {isSelected && (
                <motion.path
                  d={getScoopPath(yBase)}
                  fill="none"
                  stroke="var(--strawberry)"
                  strokeWidth="3.5"
                  strokeDasharray="6,4"
                  animate={{ strokeDashoffset: [0, -20] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                  style={{ pointerEvents: 'none' }}
                />
              )}

              {/* Sprinkles (Animate falling onto scoop) */}
              <AnimatePresence>
                {showSprinkles && (
                  <motion.g
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={{
                      hidden: { opacity: 0 },
                      visible: { opacity: 1, transition: { staggerChildren: 0.03 } }
                    }}
                  >
                    {SPRINKLE_POSITIONS.map((sp, sIdx) => {
                      const sx = 200 + sp.dx;
                      const sy = yBase - 25 + sp.dy;
                      return (
                        <motion.rect
                          key={`sprinkle-${idx}-${sIdx}`}
                          x={sx - 5}
                          y={sy - 1.5}
                          width="10"
                          height="3"
                          rx="1.5"
                          fill={sp.color}
                          transform={`rotate(${sp.angle}, ${sx}, ${sy})`}
                          variants={{
                            hidden: { y: -120 - sIdx * 8, opacity: 0 },
                            visible: {
                              y: 0,
                              opacity: 1,
                              transition: {
                                type: 'spring',
                                stiffness: 180,
                                damping: 11,
                                delay: idx * 0.05 + sIdx * 0.015
                              }
                            }
                          }}
                        />
                      );
                    })}
                  </motion.g>
                )}
              </AnimatePresence>
            </g>
          );
        })}

        {/* 4. CHERRY (Rendered on top of scoops) */}
        <AnimatePresence>
          {showCherry && (
            <motion.g
              key="cherry-top"
              initial={{ y: -150, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -60, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 13, delay: 0.1 }}
              style={{ originX: '200px', originY: `${cherryY}px` }}
            >
              {/* Shadow on top scoop */}
              <ellipse cx="200" cy={cherryY + 12} rx="12" ry="4" fill="rgba(0,0,0,0.15)" />
              {/* Cherry Body */}
              <circle cx="200" cy={cherryY} r="16" fill="url(#cherry-gradient)" />
              {/* Highlight */}
              <circle cx="195" cy={cherryY - 5} r="3.5" fill="#ffffff" opacity="0.65" />
              {/* Stem */}
              <path
                d={`M 200,${cherryY - 12} C 204,${cherryY - 30} 220,${cherryY - 36} 218,${cherryY - 42}`}
                fill="none"
                stroke="#423023"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </motion.g>
          )}
        </AnimatePresence>

        {/* 5. FRONT OF CUP (Transparency overlays the bottom scoop) */}
        {containerType === 'cup' && (
          <g style={{ pointerEvents: 'none' }}>
            {/* Translucent glass body layer */}
            <path
              d="M 120,270 C 120,350 155,375 190,375 L 190,440 L 145,445 L 145,460 L 255,460 L 255,445 L 210,440 L 210,375 C 245,375 280,350 280,270 Z"
              fill="url(#glass-gradient)"
              stroke="rgba(255,255,255,0.7)"
              strokeWidth="2.5"
            />
            {/* Front reflection line */}
            <path
              d="M 128,276 C 128,338 160,363 186,363"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="3.2"
              fill="none"
              strokeLinecap="round"
            />
            {/* Rim highlight */}
            <ellipse cx="200" cy="270" rx="80" ry="6" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
          </g>
        )}
      </svg>
    </div>
  );
};
