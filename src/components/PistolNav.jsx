// src/components/PistolNav.jsx
// The General's Pistols — a symbolic, scroll-driven progress tracker
// and navigation trigger. Two SVG pistols that "charge" as you read.

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollProgress } from '../hooks/useScrollProgress.js';
import { navSections } from '../data/characterData.js';

// ── SVG Pistol Illustration ──────────────────────────────────────────────────

function PistolSVG({ filled = false, mirrored = false, glowing = false }) {
  return (
    <svg
      viewBox="0 0 120 50"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        transform: mirrored ? 'scaleX(-1)' : 'none',
        filter: glowing ? 'drop-shadow(0 0 8px rgba(139,26,26,0.8)) drop-shadow(0 0 16px rgba(139,26,26,0.4))' : 'drop-shadow(0 2px 4px rgba(0,0,0,0.8))',
        transition: 'filter 0.5s ease',
      }}
    >
      {/* Barrel */}
      <rect x="10" y="18" width="65" height="8" rx="2"
        fill={filled ? '#8b1a1a' : '#2d2820'}
        stroke={filled ? '#b52525' : '#5c4a28'}
        strokeWidth="1"
      />
      {/* Muzzle */}
      <rect x="4" y="17" width="9" height="10" rx="1.5"
        fill={filled ? '#6b0f0f' : '#1e1a14'}
        stroke={filled ? '#8b1a1a' : '#3d3628'}
        strokeWidth="1"
      />
      {/* Hammer back */}
      <rect x="75" y="13" width="5" height="8" rx="1"
        fill={filled ? '#5c0f0f' : '#1e1a14'}
        stroke={filled ? '#8b1a1a' : '#3d3628'}
        strokeWidth="1"
      />
      {/* Trigger guard */}
      <path d="M70 26 Q80 35 90 26" fill="none"
        stroke={filled ? '#8b1a1a' : '#3d3628'}
        strokeWidth="1.5"
      />
      {/* Trigger */}
      <line x1="80" y1="26" x2="80" y2="33"
        stroke={filled ? '#b52525' : '#5c4a28'}
        strokeWidth="1.5"
      />
      {/* Grip */}
      <path d="M70 26 L72 46 Q78 50 84 46 L88 26 Z"
        fill={filled ? '#5c0f0f' : '#12100d'}
        stroke={filled ? '#8b1a1a' : '#2d2820'}
        strokeWidth="1"
      />
      {/* Grip wood lines */}
      {[30, 33, 36, 39, 42].map(y => (
        <line key={y} x1="72" y1={y} x2="87" y2={y}
          stroke={filled ? '#8b1a1a22' : '#3d362822'}
          strokeWidth="0.5"
        />
      ))}
      {/* Ornamental engraving on barrel */}
      <path d="M20 20 Q30 18 40 20 Q50 22 60 20"
        fill="none"
        stroke={filled ? '#c9a84c44' : '#c9a84c22'}
        strokeWidth="0.5"
      />
      {/* Sight */}
      <rect x="12" y="16" width="3" height="3" rx="0.5"
        fill={filled ? '#c9a84c' : '#5c4a28'}
      />
    </svg>
  );
}

// ── Progress Bar ─────────────────────────────────────────────────────────────

function ProgressChambers({ progress }) {
  const chambers = 6;
  const filled = Math.round(progress * chambers);

  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: chambers }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{
            scale: i < filled ? 1 : 0.7,
            opacity: i < filled ? 1 : 0.3,
          }}
          transition={{ delay: i * 0.05, duration: 0.3 }}
          className="rounded-full"
          style={{
            width: 8,
            height: 8,
            background: i < filled
              ? `radial-gradient(circle at 35% 35%, #b52525, #5c0f0f)`
              : '#2d2820',
            border: `1px solid ${i < filled ? '#8b1a1a' : '#3d3628'}`,
            boxShadow: i < filled ? '0 0 6px rgba(139,26,26,0.6)' : 'none',
          }}
        />
      ))}
      <span className="font-mono text-xs text-ivory/30 ml-2">
        {Math.round(progress * 100)}%
      </span>
    </div>
  );
}

// ── Main Component ───────────────────────────────────────────────────────────

