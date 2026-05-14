// src/components/Timeline.jsx
// Scroll-animated timeline of Hedda Gabler's events.
// Each event has an intensity score (1–8) that drives visual weight.
// Add new acts by extending timelineEvents in characterData.js.

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { timelineEvents, characters } from '../data/characterData.js';

// ── Single Event Card ─────────────────────────────────────────────────────────

function EventCard({ event, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.2, 1]);
  const x = useTransform(scrollYProgress, [0, 0.6], [index % 2 === 0 ? -40 : 40, 0]);

  const char = characters.find(c => c.id === event.characterFocus);
  const intensityPct = (event.intensity / 8) * 100;
  const isLeft = index % 2 === 0;

  // Color interpolation: gold (low) → crimson (high)
  const r = Math.round(139 * (event.intensity / 8) + 201 * (1 - event.intensity / 8));
  const g = Math.round(26 * (event.intensity / 8) + 168 * (1 - event.intensity / 8));
  const b = Math.round(26 * (event.intensity / 8) + 76 * (1 - event.intensity / 8));
  const eventColor = `rgb(${r},${g},${b})`;

  return (
    <div ref={ref} className={`flex items-center gap-6 ${isLeft ? 'flex-row' : 'flex-row-reverse'} mb-12`}>
      {/* Content card */}
      <motion.div
        style={{ opacity, x }}
        className="flex-1 card-noir p-6 relative overflow-hidden group cursor-default"
        whileHover={{ y: -3 }}
        transition={{ duration: 0.3 }}
      >
        {/* Intensity fill */}
        <div
          className="absolute bottom-0 left-0 h-0.5 transition-all duration-700"
          style={{ width: `${intensityPct}%`, background: `linear-gradient(to right, ${eventColor}44, ${eventColor})` }}
        />

        {/* Top row */}
        <div className="flex items-center justify-between mb-3">
          <div className="font-mono text-[10px] tracking-widest uppercase" style={{ color: eventColor }}>
            {event.act} · {event.time}
          </div>
          {/* Intensity dots */}
          <div className="flex gap-1">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full transition-all duration-300"
                style={{
                  background: i < event.intensity ? eventColor : '#2d2820',
                  opacity: i < event.intensity ? 1 : 0.3,
                }}
              />
            ))}
          </div>
        </div>

        {/* Title */}
        <h3 className="font-display text-xl font-bold text-ivory mb-2">{event.label}</h3>

        {/* Description */}
        <p className="font-body text-sm text-ivory/65 leading-relaxed mb-4">{event.description}</p>

        {/* Trap level */}
        <div
          className="flex items-start gap-2 rounded-sm px-3 py-2"
          style={{ background: `${eventColor}11`, border: `1px solid ${eventColor}33` }}
        >
          <span className="font-mono text-[10px]" style={{ color: eventColor }}>TRAP:</span>
          <span className="font-body italic text-xs text-ivory/60">{event.trapLevel}</span>
        </div>

        {/* Character focus badge */}
        {char && (
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div
              className="font-mono text-[9px] tracking-widest uppercase px-2 py-0.5 rounded-sm"
              style={{ background: `${char.accentColor}33`, border: `1px solid ${char.accentColor}55`, color: char.accentLight }}
            >
              {char.name}
            </div>
          </div>
        )}
      </motion.div>

      {/* Central node */}
      <div className="flex flex-col items-center shrink-0" style={{ width: 40 }}>
        <motion.div
          style={{ opacity }}
          className="w-4 h-4 rounded-full relative z-10"
          style={{
            background: `radial-gradient(circle at 35% 35%, ${eventColor}cc, ${eventColor}44)`,
            border: `2px solid ${eventColor}`,
            boxShadow: `0 0 12px ${eventColor}66`,
          }}
        />
      </div>

      {/* Spacer on the other side */}
      <div className="flex-1" />
    </div>
  );
}

// ── Main Timeline Component ───────────────────────────────────────────────────

export default function Timeline() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // The vertical line grows as you scroll
  const lineHeight = useTransform(scrollYProgress, [0.05, 0.95], ['0%', '100%']);

  return (
    <section id="timeline" ref={containerRef} className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="ornament mb-4">Four Acts · Tightening Noose</div>
          <h2 className="font-display text-5xl md:text-6xl font-bold text-ivory mb-4">
            Timeline of Boredom
          </h2>
          <p className="font-body text-lg text-ivory/50 italic max-w-lg mx-auto">
            Watch the trap close, act by act. Red intensity indicates proximity to the final shot.
          </p>
        </motion.div>

        {/* Timeline with growing center line */}
        <div className="relative">
          {/* Static gray line (full height) */}
          <div
            className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-px"
            style={{ background: 'rgba(201,168,76,0.08)' }}
          />
          {/* Animated fill line */}
          <motion.div
            className="absolute left-1/2 -translate-x-px top-0 w-px timeline-line origin-top"
            style={{ height: lineHeight }}
          />

          {/* Events */}
          {timelineEvents.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} />
          ))}
        </div>

        {/* Final act marker */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col items-center mt-8"
        >
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{
              background: 'radial-gradient(circle at 35% 35%, #b52525, #5c0f0f)',
              boxShadow: '0 0 24px rgba(139,26,26,0.6), 0 0 48px rgba(139,26,26,0.3)',
              border: '2px solid #8b1a1a',
            }}
          />
          <div className="ornament mt-4 text-crimson-light">Curtain</div>
        </motion.div>
      </div>
    </section>
  );
}
