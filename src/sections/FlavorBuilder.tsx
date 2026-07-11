import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Plus, Minus, Check, X, Gift, Layers, Sparkles, ChevronRight } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton';
import { Aurora } from '../components/Aurora';
import { ShinyText } from '../components/ShinyText';
import { IceCreamPreview2D } from '../components/IceCreamPreview2D';



interface FlavorOption {
  name: string;
  emoji: string;
  color: string;
  bgColor: string;
  price: number;
  description: string;
}

const FLAVORS: FlavorOption[] = [
  { name: 'Madagascar Vanilla', emoji: '🌿', color: '#4d382b', bgColor: '#fffcf0', price: 1.0, description: 'Pure, floral, timeless' },
  { name: 'Sun Strawberry',     emoji: '🍓', color: '#ff6b8b', bgColor: '#ffecf1', price: 1.0, description: 'Fresh-picked sweetness' },
  { name: 'Wild Lavender',      emoji: '💜', color: '#8b5cf6', bgColor: '#ede9fe', price: 1.25, description: 'Floral & sophisticated' },
  { name: 'Cool Mint Cream',    emoji: '🌱', color: '#059669', bgColor: '#ecfdf5', price: 1.25, description: 'Crisp, bright, refreshing' },
  { name: 'Belgian Chocolate',  emoji: '🍫', color: '#fff', bgColor: '#4d382b', price: 1.5, description: 'Rich, 70% dark ganache' },
  { name: 'Bubblegum Dream',    emoji: '🎀', color: '#be185d', bgColor: '#fce7f3', price: 1.25, description: 'Nostalgic & playful' },
];

const SCOOP_LABELS = ['Bottom Scoop', 'Middle Scoop', 'Top Scoop'];


interface FlavorBuilderProps {
  builderScoops: string[];
  setBuilderScoops: (scoops: string[]) => void;
  showCherry: boolean;
  setShowCherry: (show: boolean) => void;
  showSprinkles: boolean;
  setShowSprinkles: (show: boolean) => void;
  onOrderCompleted?: () => void;
}

