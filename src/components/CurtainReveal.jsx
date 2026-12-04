import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';

const PLEAT_COUNT = 12;

export const CurtainReveal = ({ onComplete }) => {
  const [phase, setPhase] = useState('closed'); // 'closed' | 'opening' | 'fading' | 'done'

  useEffect(() => {
    // Brief pause on initial paint so the closed red velvet curtains are visible before parting
    const openTimer = setTimeout(() => {
      setPhase('opening');

      try {
        confetti({
          particleCount: 65,
          spread: 85,
          origin: { y: 0.45 },
          colors: ['#D4AF37', '#FFD700', '#B81420', '#FFFFFF', '#FF9933']
        });
      } catch {
        // Safe fallback if confetti fails
      }
    }, 320);

    // Begin fading out the curtain stage once curtains have parted
    const fadeTimer = setTimeout(() => {
      setPhase('fading');
    }, 2400);

    // Unmount completely after fade
    const doneTimer = setTimeout(() => {
      setPhase('done');
      if (onComplete) onComplete();
    }, 2950);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  if (phase === 'done') return null;

  const isOpening = phase === 'opening' || phase === 'fading';

  return (
    <div
      className={`curtain-stage no-print ${isOpening ? 'curtains-opening' : ''} ${phase === 'fading' ? 'curtains-fading' : ''}`}
      aria-hidden="true"
    >
      {/* Warm golden stage glow peeking through as curtains part */}
      <div className="curtain-center-glow" />

      {/* Top Royal Valance / Pelmet */}
      <div className="curtain-valance">
        <div className="curtain-rod" />
        <div className="curtain-valance-drapes">
          {Array.from({ length: 10 }).map((_, idx) => (
            <div key={idx} className="valance-swag" />
          ))}
        </div>
        <div className="curtain-valance-trim" />
      </div>

      {/* Left Red Velvet Curtain */}
      <div className="curtain-panel curtain-panel-left">
        <div className="curtain-pleats">
          {Array.from({ length: PLEAT_COUNT }).map((_, idx) => (
            <div key={idx} className="curtain-pleat" />
          ))}
        </div>
        <div className="curtain-velvet-sheen" />
        <div className="curtain-inner-border curtain-border-left" />
      </div>

      {/* Right Red Velvet Curtain */}
      <div className="curtain-panel curtain-panel-right">
        <div className="curtain-pleats">
          {Array.from({ length: PLEAT_COUNT }).map((_, idx) => (
            <div key={idx} className="curtain-pleat" />
          ))}
        </div>
        <div className="curtain-velvet-sheen" />
        <div className="curtain-inner-border curtain-border-right" />
      </div>
    </div>
  );
};
