// src/components/HeroSection.jsx
import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden"
      style={{ position: 'relative', zIndex: 1 }}
    >
      {/* Background radial gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 60%, #1a0a0a 0%, #0a0806 100%)',
        }}
      />

      {/* Decorative corner lines */}
      {['top-8 left-8', 'top-8 right-8', 'bottom-8 left-8', 'bottom-8 right-8'].map((pos, i) => (
        <div
          key={i}
          className={`absolute ${pos} w-12 h-12 pointer-events-none`}
          style={{
            borderTop: i < 2 ? '1px solid rgba(201,168,76,0.2)' : 'none',
            borderBottom: i >= 2 ? '1px solid rgba(201,168,76,0.2)' : 'none',
            borderLeft: i % 2 === 0 ? '1px solid rgba(201,168,76,0.2)' : 'none',
            borderRight: i % 2 === 1 ? '1px solid rgba(201,168,76,0.2)' : 'none',
          }}
        />
      ))}

      {/* Ornamental top */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="ornament mb-8"
        style={{ opacity: 1, position: 'relative', zIndex: 10 }}
      >
        Henrik Ibsen · 1891 · A Study in Entrapment
      </motion.div>

      {/* Main Title */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="font-display font-black text-7xl md:text-9xl italic leading-none mb-4"
        style={{
          opacity: 1,
          background: 'linear-gradient(135deg, #e4c76b 0%, #c9a84c 40%, #9b7d30 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          textShadow: 'none',
          filter: 'drop-shadow(0 0 40px rgba(201,168,76,0.3))',
          color: 'transparent'
        }}
      >
        Hedda
      </motion.h1>
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="font-display font-black text-7xl md:text-9xl leading-none mb-10"
        style={{ color: '#f5f0e8', letterSpacing: '-0.02em', position: 'relative', zIndex: 10 }}
      >
        Gabler
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="font-body text-xl md:text-2xl text-ivory/60 italic max-w-xl leading-relaxed mb-12"
        style={{ position: 'relative', zIndex: 10 }}
      >
        An immersive exploration of power, entrapment, and the desire for a beautiful death.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
        className="flex gap-6 flex-wrap justify-center"
        style={{ position: 'relative', zIndex: 10 }}
      >
        <button
          className="btn-gold"
          onClick={() => document.getElementById('characters')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Meet the Characters
        </button>
        <button
          className="btn-gold"
          style={{ borderColor: 'rgba(139,26,26,0.5)', color: '#b52525' }}
          onClick={() => document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Trace the Trap
        </button>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="ornament text-xs">scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, rgba(201,168,76,0.5), transparent)' }}
        />
      </motion.div>
    </section>
  );
}
