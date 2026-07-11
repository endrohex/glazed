import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import Lenis from 'lenis';

// Components
import { CustomCursor } from './components/CustomCursor';
import { Header } from './components/Header';
import type { ViewState } from './components/Header';
import { CanvasView } from './components/CanvasView';
import { BackgroundCandies } from './components/BackgroundCandies';
import { ParticleSystem } from './components/ParticleSystem';
import { IceCreamModel } from './components/IceCreamModel';
import { CreamText } from './components/CreamText';

// Sections
import { Hero } from './sections/Hero';
import { Details } from './sections/Details';
import { FlavorBuilder } from './sections/FlavorBuilder';
import { WhyUs } from './sections/WhyUs';
import { AboutUs } from './sections/AboutUs';
import { Footer } from './sections/Footer';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Procedural Synthesizer for Whimsical Candy Chimes
class CandySynth {
  public ctx: AudioContext | null = null;
  private intervalId: any = null;
  private activeOscillators: { osc: OscillatorNode; gain: GainNode }[] = [];

  start() {
    if (this.ctx) return;
    try {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      const playChime = () => {
        if (!this.ctx || this.ctx.state === 'suspended') return;
        const now = this.ctx.currentTime;

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        osc.type = 'triangle';
        
        // Pentatonic C major scale (C4, D4, E4, G4, A4, C5, D5, E5)
        const scale = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];
        const freq = scale[Math.floor(Math.random() * scale.length)];
        
        osc.frequency.setValueAtTime(freq, now);
        
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1200, now);

        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.06, now + 0.4);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.0);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + 4.2);

        const oscItem = { osc, gain };
        this.activeOscillators.push(oscItem);
        
        setTimeout(() => {
          this.activeOscillators = this.activeOscillators.filter(item => item !== oscItem);
        }, 4500);
      };

      this.intervalId = setInterval(() => {
        if (Math.random() > 0.3) {
          playChime();
          if (Math.random() > 0.5) {
            setTimeout(() => playChime(), 250);
          }
        }
      }, 3000);

      playChime();
    } catch (e) {
      console.warn('Audio Context failed to load:', e);
    }
  }

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    
    this.activeOscillators.forEach(({ osc, gain }) => {
      try {
        gain.gain.cancelScheduledValues(0);
        osc.stop();
      } catch (err) {}
    });
    this.activeOscillators = [];

    if (this.ctx) {
      this.ctx.close();
      this.ctx = null;
    }
  }
}

// 3D Scene Controller — lerps camera position and lookAt target every frame.
interface SceneControllerProps {
  activeView: ViewState;
  scrollValues: React.RefObject<any>;
}

const _lerpedLookAt = new THREE.Vector3(0, -0.5, 0);

