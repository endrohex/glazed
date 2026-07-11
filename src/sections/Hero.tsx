import React from 'react';
import { ArrowDown, ChevronRight, Sparkles, FlaskConical, Info, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Aurora } from '../components/Aurora';
import { ShinyText } from '../components/ShinyText';
import { MagneticButton } from '../components/MagneticButton';
import type { ViewState } from '../components/Header';

interface HeroProps {
  setActiveView?: (view: ViewState) => void;
}

// Split text animation — character-by-character reveal
const AnimatedTitle: React.FC<{ text: string }> = React.memo(({ text }) => {
  const words = text.split(' ');
  return (
    <div style={{ overflow: 'hidden' }}>
      {words.map((word, wi) => (
        <span key={wi} style={{ display: 'inline-block', marginRight: '0.28em', overflow: 'hidden' }}>
          {word.split('').map((char, ci) => (
            <motion.span
              key={ci}
              initial={{ y: '110%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{
                delay: wi * 0.12 + ci * 0.035,
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ display: 'inline-block' }}
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </div>
  );
});

// Animated float badge
const FloatBadge: React.FC<{ icon: React.ReactNode; label: string; color: string; delay?: number }> = React.memo(({
  icon, label, color, delay = 0,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 10, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ delay, duration: 0.5, ease: 'backOut' }}
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      backgroundColor: `${color}22`,
      border: `1px solid ${color}44`,
      borderRadius: '20px',
      padding: '5px 14px',
      fontSize: '0.82rem',
      fontFamily: 'var(--font-heading)',
      color,
      fontWeight: 600,
      letterSpacing: '0.3px',
    }}
  >
    {icon}
    <span>{label}</span>
  </motion.div>
));

// Quick nav pill button
const QuickNavPill: React.FC<{
  label: string;
  view: ViewState;
  color: string;
  icon: React.ReactNode;
  onClick: (v: ViewState) => void;
  delay?: number;
}> = React.memo(({ label, view, color, icon, onClick, delay = 0 }) => (
  <motion.button
    initial={{ opacity: 0, x: -12 }}
    animate={{ opacity: 1, x: 0 }}
    whileHover={{ scale: 1.05, x: 4 }}
    whileTap={{ scale: 0.97 }}
    transition={{ delay, duration: 0.4, ease: 'backOut' }}
    onClick={() => onClick(view)}
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '10px 20px',
      borderRadius: '40px',
      border: `1px solid ${color}33`,
      backgroundColor: `${color}11`,
      color: 'var(--text-primary)',
      fontFamily: 'var(--font-heading)',
      fontSize: '0.92rem',
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'background-color 0.2s, border-color 0.2s',
      flex: 1,
      justifyContent: 'center',
    }}
    onMouseEnter={(e) => {
      (e.currentTarget as HTMLButtonElement).style.backgroundColor = `${color}22`;
      (e.currentTarget as HTMLButtonElement).style.borderColor = `${color}66`;
    }}
    onMouseLeave={(e) => {
      (e.currentTarget as HTMLButtonElement).style.backgroundColor = `${color}11`;
      (e.currentTarget as HTMLButtonElement).style.borderColor = `${color}33`;
    }}
  >
    <span style={{ color }}>{icon}</span>
    <span>{label}</span>
    <ChevronRight size={13} style={{ opacity: 0.5 }} />
  </motion.button>
));

export const Hero: React.FC<HeroProps> = React.memo(({ setActiveView }) => {
  const navigate = (view: ViewState) => {
    if (setActiveView) {
      setActiveView(view);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      style={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        zIndex: 2,
        padding: '120px 20px 80px 20px',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{
          maxWidth: '680px',
          width: '100%',
          padding: '44px 36px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px',
          position: 'relative',
          borderRadius: '28px',
          overflow: 'hidden',
          background: 'rgba(255, 255, 255, 0.38)',
          backdropFilter: 'blur(22px)',
          WebkitBackdropFilter: 'blur(22px)',
          border: '1px solid rgba(255,255,255,0.5)',
          boxShadow: '0 20px 60px -12px rgba(217, 155, 82, 0.18), 0 0 0 1px rgba(255,255,255,0.3) inset',
        }}
      >
        {/* Aurora WebGL inside the hero glass card */}
        <Aurora
          colorStops={['#ffb3c6', '#c5b4e3', '#a8d8f0']}
          amplitude={1.4}
          speed={0.35}
          blend={0.45}
        />

        {/* Badge row */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <FloatBadge
            icon={<Sparkles size={13} />}
            label="Artisanal Creamery"
            color="#ff6b8b"
            delay={0.25}
          />
          <FloatBadge
            icon={<Star size={13} />}
            label="Award Winning"
            color="#d99b52"
            delay={0.35}
          />
        </motion.div>

        {/* Headline with character-by-character animation */}
        <h1
          style={{
            fontSize: 'clamp(2.4rem, 5vw, 3.6rem)',
            lineHeight: 1.12,
            fontWeight: 700,
            background: 'linear-gradient(135deg, var(--chocolate) 0%, var(--strawberry) 55%, var(--lavender) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            margin: 0,
            fontFamily: 'var(--font-heading)',
          }}
        >
          <AnimatedTitle text="Double Gloss," />
          <br />
          <AnimatedTitle text="Triple Delight." />
        </h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          style={{
            fontSize: '1.05rem',
            color: 'var(--text-secondary)',
            maxWidth: '520px',
            lineHeight: 1.65,
            marginBottom: '4px',
          }}
        >
          Step into a Pixar-inspired dreamscape of handcrafted sweets, marshmallow hills, and caramel lighting. Orbit the triple scoop, watch it melt, and discover real magic.
        </motion.p>

        {/* CTA Buttons row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}
        >
          <MagneticButton
            id="hero-begin-scroll-btn"
            onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
            style={{
              background: 'linear-gradient(135deg, var(--strawberry) 0%, var(--caramel) 100%)',
              color: '#fff',
              fontFamily: 'var(--font-heading)',
              fontSize: '1rem',
              fontWeight: 600,
              padding: '13px 32px',
              borderRadius: '28px',
              boxShadow: '0 12px 24px -6px rgba(255, 107, 139, 0.4)',
              gap: '8px',
            }}
          >
            <span>Begin the Scroll</span>
            <ArrowDown size={16} />
          </MagneticButton>

          <MagneticButton
            id="hero-build-scoop-btn"
            onClick={() => navigate('builder')}
            style={{
              background: 'rgba(255,255,255,0.5)',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-heading)',
              fontSize: '1rem',
              fontWeight: 600,
              padding: '13px 28px',
              borderRadius: '28px',
              boxShadow: '0 4px 14px rgba(0,0,0,0.06)',
              border: '1px solid rgba(255,255,255,0.6)',
              gap: '8px',
            }}
          >
            <span>🍦</span>
            <span>Build Your Scoop</span>
          </MagneticButton>
        </motion.div>

        {/* Quick Nav Links row — brings header nav buttons into hero for better UX */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.55 }}
          style={{ width: '100%' }}
        >
          <div
            style={{
              width: '100%',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.08), transparent)',
              margin: '6px 0 14px',
            }}
          />
          <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '10px', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase' }}>
            Quick Explore
          </p>
          <div style={{ display: 'flex', gap: '10px', width: '100%' }}>
            <QuickNavPill
              label="Why Us"
              view="why-us"
              color="#8ce99a"
              icon={<Star size={14} />}
              onClick={navigate}
              delay={0.9}
            />
            <QuickNavPill
              label="Ice Cream Lab"
              view="builder"
              color="#ff6b8b"
              icon={<FlaskConical size={14} />}
              onClick={navigate}
              delay={0.95}
            />
            <QuickNavPill
              label="Our Story"
              view="about-us"
              color="#d0bfff"
              icon={<Info size={14} />}
              onClick={navigate}
              delay={1.0}
            />
          </div>
        </motion.div>

        {/* Shiny label at bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
        >
          <ShinyText
            text="✦ Scroll to experience the melt ✦"
            color="rgba(77, 56, 43, 0.45)"
            shineColor="rgba(255, 107, 139, 0.85)"
            speed={3.5}
            style={{ fontSize: '0.78rem', fontFamily: 'var(--font-heading)', fontWeight: 500 }}
          />
        </motion.div>
      </motion.div>

      {/* Animated scroll indicator line */}
      <motion.div
        initial={{ opacity: 0, scaleY: 0 }}
        animate={{ opacity: 1, scaleY: 1 }}
        transition={{ delay: 1.3, duration: 0.6 }}
        style={{
          position: 'absolute',
          bottom: '28px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          color: 'var(--text-secondary)',
          fontFamily: 'var(--font-heading)',
          fontSize: '0.8rem',
          opacity: 0.65,
        }}
      >
        <span>Scroll to Explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
          style={{
            width: '2px',
            height: '28px',
            background: 'linear-gradient(to bottom, var(--strawberry), transparent)',
            borderRadius: '1px',
          }}
        />
      </motion.div>
    </section>
  );
});
