import React from 'react';
import { Palmtree, Candy, Flame } from 'lucide-react';

export const Details: React.FC = React.memo(() => {
  return (
    <div style={{ position: 'relative', zIndex: 2, width: '100%' }}>
      {/* 1. Flavors Section (Left Aligned) */}
      <section
        id="flavors"
        style={{
          width: '100%',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          padding: '80px 10%',
        }}
      >
        <div
          className="glass flavor-card"
          style={{
            maxWidth: '460px',
            width: '100%',
            padding: '40px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            boxShadow: 'var(--card-shadow)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: 'rgba(208, 191, 255, 0.2)',
                color: 'var(--lavender)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Candy size={18} />
            </div>
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                color: 'var(--lavender)',
                fontWeight: 600,
                fontSize: '0.9rem',
              }}
            >
              Curation
            </span>
          </div>

          <h2
            style={{
              color: 'var(--text-primary)',
              lineHeight: 1.2,
            }}
          >
            A Symphony of Sweetness
          </h2>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6 }}>
            Every scoop is sculpted from the finest ingredients, layered perfectly to create a flavor progression that tells a story.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '10px' }}>
            {/* Vanilla Layer */}
            <div style={{ display: 'flex', gap: '15px' }}>
              <div
                style={{
                  width: '8px',
                  height: '45px',
                  borderRadius: '4px',
                  backgroundColor: 'var(--vanilla)',
                  border: '1px solid rgba(0,0,0,0.05)',
                }}
              />
              <div>
                <h4 style={{ color: 'var(--text-primary)', fontSize: '1.05rem' }}>Creamy Madagascar Vanilla</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                  Smooth, sweet orchid vanilla bean base providing rich density.
                </p>
              </div>
            </div>

            {/* Strawberry Layer */}
            <div style={{ display: 'flex', gap: '15px' }}>
              <div
                style={{
                  width: '8px',
                  height: '45px',
                  borderRadius: '4px',
                  backgroundColor: 'var(--strawberry)',
                }}
              />
              <div>
                <h4 style={{ color: 'var(--text-primary)', fontSize: '1.05rem' }}>Sun-Ripened Strawberry</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                  A sweet, tart burst crafted from pure hand-picked berries.
                </p>
              </div>
            </div>

            {/* Pistachio Layer */}
            <div style={{ display: 'flex', gap: '15px' }}>
              <div
                style={{
                  width: '8px',
                  height: '45px',
                  borderRadius: '4px',
                  backgroundColor: 'var(--pistachio)',
                }}
              />
              <div>
                <h4 style={{ color: 'var(--text-primary)', fontSize: '1.05rem' }}>Sicilian Pistachio</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                  Earthy, rich roasted pistachio notes providing a velvety finish.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Craftsmanship Section (Right Aligned) */}
      <section
        id="ingredients"
        style={{
          width: '100%',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          padding: '80px 10%',
        }}
      >
        <div
          className="glass craftsmanship-card"
          style={{
            maxWidth: '460px',
            width: '100%',
            padding: '40px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            boxShadow: 'var(--card-shadow)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: 'rgba(217, 155, 82, 0.2)',
                color: 'var(--caramel)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Flame size={18} />
            </div>
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                color: 'var(--caramel)',
                fontWeight: 600,
                fontSize: '0.9rem',
              }}
            >
              Craftsmanship
            </span>
          </div>

          <h2
            style={{
              color: 'var(--text-primary)',
              lineHeight: 1.2,
            }}
          >
            Sculpted Waffle & Caramel Drizzle
          </h2>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6 }}>
            Our cones are iron-pressed by hand and baked to a perfect golden crunch, designed to cradle our triple cream without absorbing moisture.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '10px' }}>
            <div style={{ display: 'flex', gap: '15px' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 224, 102, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Palmtree size={20} color="var(--caramel)" />
              </div>
              <div>
                <h4 style={{ color: 'var(--text-primary)', fontSize: '1.05rem', marginBottom: '2px' }}>
                  Artisanal Waffle Cone
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                  Brings a caramelized maple flavor profile that complements the vanilla cream.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '15px' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 135, 135, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Candy size={20} color="var(--strawberry)" />
              </div>
              <div>
                <h4 style={{ color: 'var(--text-primary)', fontSize: '1.05rem', marginBottom: '2px' }}>
                  Gummy Drops & Crystals
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                  Tiny bursts of sugar pearls that float around the scene, providing a sparkling finish.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Morph/Order Section (Centered) */}
      <section
        id="order"
        style={{
          width: '100%',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '80px 20px',
        }}
      >
        <div
          className="glass order-card"
          style={{
            maxWidth: '550px',
            width: '100%',
            padding: '50px 40px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '24px',
            boxShadow: 'var(--card-shadow)',
          }}
        >
          <div
            style={{
              width: '45px',
              height: '45px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 107, 139, 0.15)',
              color: 'var(--strawberry)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Candy size={22} />
          </div>

          <h2
            style={{
              color: 'var(--text-primary)',
              lineHeight: 1.15,
            }}
          >
            Vanilla Cream Reborn
          </h2>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6 }}>
            The scoops have settled. The strawberry, vanilla, and pistachio creams have coalesced into an elegant typographic expression. Indulge in the ultimate confectionery experience.
          </p>

          <button
            style={{
              background: 'linear-gradient(135deg, var(--strawberry) 0%, var(--caramel) 100%)',
              color: '#fff',
              border: 'none',
              fontFamily: 'var(--font-heading)',
              fontSize: '1.1rem',
              fontWeight: 600,
              padding: '14px 40px',
              borderRadius: '28px',
              boxShadow: '0 12px 24px -6px rgba(255, 107, 139, 0.4)',
              transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
            }}
            className="interactive order-cta-btn"
          >
            Order Your Scoop
          </button>
        </div>
      </section>
    </div>
  );
});
