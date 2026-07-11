import React from 'react';
import { Compass, Users, Heart } from 'lucide-react';

export const AboutUs: React.FC = React.memo(() => {
  return (
    <section
      id="about-us-section"
      style={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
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
              backgroundColor: 'rgba(208, 191, 255, 0.15)',
              color: 'var(--lavender)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Compass size={18} />
          </div>
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              color: 'var(--lavender)',
              fontWeight: 600,
              fontSize: '0.95rem',
            }}
          >
            Our Origin Story
          </span>
        </div>

        <h2 style={{ color: 'var(--text-primary)', lineHeight: 1.15 }}>
          Where Chemistry Meets Creativity
        </h2>

        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6 }}>
          It started in a confectionery chemistry lab. A molecular culinary scientist and a Pixar-trained lighting designer asked: *What if ice cream could taste as magical as it looks?*
        </p>

        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
          Glazed was born from that collaboration. We spent months perfecting the thermodynamic freezing properties and organic syrup viscosity to create ice cream that holds its glossy sheen, matches our hand-sculpted models, and creates an unforgettable sensory experience.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', borderTop: '1px solid var(--card-border)', paddingTop: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)', fontWeight: 600 }}>
            <Users size={16} />
            <span>Meet the Confectionery Chemists</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            {/* Creator 1 */}
            <div style={{ background: 'rgba(255,255,255,0.2)', padding: '12px', borderRadius: '12px', border: '1px solid var(--card-border)' }}>
              <div style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-primary)' }}>Dr. Evelyn Vance</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--strawberry)', fontWeight: 600, marginBottom: '4px' }}>Molecular Chemist</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                Perfects texture density & thermodynamic freezing.
              </div>
            </div>

            {/* Creator 2 */}
            <div style={{ background: 'rgba(255,255,255,0.2)', padding: '12px', borderRadius: '12px', border: '1px solid var(--card-border)' }}>
              <div style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-primary)' }}>Marcus Grey</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--caramel)', fontWeight: 600, marginBottom: '4px' }}>Art Director</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                Sculpts the visual geometry and lighting aesthetics.
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', alignSelf: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '10px' }}>
          <Heart size={14} color="var(--strawberry)" fill="var(--strawberry)" />
          <span>Made for sweet dreamers everywhere.</span>
        </div>
      </div>
    </section>
  );
});