export default function PistolNav() {
  const { progress } = useScrollProgress();
  const [tooltip, setTooltip] = useState(null);
  const [fired, setFired] = useState(false);
  const isCharged = progress >= 0.95;

  const handleFire = () => {
    if (!isCharged) return;
    setFired(true);
    setTimeout(() => setFired(false), 1200);
    // Scroll back to top as a dramatic "reset"
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section id="pistols" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="ornament mb-4">Symbolic Prop</div>
          <h2 className="font-display text-5xl md:text-6xl font-bold text-ivory mb-4">
            The General's Pistols
          </h2>
          <p className="font-body text-lg text-ivory/50 italic max-w-lg mx-auto">
            Inherited from her father. The only legacy Hedda values. The only freedom left to her.
          </p>
        </div>

        {/* Main pistol display */}
        <div className="card-noir p-10 relative overflow-hidden">
          {/* Velvet texture suggestion */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(139,26,26,0.06) 0%, transparent 70%)' }}
          />

          {/* Case label */}
          <div className="text-center mb-8">
            <div className="ornament">General Gabler · Service Pistols · Pair</div>
          </div>

          {/* The two pistols */}
          <div className="flex items-center justify-center gap-8 md:gap-20 mb-8">
            {/* Left pistol */}
            <motion.div
              className={`w-40 md:w-48 ${progress < 0.5 ? 'pistol-idle' : ''}`}
              animate={fired ? { x: [-2, 4, -4, 2, 0], rotate: [-3, 3, -2, 1, 0] } : {}}
              transition={{ duration: 0.4 }}
            >
              <PistolSVG filled={progress >= 0.25} mirrored={false} glowing={isCharged} />
            </motion.div>

            {/* Center chamber display */}
            <div className="flex flex-col items-center gap-4">
              <div className="ornament text-[10px]">Reading Progress</div>
              <ProgressChambers progress={progress} />

              {/* Fire button — only active when fully read */}
              <AnimatePresence>
                {isCharged ? (
                  <motion.button
                    key="fire"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    onClick={handleFire}
                    className="mt-2 px-5 py-2 font-mono text-xs tracking-widest uppercase transition-all duration-300"
                    style={{
                      border: '1px solid rgba(139,26,26,0.6)',
                      color: '#b52525',
                      background: 'rgba(139,26,26,0.1)',
                    }}
                    whileHover={{ background: 'rgba(139,26,26,0.2)', boxShadow: '0 0 20px rgba(139,26,26,0.3)' }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {fired ? '· · · SHOT · · ·' : 'Pull the Trigger'}
                  </motion.button>
                ) : (
                  <motion.div
                    key="unloaded"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-2 font-mono text-[10px] text-ivory/20 tracking-widest text-center"
                  >
                    Read to charge the pistol
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right pistol — mirrored */}
            <motion.div
              className={`w-40 md:w-48 ${progress < 0.5 ? 'pistol-idle' : ''}`}
              style={{ animationDelay: '3s' }}
              animate={fired ? { x: [2, -4, 4, -2, 0], rotate: [3, -3, 2, -1, 0] } : {}}
              transition={{ duration: 0.4 }}
            >
              <PistolSVG filled={progress >= 0.5} mirrored={true} glowing={isCharged} />
            </motion.div>
          </div>

          {/* Shot flash effect */}
          <AnimatePresence>
            {fired && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.9, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'rgba(139,26,26,0.15)', backdropFilter: 'blur(2px)' }}
              />
            )}
          </AnimatePresence>

          {/* Navigation uses */}
          <div className="border-t border-gold/10 pt-6 mt-4">
            <div className="ornament text-center mb-4">Navigate the Play</div>
            <div className="flex flex-wrap justify-center gap-3">
              {navSections.map((s) => (
                <button
                  key={s.id}
                  onMouseEnter={() => setTooltip(s.id)}
                  onMouseLeave={() => setTooltip(null)}
                  onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' })}
                  className="relative px-4 py-1.5 font-mono text-xs tracking-widest uppercase transition-all duration-300"
                  style={{
                    border: '1px solid rgba(201,168,76,0.2)',
                    color: tooltip === s.id ? '#c9a84c' : 'rgba(201,168,76,0.5)',
                    background: tooltip === s.id ? 'rgba(201,168,76,0.08)' : 'transparent',
                  }}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Quote beneath */}
        <motion.blockquote
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 1 }}
          className="text-center mt-8 font-body italic text-ivory/35 text-lg"
        >
          "There is something beautiful in all this. There really is. To have the courage to do it."
          <cite className="block font-mono not-italic text-xs text-ivory/20 mt-2 tracking-widest">— Hedda Gabler</cite>
        </motion.blockquote>
      </div>
    </section>
  );
}