const SceneController: React.FC<SceneControllerProps> = ({ activeView, scrollValues }) => {
  useFrame((state) => {
    let tX = 0, tY = 0, tZ = 4.5;
    let lX = 0, lY = -0.5;

    if (activeView === 'home' && scrollValues.current) {
      tX = scrollValues.current.cameraX;
      tY = scrollValues.current.cameraY;
      tZ = scrollValues.current.cameraZ;
      lY = scrollValues.current.targetY;
    } else if (activeView === 'builder') {
      tX = 0; tY = 0.2; tZ = 3.5; lX = 0; lY = -0.1;
    } else if (activeView === 'why-us') {
      tX = -1.4; tY = 0.3; tZ = 3.2; lX = 0.3; lY = -0.1;
    } else if (activeView === 'about-us') {
      tX = 1.4; tY = 0.1; tZ = 3.4; lX = -0.3; lY = -0.15;
    }

    const alpha = 0.06;
    const cam   = state.camera;

    cam.position.x = THREE.MathUtils.lerp(cam.position.x, tX, alpha);
    cam.position.y = THREE.MathUtils.lerp(cam.position.y, tY, alpha);
    cam.position.z = THREE.MathUtils.lerp(cam.position.z, tZ, alpha);

    _lerpedLookAt.x = THREE.MathUtils.lerp(_lerpedLookAt.x, lX, alpha);
    _lerpedLookAt.y = THREE.MathUtils.lerp(_lerpedLookAt.y, lY, alpha);
    _lerpedLookAt.z = 0;
    cam.lookAt(_lerpedLookAt);
  });

  return null;
};

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isMuted, setIsMuted] = useState(true);
  const [activeView, setActiveView] = useState<ViewState>('home');
  // meltProgress as a ref avoids React re-renders on every scroll tick
  const meltProgressRef = useRef(0.0);

  // Scoop customizer states — use bgColor hex from FlavorBuilder's FLAVORS
  const [builderScoops, setBuilderScoops] = useState<string[]>(['#ffecf1', '#fffcf0', '#4d382b']);
  const [showCherry, setShowCherry] = useState(false);
  const [showSprinkles, setShowSprinkles] = useState(false);

  const synthRef = useRef<CandySynth | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const scroll3DValues = useRef({
    cameraX: 0,
    cameraY: 0,
    cameraZ: 4.5,
    targetY: -0.6,
  });

  // Handle music synth activation
  useEffect(() => {
    if (!synthRef.current) {
      synthRef.current = new CandySynth();
    }

    if (!isMuted) {
      synthRef.current.start();
    } else {
      synthRef.current.stop();
    }

    return () => {
      synthRef.current?.stop();
    };
  }, [isMuted]);

  // Disable smooth scroll / lock screen when navigating away from the home view
  useEffect(() => {
    if (!lenisRef.current) return;
    if (activeView === 'home') {
      lenisRef.current.start();
    } else {
      lenisRef.current.scrollTo(0, { immediate: true });
      lenisRef.current.stop();
    }
  }, [activeView]);

  // Handle smooth scroll (Lenis) and ScrollTrigger coordination
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    // ── Only drive Lenis through gsap.ticker – NOT a separate rAF loop.
    // Having both a manual rAF and gsap.ticker calling lenis.raf() doubles
    // the scroll advancement speed, causing erratic jumping.
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    lenis.on('scroll', () => ScrollTrigger.update());

    // Camera path timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#scroll-container',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.0,
      },
    });

    tl.to(scroll3DValues.current, { cameraX: -1.8, cameraY: 0.4, cameraZ: 3.5, targetY: 0.2, duration: 1, ease: 'none' })
      .to(scroll3DValues.current, { cameraX:  1.8, cameraY: -0.3, cameraZ: 2.8, targetY: -0.7, duration: 1, ease: 'none' })
      .to(scroll3DValues.current, { cameraX:  0.0, cameraY: 0.2, cameraZ: 3.6, targetY: 0.0, duration: 1.2, ease: 'none' });

    // Melt progress — update ref directly (no React setState per frame)
    gsap.to({}, {
      scrollTrigger: {
        trigger: '#scroll-container',
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          meltProgressRef.current = THREE.MathUtils.clamp(p > 0.4 ? (p - 0.4) / 0.52 : 0, 0, 1);
        },
      },
    });

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Ascending celebration chime arpeggio triggered on successful checkout submit
  const handleOrderSuccess = () => {
    if (synthRef.current) {
      const ctx = (synthRef.current as any).ctx;
      if (ctx && ctx.state !== 'suspended') {
        const now = ctx.currentTime;
        const freqs = [261.63, 329.63, 392.00, 493.88, 523.25, 659.25, 783.99, 987.77, 1046.50]; // C4 -> E4 -> G4 -> B4 -> C5 -> E5 -> G5 -> B5 -> C6
        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.08);
          gain.gain.setValueAtTime(0, now + idx * 0.08);
          gain.gain.linearRampToValueAtTime(0.08, now + idx * 0.08 + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 1.0);
          
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.08);
          osc.stop(now + idx * 0.08 + 1.2);
        });
      }
    }
  };

  return (
    <>
      {/* Custom Cursor Overlay */}
      <CustomCursor />

      {/* Floating Header */}
      <Header
        isMuted={isMuted}
        setIsMuted={setIsMuted}
        theme={theme}
        setTheme={setTheme}
        activeView={activeView}
        setActiveView={setActiveView}
      />

      {/* Fixed Canvas Container */}
      <CanvasView>
        <BackgroundCandies />
        <ParticleSystem meltProgress={activeView === 'home' ? meltProgressRef.current : 0.0} />
        {activeView !== 'builder' && (
          <IceCreamModel
            meltProgress={activeView === 'home' ? meltProgressRef.current : 0.0}
            isBuilderMode={false}
          />
        )}
        {activeView === 'home' && <CreamText meltProgressRef={meltProgressRef} />}
        <SceneController activeView={activeView} scrollValues={scroll3DValues} />
      </CanvasView>

      {/* Background Animated Gradient Layer */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'var(--bg-gradient)',
          zIndex: 0,
          pointerEvents: 'none',
          transition: 'background 0.5s ease',
        }}
      />

      {/* Render layouts based on activeView state */}
      {activeView === 'home' ? (
        <div id="scroll-container" style={{ position: 'relative', width: '100%' }}>
          <Hero setActiveView={setActiveView} />
          <Details />
          <Footer />
        </div>
      ) : (
        <div
          style={{
            position: 'relative',
            width: '100%',
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {activeView === 'builder' && (
            <FlavorBuilder
              builderScoops={builderScoops}
              setBuilderScoops={setBuilderScoops}
              showCherry={showCherry}
              setShowCherry={setShowCherry}
              showSprinkles={showSprinkles}
              setShowSprinkles={setShowSprinkles}
              onOrderCompleted={handleOrderSuccess}
            />
          )}
          {activeView === 'why-us' && <WhyUs />}
          {activeView === 'about-us' && <AboutUs />}
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
