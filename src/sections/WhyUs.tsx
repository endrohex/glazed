import React from 'react';
import { Palmtree, Wind, Award, Zap } from 'lucide-react';

export const WhyUs: React.FC = React.memo(() => {
  return (
    <section
      id="why-us-section"
      style={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
        padding: '120px 8% 60px 8%',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div
        className="glass"
        style={{
          maxWidth: '520px',
          width: '100%',
          padding: '45px 35px',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
          boxShadow: 'var(--card-shadow)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: 'rgba(140, 233, 154, 0.15)',
              color: 'var(--mint)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Award size={18} />
          </div>
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              color: 'var(--mint)',
              fontWeight: 600,
              fontSize: '0.95rem',
            }}
          >
            The Glazed Standard
          </span>
        </div>

        <h2 style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}>
          Crafted Unlike Any Other
        </h2>

        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6 }}>
          We don&apos;t just make dessert; we engineer edible dreams. Our process combines Pixar-level aesthetic care with avant-garde thermodynamic creamery science.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '10px' }}>
          {/* Feature 1: Nitrogen Velveting */}
          <div style={{ display: 'flex', gap: '16px' }}>
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                backgroundColor: 'rgba(116, 192, 252, 0.15)',
                color: 'var(--cotton-candy)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Wind size={20} />
            </div>
            <div>
              <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', fontWeight: 600, marginBottom: '4px' }}>
                Liquid Nitrogen Velveting
              </h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Flash-frozen instantly at -196&deg;C. By preventing ice crystallization, we achieve a velvety, ultra-dense mouthfeel that melts slower.
              </p>
            </div>
          </div>

          {/* Feature 2: Sustainable Orchards */}
          <div style={{ display: 'flex', gap: '16px' }}>
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                backgroundColor: 'rgba(255, 107, 139, 0.15)',
                color: 'var(--strawberry)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Palmtree size={20} />
            </div>
            <div>
              <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', fontWeight: 600, marginBottom: '4px' }}>
                Direct Organic Harvesting
              </h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                100% of our vanilla bean orchids, strawberries, and pistachios come directly from certified sustainable family farms. No additives, ever.
              </p>
            </div>
          </div>

          {/* Feature 3: Small-Batch Cones */}
          <div style={{ display: 'flex', gap: '16px' }}>
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                backgroundColor: 'rgba(217, 155, 82, 0.15)',
                color: 'var(--caramel)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Zap size={20} />
            </div>
            <div>
              <h4 style={{ fontSize: '1.1rem', color: 'var(--text-primary)', fontWeight: 600, marginBottom: '4px' }}>
                Artisanal Hand-Pressed Waffles
              </h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Every single cone is hand-spun and grid-pressed, spiced with a hint of warm maple and cinnamon, creating the ultimate aromatic holder.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
