import React from 'react';
import { Heart, Globe, Share2, Compass } from 'lucide-react';

export const Footer: React.FC = React.memo(() => {
  return (
    <footer
      style={{
        position: 'relative',
        zIndex: 2,
        width: '100%',
        padding: '60px 20px 40px 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '24px',
        marginTop: '80px',
        borderTop: '1px solid var(--card-border)',
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(10px)',
      }}
    >
      {/* Social Links */}
      <div style={{ display: 'flex', gap: '20px' }}>
        <a
          href="#"
          style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}
          className="interactive"
        >
          <Compass size={20} />
        </a>
        <a
          href="#"
          style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}
          className="interactive"
        >
          <Share2 size={20} />
        </a>
        <a
          href="#"
          style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}
          className="interactive"
        >
          <Globe size={20} />
        </a>
      </div>

      {/* Main Copyright info */}
      <div
        style={{
          fontFamily: 'var(--font-heading)',
          color: 'var(--text-secondary)',
          fontSize: '0.95rem',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        <span>Made with</span>
        <Heart size={16} color="var(--strawberry)" fill="var(--strawberry)" />
        <span>in Candyland &copy; {new Date().getFullYear()} Glazed Co.</span>
      </div>

      {/* Required Attribution Footer (CC BY 4.0) */}
      <div
        style={{
          fontSize: '0.75rem',
          color: 'var(--text-secondary)',
          opacity: 0.6,
          letterSpacing: '0.5px',
          textAlign: 'center',
          maxWidth: '400px',
          lineHeight: '1.4',
        }}
      >
        3D model:{' '}
        <a
          href="https://skfb.ly/6RtuO"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'var(--text-secondary)', textDecoration: 'underline' }}
          className="interactive"
        >
          &quot;ICE CREAM&quot;
        </a>{' '}
        by Adipriatna, licensed under{' '}
        <a
          href="http://creativecommons.org/licenses/by/4.0/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'var(--text-secondary)', textDecoration: 'underline' }}
          className="interactive"
        >
          CC BY 4.0
        </a>.
      </div>
    </footer>
  );
});
