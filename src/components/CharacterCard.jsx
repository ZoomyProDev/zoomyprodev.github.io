// src/components/CharacterCard.jsx
// Interactive character cards with flip-reveal for motivations, desires, and quotes.
// Designed to be fully modular — add new characters in characterData.js only.

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { characters } from '../data/characterData.js';
import { useInView } from '../hooks/useScrollProgress.js';

// ── Sub-components ──────────────────────────────────────────────────────────

function TabButton({ label, active, onClick, color }) {
  return (
    <button
      onClick={onClick}
      className={`font-mono text-xs tracking-widest uppercase px-3 py-1.5 transition-all duration-200 border-b-2
        ${active ? 'border-current' : 'border-transparent opacity-40 hover:opacity-70'}`}
      style={{ color: active ? color : undefined }}
    >
      {label}
    </button>
  );
}

function CharacterDetail({ char }) {
  const [tab, setTab] = useState('motivations');

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.3 }}
      className="mt-4"
      // Prevent clicks inside the detail panel from bubbling up to the
      // card's onClick, which would toggle the card closed and reset tab state.
      onClick={(e) => e.stopPropagation()}
    >
      {/* Tab nav */}
      <div className="flex gap-1 mb-4 border-b border-white/10 pb-0">
        {[
          { key: 'motivations', label: 'Drives' },
          { key: 'hiddenDesires', label: 'Shadows' },
          { key: 'keyQuotes', label: 'Quotes' },
        ].map(({ key, label }) => (
          <TabButton
            key={key}
            label={label}
            active={tab === key}
            onClick={() => setTab(key)}
            color={char.accentLight}
          />
        ))}
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -8 }}
          transition={{ duration: 0.2 }}
        >
          {tab === 'motivations' && (
            <ul className="space-y-2">
              {char.motivations.map((m, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-ivory/75 font-body leading-snug">
                  <span style={{ color: char.accentLight }} className="mt-1 text-xs shrink-0">◆</span>
                  {m}
                </li>
              ))}
            </ul>
          )}

          {tab === 'hiddenDesires' && (
            <div className="space-y-3">
              {char.hiddenDesires.map((d, i) => (
                <div key={i} className="pl-3" style={{ borderLeft: `2px solid ${char.accentColor}` }}>
                  <div className="font-mono text-xs tracking-widest uppercase mb-0.5" style={{ color: char.accentLight }}>
                    {d.label}
                  </div>
                  <p className="text-sm text-ivory/70 font-body leading-snug">{d.desc}</p>
                </div>
              ))}
            </div>
          )}

          {tab === 'keyQuotes' && (
            <div className="space-y-4">
              {char.keyQuotes.map((q, i) => (
                <div key={i}>
                  <blockquote className="font-body italic text-sm text-ivory/85 leading-relaxed mb-1"
                    style={{ borderLeft: `2px solid ${char.accentColor}`, paddingLeft: '0.75rem' }}>
                    "{q.text}"
                  </blockquote>
                  <p className="text-xs text-ivory/40 font-mono ml-4">{q.context}</p>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

// ── Main Component ───────────────────────────────────────────────────────────

export default function CharacterMap() {
  const [selected, setSelected] = useState(null);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, 0.1);

  const selectedChar = characters.find(c => c.id === selected);

  return (
    <section id="characters" ref={sectionRef} className="py-24 px-6 max-w-7xl mx-auto">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <div className="ornament mb-4">The Players</div>
        <h2 className="font-display text-5xl md:text-6xl font-bold text-ivory mb-4">
          Character Web
        </h2>
        <p className="font-body text-lg text-ivory/50 italic max-w-lg mx-auto">
          Each soul a cage-maker, each cage a mirror. Select a character to reveal their hidden architecture.
        </p>
      </motion.div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {characters.map((char, i) => {
          const isSelected = selected === char.id;
          return (
            <motion.div
              key={char.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              layout
            >
              <motion.div
                onClick={() => setSelected(isSelected ? null : char.id)}
                className={`card-noir ${char.colorClass} cursor-pointer p-6 transition-all duration-500 relative overflow-hidden group`}
                style={{
                  borderColor: isSelected ? `${char.accentColor}88` : undefined,
                  background: isSelected
                    ? `linear-gradient(135deg, rgba(30,26,20,1) 0%, rgba(20,14,10,1) 100%)`
                    : undefined,
                }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Accent glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(ellipse at 50% 0%, ${char.accentColor}22 0%, transparent 70%)` }}
                />

                {/* Top badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="ornament text-[10px]">{char.actor}</span>
                  <span className="text-xl">{char.symbol}</span>
                </div>

                {/* Name */}
                <h3 className="font-display text-2xl font-bold text-ivory mb-1 leading-tight">
                  {char.name}
                </h3>
                <div className="font-mono text-xs tracking-widest uppercase mb-4" style={{ color: char.accentLight }}>
                  {char.title}
                </div>

                {/* Tagline */}
                <p className="font-body italic text-sm text-ivory/55 leading-snug mb-4">
                  {char.tagline}
                </p>

                {/* Expand indicator */}
                <div className="flex items-center gap-2">
                  <div
                    className="h-px flex-1 transition-all duration-300"
                    style={{ background: isSelected ? char.accentColor : 'rgba(201,168,76,0.15)' }}
                  />
                  <motion.div
                    animate={{ rotate: isSelected ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-xs"
                    style={{ color: isSelected ? char.accentLight : 'rgba(201,168,76,0.4)' }}
                  >
                    ◆
                  </motion.div>
                </div>

                {/* Expanded detail panel */}
                <AnimatePresence>
                  {isSelected && <CharacterDetail char={char} />}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Relationship hint when a character is selected */}
      <AnimatePresence>
        {selectedChar && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="mt-8 text-center"
          >
            <p className="font-body text-sm text-ivory/30 italic">
              {selectedChar.name} is entangled with:{' '}
              {selectedChar.relationships.map(rid => {
                const r = characters.find(c => c.id === rid);
                return r?.name;
              }).join(', ')}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
