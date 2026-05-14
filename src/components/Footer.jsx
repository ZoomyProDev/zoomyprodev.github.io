// src/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="border-t border-gold/10 py-12 px-6 text-center">
      <div className="max-w-2xl mx-auto">
        <div className="ornament mb-4">Henrik Ibsen · Hedda Gabler · Premiered 31 January 1891</div>
        <p className="font-body text-sm text-ivory/25 italic leading-relaxed mb-4">
          "I only wanted to look into a human soul in its truest nakedness."
        </p>
        <div className="flex justify-center gap-2 text-gold/20 text-xs">
          <span>◆</span><span>An Educational Experience</span><span>◆</span>
        </div>
        <p className="font-mono text-xs text-ivory/15 mt-4">
          OSKAR SAMBANDAM · COLE SAMBURG · AUSTIN HOLLOMAN
        </p>
      </div>
    </footer>
  );
}
