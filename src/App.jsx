// src/App.jsx
// Root application component. Orchestrates all page sections.
// To add a new section (e.g., Act I, Quiz): 
//   1. Create the component in /src/components/
//   2. Add its nav entry to /src/data/characterData.js navSections
//   3. Import and place it below

import NavBar from './components/NavBar.jsx';
import HeroSection from './components/HeroSection.jsx';
import CharacterMap from './components/CharacterCard.jsx';
import PistolNav from './components/PistolNav.jsx';
import Timeline from './components/Timeline.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="noise-overlay relative min-h-screen">
      {/* Sticky navigation — fades in after scroll */}
      <NavBar />

      {/* ── Sections ─────────────────────────────────────── */}

      {/* 1. Hero / Prelude */}
      <HeroSection />

      {/* Section divider */}
      <SectionDivider />

      {/* 2. Character Web */}
      <CharacterMap />

      {/* Section divider */}
      <SectionDivider crimson />

      {/* 3. The General's Pistols — symbolic prop + nav */}
      <PistolNav />

      {/* Section divider */}
      <SectionDivider />

      {/* 4. Timeline of Domestic Boredom */}
      <Timeline />

      {/* ── Add new sections here ─────────────────────────
          e.g.: <ActOne />
                <QuizSection />
      ─────────────────────────────────────────────────── */}

      <Footer />
    </div>
  );
}

// Thin ornamental divider between sections
function SectionDivider({ crimson = false }) {
  return (
    <div className="flex items-center justify-center py-2 px-8 opacity-40">
      <div className="flex-1 h-px" style={{ background: crimson ? 'rgba(139,26,26,0.3)' : 'rgba(201,168,76,0.15)' }} />
      <div className="mx-4 text-xs" style={{ color: crimson ? 'rgba(139,26,26,0.6)' : 'rgba(201,168,76,0.3)' }}>◆</div>
      <div className="flex-1 h-px" style={{ background: crimson ? 'rgba(139,26,26,0.3)' : 'rgba(201,168,76,0.15)' }} />
    </div>
  );
}
