import React from 'react';
import { IceCream, Volume2, VolumeX, Moon, Sun } from 'lucide-react';

export type ViewState = 'home' | 'builder' | 'why-us' | 'about-us';

interface HeaderProps {
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  activeView: ViewState;
  setActiveView: (view: ViewState) => void;
}

export const Header: React.FC<HeaderProps> = React.memo(({
  isMuted,
  setIsMuted,
  theme,
  setTheme,
  activeView,
  setActiveView,
}) => {
  const toggleMute = () => setIsMuted(!isMuted);
  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  const navItems: { label: string; view: ViewState }[] = [
    { label: 'Dream', view: 'home' },
    { label: 'Why Us', view: 'why-us' },
    { label: 'About Us', view: 'about-us' },
    { label: 'Customizer', view: 'builder' },
  ];

  return (
    <header
      className="glass"
      style={{
        position: 'fixed',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '90%',
        maxWidth: '1200px',
        height: '70px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 30px',
        zIndex: 100,
        boxShadow: 'var(--card-shadow)',
      }}
    >
      {/* Logo / Brand */}
      <div
        onClick={() => {
          setActiveView('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
        className="interactive"
      >
        <div
          style={{
            background: 'linear-gradient(135deg, var(--strawberry), var(--lavender))',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 10px rgba(255, 107, 139, 0.3)',
          }}
        >
          <IceCream size={22} color="#fff" />
        </div>
        <span
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.4rem',
            fontWeight: 700,
            background: 'linear-gradient(90deg, var(--strawberry), var(--caramel))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '0.5px',
          }}
        >
          GLAZED
        </span>
      </div>

      {/* Nav Menu */}
      <nav
        style={{
          display: 'flex',
          gap: '30px',
          fontFamily: 'var(--font-heading)',
          fontWeight: 500,
        }}
        className="nav-menu"
      >
        {navItems.map((item) => {
          const isActive = activeView === item.view;
          return (
            <button
              key={item.view}
              onClick={() => {
                setActiveView(item.view);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              style={{
                background: 'none',
                border: 'none',
                outline: 'none',
                fontFamily: 'inherit',
                fontSize: '1rem',
                fontWeight: 600,
                color: isActive ? 'var(--strawberry)' : 'var(--text-primary)',
                cursor: 'pointer',
                position: 'relative',
                padding: '4px 0',
                transition: 'color 0.2s',
              }}
              className="interactive"
            >
              {item.label}
              {/* Pink dot underline indicating active view */}
              {isActive && (
                <div
                  style={{
                    position: 'absolute',
                    bottom: '-4px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--strawberry)',
                    boxShadow: '0 0 6px var(--strawberry)',
                  }}
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        {/* Sound Toggle */}
        <button
          onClick={toggleMute}
          style={{
            background: 'none',
            border: 'none',
            outline: 'none',
            padding: '8px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-primary)',
            transition: 'background-color 0.2s, transform 0.2s',
          }}
          className="interactive"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          style={{
            background: 'none',
            border: 'none',
            outline: 'none',
            padding: '8px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-primary)',
            transition: 'background-color 0.2s, transform 0.2s',
          }}
          className="interactive"
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        {/* Dynamic CTA Button */}
        <button
          onClick={() => {
            setActiveView(activeView === 'builder' ? 'home' : 'builder');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          style={{
            background: 'linear-gradient(135deg, var(--strawberry) 0%, var(--caramel) 100%)',
            color: '#fff',
            border: 'none',
            fontFamily: 'var(--font-heading)',
            fontSize: '0.95rem',
            fontWeight: 600,
            padding: '10px 24px',
            borderRadius: '20px',
            boxShadow: '0 8px 16px -4px rgba(255, 107, 139, 0.4)',
            transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          }}
          className="interactive cta-btn"
        >
          {activeView === 'builder' ? 'Back Home' : 'Build Scoop'}
        </button>
      </div>
    </header>
  );
});
