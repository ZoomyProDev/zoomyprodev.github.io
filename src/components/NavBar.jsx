// src/components/NavBar.jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navSections } from '../data/characterData.js';
import { useScrollProgress } from '../hooks/useScrollProgress.js';

export default function NavBar() {
  const [active, setActive] = useState('hero');
  const [visible, setVisible] = useState(false);
  const { scrollY } = useScrollProgress();

  useEffect(() => {
    setVisible(scrollY > 80);
  }, [scrollY]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setActive(id);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -60, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-3"
          style={{ background: 'linear-gradient(to bottom, rgba(10,8,6,0.97), rgba(10,8,6,0.85))', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(201,168,76,0.12)' }}
        >
          {/* Logo */}
          <div className="font-display text-gold text-sm tracking-widest uppercase italic">
            Hedda Gabler
          </div>

          {/* Nav Items */}
          <div className="flex items-center gap-8">
            {navSections.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                className={`font-mono text-xs tracking-widest uppercase transition-all duration-300 pb-0.5 border-b
                  ${active === s.id
                    ? 'text-gold border-gold'
                    : 'text-ivory/40 border-transparent hover:text-ivory/70 hover:border-ivory/20'}`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Right ornament */}
          <div className="text-gold/20 text-xs tracking-[0.3em] font-mono">◆ 1891 ◆</div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