export const FlavorBuilder: React.FC<FlavorBuilderProps> = ({
  builderScoops,
  setBuilderScoops,
  showCherry,
  setShowCherry,
  showSprinkles,
  setShowSprinkles,
  onOrderCompleted,
}) => {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrdered, setIsOrdered] = useState(false);
  const [activeScoopIdx, setActiveScoopIdx] = useState(0);
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [containerType, setContainerType] = useState<'cone' | 'cup'>('cone');

  // Pricing
  const basePrice = 3.5;
  const scoopPrices = builderScoops.reduce((acc, color) => {
    const f = FLAVORS.find((x) => x.bgColor === color);
    return acc + (f ? f.price : 1.0);
  }, 0);
  const toppingPrices = (showCherry ? 0.75 : 0) + (showSprinkles ? 0.5 : 0);
  const totalPrice = basePrice + scoopPrices + toppingPrices;

  const addScoop = () => {
    if (builderScoops.length < 3) {
      const newScoops = [...builderScoops, '#fffcf0'];
      setBuilderScoops(newScoops);
      setActiveScoopIdx(newScoops.length - 1);
    }
  };

  const removeScoop = () => {
    if (builderScoops.length > 1) {
      const newScoops = builderScoops.slice(0, -1);
      setBuilderScoops(newScoops);
      setActiveScoopIdx(Math.min(activeScoopIdx, newScoops.length - 1));
    }
  };

  const changeFlavor = (scoopIdx: number, bgColor: string) => {
    const newScoops = [...builderScoops];
    newScoops[scoopIdx] = bgColor;
    setBuilderScoops(newScoops);
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !address) return;
    setIsOrdered(true);
    setTimeout(() => {
      setIsCheckoutOpen(false);
      setIsOrdered(false);
      setName('');
      setAddress('');
      if (onOrderCompleted) onOrderCompleted();
    }, 2800);
  };



  return (
    <section
      id="builder-section"
      style={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '100px 5% 60px 5%',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div className="builder-layout">
        {/* Left Column: 2D Ice Cream Preview */}
        <motion.div
          className="builder-preview-col"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <IceCreamPreview2D
            builderScoops={builderScoops}
            showCherry={showCherry}
            showSprinkles={showSprinkles}
            containerType={containerType}
            activeScoopIdx={activeScoopIdx}
            setActiveScoopIdx={setActiveScoopIdx}
          />
        </motion.div>

        {/* Right Column: Configuration Controls */}
        <motion.div
          className="builder-controls-col"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Lab Title Card */}
          <div
            style={{
              position: 'relative',
              borderRadius: '24px',
              overflow: 'hidden',
              background: 'rgba(255,255,255,0.5)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.6)',
              padding: '28px 26px 24px',
              boxShadow: '0 20px 50px -10px rgba(255,107,139,0.15)',
            }}
          >
            <Aurora
              colorStops={['#ff8fab', '#c084fc', '#93c5fd']}
              amplitude={1.6}
              speed={0.28}
              blend={0.3}
            />

            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <div style={{
                  width: '32px', height: '32px', borderRadius: '50%',
                  background: 'linear-gradient(135deg, #ff6b8b, #d0bfff)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Sparkles size={15} color="#fff" />
                </div>
                <ShinyText
                  text="Ice Cream Lab"
                  color="#ff6b8b"
                  shineColor="#fff"
                  speed={2.5}
                  style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.9rem' }}
                />
              </div>
              <h2 style={{
                fontSize: '2rem', fontWeight: 700, color: 'var(--text-primary)',
                lineHeight: 1.2, margin: 0,
                fontFamily: 'var(--font-heading)',
              }}>
                Build Your Dream Scoop
              </h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '8px', lineHeight: 1.55 }}>
                Hand-craft your perfect ice cream. Watch the interactive preview update in real-time.
              </p>
            </div>
          </div>

        {/* Stack Manager */}
        <div
          style={{
            background: 'rgba(255,255,255,0.42)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.55)',
            borderRadius: '20px',
            padding: '20px 22px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
              <Layers size={16} color="var(--cotton-candy)" />
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                Scoop Stack
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={removeScoop}
                disabled={builderScoops.length <= 1}
                style={{
                  width: '32px', height: '32px', borderRadius: '50%',
                  border: '1.5px solid rgba(0,0,0,0.12)',
                  background: 'rgba(255,255,255,0.6)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--text-primary)',
                  opacity: builderScoops.length <= 1 ? 0.35 : 1,
                  cursor: builderScoops.length <= 1 ? 'not-allowed' : 'pointer',
                }}
              >
                <Minus size={14} />
              </motion.button>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 700, minWidth: '70px', textAlign: 'center', color: 'var(--text-primary)' }}>
                {builderScoops.length} Scoop{builderScoops.length > 1 ? 's' : ''}
              </span>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={addScoop}
                disabled={builderScoops.length >= 3}
                style={{
                  width: '32px', height: '32px', borderRadius: '50%',
                  border: '1.5px solid rgba(0,0,0,0.12)',
                  background: 'rgba(255,255,255,0.6)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--text-primary)',
                  opacity: builderScoops.length >= 3 ? 0.35 : 1,
                  cursor: builderScoops.length >= 3 ? 'not-allowed' : 'pointer',
                }}
              >
                <Plus size={14} />
              </motion.button>
            </div>
          </div>

          {/* Scoop slot tabs */}
          <div style={{ display: 'flex', gap: '8px' }}>
            {builderScoops.map((bgColor, idx) => {
              return (
                <motion.button
                  key={idx}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveScoopIdx(idx)}
                  style={{
                    flex: 1,
                    padding: '10px 8px',
                    borderRadius: '12px',
                    border: activeScoopIdx === idx
                      ? '2px solid rgba(255,107,139,0.6)'
                      : '1.5px solid rgba(0,0,0,0.08)',
                    background: activeScoopIdx === idx ? 'rgba(255,107,139,0.08)' : 'rgba(255,255,255,0.4)',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px',
                    transition: 'all 0.2s',
                  }}
                >
                  <div style={{
                    width: '28px', height: '28px', borderRadius: '50%',
                    background: bgColor,
                    border: '2px solid rgba(0,0,0,0.1)',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
                  }} />
                  <span style={{ fontSize: '0.68rem', fontFamily: 'var(--font-heading)', color: 'var(--text-secondary)', fontWeight: 600 }}>
                    {SCOOP_LABELS[idx].split(' ')[0]}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Flavor Cards for Active Scoop */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScoopIdx}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            style={{
              background: 'rgba(255,255,255,0.42)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.55)',
              borderRadius: '20px',
              padding: '18px 20px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
            }}
          >
            <p style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '12px', letterSpacing: '0.5px', textTransform: 'uppercase', fontFamily: 'var(--font-heading)' }}>
              Flavor for {SCOOP_LABELS[activeScoopIdx]}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              {FLAVORS.map((flavor) => {
                const isSelected = builderScoops[activeScoopIdx] === flavor.bgColor;
                return (
                  <motion.button
                    key={flavor.name}
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => changeFlavor(activeScoopIdx, flavor.bgColor)}
                    style={{
                      padding: '10px 12px',
                      borderRadius: '14px',
                      border: isSelected ? `2px solid ${flavor.color}` : '1.5px solid rgba(0,0,0,0.06)',
                      background: isSelected ? flavor.bgColor : 'rgba(255,255,255,0.5)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '9px',
                      textAlign: 'left',
                      transition: 'all 0.2s',
                      boxShadow: isSelected ? `0 4px 12px ${flavor.bgColor}88` : 'none',
                    }}
                  >
                    <span style={{ fontSize: '1.35rem' }}>{flavor.emoji}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: isSelected ? flavor.color : 'var(--text-primary)', fontFamily: 'var(--font-heading)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {flavor.name.split(' ').slice(-1)[0]}
                      </div>
                      <div style={{ fontSize: '0.68rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-body)' }}>
                        {flavor.description}
                      </div>
                    </div>
                    {isSelected && <Check size={13} color={flavor.color} />}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Serving Style */}
        <div
          style={{
            background: 'rgba(255,255,255,0.42)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.55)',
            borderRadius: '20px',
            padding: '16px 20px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px'
          }}
        >
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.9rem' }}>
            Serving Style
          </span>
          <div style={{ display: 'flex', gap: '8px' }}>
            {[
              { key: 'cone', label: 'Waffle Cone', emoji: '🍦' },
              { key: 'cup', label: 'Crystal Cup', emoji: '🥤' }
            ].map((opt) => {
              const isSelected = containerType === opt.key;
              return (
                <motion.button
                  key={opt.key}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setContainerType(opt.key as any)}
                  style={{
                    flex: 1,
                    padding: '12px',
                    borderRadius: '14px',
                    border: isSelected ? '2px solid var(--strawberry)' : '1.5px solid rgba(0,0,0,0.08)',
                    background: isSelected ? 'rgba(255,107,139,0.08)' : 'rgba(255,255,255,0.4)',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    transition: 'all 0.2s',
                  }}
                >
                  <span style={{ fontSize: '1.15rem' }}>{opt.emoji}</span>
                  <span>{opt.label}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Toppings Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '10px',
          }}
        >
          {[
            { key: 'sprinkles', label: 'Rainbow Sprinkles', emoji: '🌈', active: showSprinkles, toggle: () => setShowSprinkles(!showSprinkles), price: '+$0.50', color: '#74c0fc' },
            { key: 'cherry', label: 'Cherry on Top', emoji: '🍒', active: showCherry, toggle: () => setShowCherry(!showCherry), price: '+$0.75', color: '#ff6b8b' },
          ].map((t) => (
            <motion.button
              key={t.key}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={t.toggle}
              style={{
                padding: '14px 12px',
                borderRadius: '16px',
                border: t.active ? `2px solid ${t.color}` : '1.5px solid rgba(0,0,0,0.08)',
                background: t.active ? `${t.color}15` : 'rgba(255,255,255,0.42)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '3px',
                transition: 'all 0.2s',
                textAlign: 'left',
              }}
            >
              <span style={{ fontSize: '1.3rem' }}>{t.emoji}</span>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>{t.label}</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.78rem', color: t.active ? t.color : 'var(--text-secondary)', fontWeight: 600 }}>{t.price}</div>
            </motion.button>
          ))}
        </div>

        {/* Animated Price + Order Row */}
        <motion.div
          style={{
            background: 'rgba(255,255,255,0.42)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.55)',
            borderRadius: '20px',
            padding: '20px 22px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 8px 24px rgba(0,0,0,0.06)',
          }}
        >
          <div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '2px', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Total
            </div>
            <motion.div
              key={totalPrice}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '2.2rem',
                fontWeight: 700,
                color: 'var(--text-primary)',
                lineHeight: 1,
              }}
            >
              ${totalPrice.toFixed(2)}
            </motion.div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '3px' }}>
              {builderScoops.length} scoop{builderScoops.length > 1 ? 's' : ''}{showCherry ? ' · Cherry' : ''}{showSprinkles ? ' · Sprinkles' : ''}
            </div>
          </div>

          <MagneticButton
            id="builder-order-btn"
            onClick={() => setIsCheckoutOpen(true)}
            style={{
              background: 'linear-gradient(135deg, #ff6b8b 0%, #d99b52 100%)',
              color: '#fff',
              fontFamily: 'var(--font-heading)',
              fontSize: '1rem',
              fontWeight: 700,
              padding: '14px 26px',
              borderRadius: '20px',
              boxShadow: '0 10px 24px -6px rgba(255,107,139,0.4)',
              gap: '8px',
            }}
          >
            <ShoppingCart size={16} />
            <span>Order Now</span>
          </MagneticButton>
        </motion.div>
      </motion.div>
    </div>

      {/* Checkout Modal */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0,0,0,0.2)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1000,
              padding: '20px',
            }}
            onClick={(e) => { if (e.target === e.currentTarget) setIsCheckoutOpen(false); }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              style={{
                maxWidth: '460px',
                width: '100%',
                padding: '36px 30px',
                borderRadius: '28px',
                background: 'rgba(255,255,255,0.62)',
                backdropFilter: 'blur(24px)',
                WebkitBackdropFilter: 'blur(24px)',
                border: '1px solid rgba(255,255,255,0.7)',
                boxShadow: '0 30px 60px rgba(0,0,0,0.18)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <Aurora
                colorStops={['#ffd6e0', '#ddd6fe', '#bae6fd']}
                amplitude={1.2}
                speed={0.3}
                blend={0.28}
              />

              <div style={{ position: 'relative', zIndex: 1 }}>
                {/* Close */}
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsCheckoutOpen(false)}
                  style={{
                    position: 'absolute', top: '-10px', right: '-4px',
                    background: 'rgba(0,0,0,0.06)', border: 'none', borderRadius: '50%',
                    width: '32px', height: '32px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--text-primary)', cursor: 'pointer',
                    transition: 'background 0.2s',
                  }}
                >
                  <X size={15} />
                </motion.button>

                <AnimatePresence mode="wait">
                  {isOrdered ? (
                    // Success Screen
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ type: 'spring', stiffness: 250, damping: 20 }}
                      style={{ textAlign: 'center', padding: '20px 0 10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}
                    >
                      <motion.div
                        animate={{ rotate: [0, -10, 10, -8, 8, 0], scale: [1, 1.2, 1] }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        style={{ fontSize: '3.5rem' }}
                      >
                        🎉
                      </motion.div>
                      <h3 style={{ fontSize: '1.6rem', color: 'var(--text-primary)', fontFamily: 'var(--font-heading)', margin: 0 }}>
                        Order Received!
                      </h3>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.55 }}>
                        Your magical custom scoop is being prepared with love. Delivery incoming in 15 minutes.
                      </p>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
                        {builderScoops.map((bgColor, i) => {
                          const f = FLAVORS.find((fl) => fl.bgColor === bgColor);
                          return (
                            <span key={i} style={{ fontSize: '0.8rem', padding: '4px 12px', borderRadius: '20px', background: bgColor, color: f?.color || '#333', fontFamily: 'var(--font-heading)', fontWeight: 600, border: '1px solid rgba(0,0,0,0.08)' }}>
                              {f?.emoji} {f?.name.split(' ').pop()}
                            </span>
                          );
                        })}
                      </div>
                    </motion.div>
                  ) : (
                    // Order Form
                    <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      <h3 style={{ fontSize: '1.6rem', color: 'var(--text-primary)', fontFamily: 'var(--font-heading)', margin: '0 0 6px' }}>
                        Delivery Details
                      </h3>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '22px' }}>
                        Almost there! Just a few details to get your scoop delivered.
                      </p>

                      <form onSubmit={handleSubmitOrder} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {[
                          { label: 'Your Name', value: name, setter: setName, placeholder: 'e.g. Charlie Bucket', type: 'text', multiline: false },
                          { label: 'Delivery Address', value: address, setter: setAddress, placeholder: 'e.g. 123 Marshmallow Hills', type: 'text', multiline: true },
                        ].map((field) => (
                          <div key={field.label} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <label style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-secondary)', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', letterSpacing: '0.4px' }}>
                              {field.label}
                            </label>
                            {field.multiline ? (
                              <textarea
                                required
                                rows={2}
                                placeholder={field.placeholder}
                                value={field.value}
                                onChange={(e) => field.setter(e.target.value)}
                                style={{
                                  padding: '11px 14px',
                                  borderRadius: '12px',
                                  border: '1.5px solid rgba(0,0,0,0.1)',
                                  background: 'rgba(255,255,255,0.6)',
                                  outline: 'none',
                                  fontFamily: 'var(--font-body)',
                                  fontSize: '0.92rem',
                                  color: 'var(--text-primary)',
                                  resize: 'none',
                                  transition: 'border-color 0.2s',
                                }}
                                onFocus={(e) => e.target.style.borderColor = 'rgba(255,107,139,0.5)'}
                                onBlur={(e) => e.target.style.borderColor = 'rgba(0,0,0,0.1)'}
                              />
                            ) : (
                              <input
                                type={field.type}
                                required
                                placeholder={field.placeholder}
                                value={field.value}
                                onChange={(e) => field.setter(e.target.value)}
                                style={{
                                  padding: '11px 14px',
                                  borderRadius: '12px',
                                  border: '1.5px solid rgba(0,0,0,0.1)',
                                  background: 'rgba(255,255,255,0.6)',
                                  outline: 'none',
                                  fontFamily: 'var(--font-body)',
                                  fontSize: '0.92rem',
                                  color: 'var(--text-primary)',
                                  transition: 'border-color 0.2s',
                                }}
                                onFocus={(e) => e.target.style.borderColor = 'rgba(255,107,139,0.5)'}
                                onBlur={(e) => e.target.style.borderColor = 'rgba(0,0,0,0.1)'}
                              />
                            )}
                          </div>
                        ))}

                        {/* Container choice */}
                        <div style={{ display: 'flex', gap: '10px' }}>
                          {(['cone', 'cup'] as const).map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setContainerType(opt)}
                              style={{
                                flex: 1, padding: '10px', borderRadius: '12px',
                                border: containerType === opt ? '2px solid #ff6b8b' : '1.5px solid rgba(0,0,0,0.1)',
                                background: containerType === opt ? 'rgba(255,107,139,0.08)' : 'rgba(255,255,255,0.5)',
                                cursor: 'pointer', fontFamily: 'var(--font-heading)', fontSize: '0.9rem', fontWeight: 600,
                                color: 'var(--text-primary)', transition: 'all 0.2s',
                              }}
                            >
                              {opt === 'cone' ? '🍦 Waffle Cone' : '🥤 Crystal Cup'}
                            </button>
                          ))}
                        </div>

                        {/* Summary bar */}
                        <div style={{ background: 'rgba(0,0,0,0.04)', borderRadius: '12px', padding: '12px 14px', display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                          <span style={{ color: 'var(--text-secondary)' }}>Total</span>
                          <span style={{ fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--text-primary)' }}>${totalPrice.toFixed(2)} <span style={{ color: 'var(--mint)', fontWeight: 600 }}>+ FREE delivery</span></span>
                        </div>

                        <MagneticButton
                          id="checkout-confirm-btn"
                          style={{
                            background: 'linear-gradient(135deg, #8ce99a, #74c0fc)',
                            color: '#fff',
                            fontFamily: 'var(--font-heading)',
                            fontSize: '1.05rem',
                            fontWeight: 700,
                            padding: '14px',
                            borderRadius: '16px',
                            boxShadow: '0 8px 20px rgba(140,233,154,0.3)',
                            width: '100%',
                            gap: '8px',
                          }}
                        >
                          <Gift size={16} />
                          <span>Confirm & Place Order</span>
                          <ChevronRight size={15} />
                        </MagneticButton>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
