import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  GaneshaMotif, 
  DiyaMotif, 
  OrnateCorner 
} from './motifs/TraditionalMotifs';
import { invitationConfig } from '../config/invitationConfig';
import { Sparkles, HeartHandshake } from 'lucide-react';

export const WelcomeScreen = ({ isEntered, onEnterInvitation, onStartMusic }) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleUntieThread = (e) => {
    if (e) e.stopPropagation();
    if (isOpening) return;

    setIsOpening(true);
    
    // Confetti shower as the sacred thread unties
    try {
      confetti({
        particleCount: 80,
        spread: 90,
        origin: { y: 0.5 },
        colors: ['#D4AF37', '#FFD700', '#8B1E3F', '#FFFFFF', '#FF8C00']
      });
    } catch {
      // safe fallback
    }

    // Play traditional festive music
    if (onStartMusic) {
      onStartMusic();
    }

    // Fast and snappy: reveal the main invitation immediately
    setTimeout(() => {
      onEnterInvitation();
    }, 750);
  };

  if (isEntered) return null;

  return (
    <div 
      className={`card-welcome-stage ${isOpening ? 'stage-dismissed' : ''}`}
      onClick={handleUntieThread}
    >
      {/* 3D Gatefold Card Container */}
      <div className={`royal-folded-card-wrapper ${isOpening ? 'card-opening' : ''}`}>
        
        {/* Inside Card Face (Immediately visible when flaps swing open - ZERO blank space!) */}
        <div className="card-inner-content p-3 p-md-4 text-center d-flex flex-column align-items-center justify-content-center">
          <OrnateCorner position="top-left" />
          <OrnateCorner position="top-right" />
          <OrnateCorner position="bottom-left" />
          <OrnateCorner position="bottom-right" />

          <img
            src="/sacred-kalash.jpg"
            alt="Kalash"
            style={{ maxHeight: '120px', objectFit: 'contain' }}
            className="mb-2"
          />
          <div className="font-telugu text-maroon-royal fw-bold fs-5 mt-1">
            {invitationConfig.sacred.ganeshaTelugu}
          </div>
          <h2 className="font-decorative gold-text-metallic fs-4 fw-bold my-1 text-uppercase">
            GRUHA PRAVESHAM
          </h2>
          <div className="font-telugu text-maroon-royal small fw-bold">
            {invitationConfig.sacred.ceremonyTeluguTitle}
          </div>
          <div className="font-royal small text-dark mt-2 fw-semibold">
            {invitationConfig.family.hosts}
          </div>
          <div className="p-1 px-3 mt-2 rounded-pill bg-light border border-warning-subtle small font-royal text-maroon-royal fw-bold">
            📅 {invitationConfig.event.dateFormatted}
          </div>
        </div>

        {/* Card Flaps (Left & Right that fold open outward) */}
        <div className="card-flaps-container">
          
          {/* Left Flap */}
          <div className="card-flap card-flap-left p-3 d-flex flex-column justify-content-between text-center">
            <OrnateCorner position="top-left" />
            <OrnateCorner position="bottom-left" />

            <div className="mt-1">
              <DiyaMotif size={32} className="mx-auto mb-1 opacity-90" />
              <div className="font-telugu text-gold-deep small fw-bold" style={{ fontSize: '0.78rem' }}>
                {invitationConfig.sacred.ganeshaTelugu}
              </div>
            </div>

            <div className="my-auto py-2">
              <span className="font-script fs-4 text-gold-antique d-block">
                Auspicious
              </span>
              <div className="font-decorative gold-text-metallic fs-5 fw-bold text-uppercase">
                Gruha Pravesham
              </div>
              <div className="font-telugu text-maroon-royal fs-6 fw-bold mt-1">
                గృహప్రవేశ ఆహ్వానం
              </div>
            </div>

            <div className="mb-1">
              <div className="font-royal text-maroon-dark small fw-semibold" style={{ fontSize: '0.75rem' }}>
                {invitationConfig.family.hosts}
              </div>
            </div>
          </div>

          {/* Right Flap */}
          <div className="card-flap card-flap-right p-3 d-flex flex-column justify-content-between text-center">
            <OrnateCorner position="top-right" />
            <OrnateCorner position="bottom-right" />

            <div className="mt-1">
              <img
                src="/sacred-kalash.jpg"
                alt="Kalash"
                className="mx-auto mb-1 d-block"
                style={{ maxHeight: '55px', objectFit: 'contain' }}
              />
              <div className="font-royal text-gold-deep small fw-bold" style={{ fontSize: '0.78rem' }}>
                ॥ శుభమస్తు ॥
              </div>
            </div>

            <div className="my-auto py-2">
              <span className="font-script fs-4 text-gold-antique d-block">
                Ceremony Date
              </span>
              <div className="font-royal text-maroon-royal fw-bold fs-6">
                {invitationConfig.event.dateFormatted}
              </div>
              <div className="small text-muted font-sans mt-1" style={{ fontSize: '0.72rem' }}>
                📍 {invitationConfig.venue.homeName}
              </div>
            </div>

            <div className="mb-1">
              <div className="font-telugu text-gold-deep small fw-semibold" style={{ fontSize: '0.75rem' }}>
                {invitationConfig.sacred.blessingTelugu}
              </div>
            </div>
          </div>

        </div>

        {/* Sacred Golden Thread / Ribbon (Dori) Tied Horizontally Across Card */}
        <div 
          className="sacred-thread-container"
          onClick={handleUntieThread}
          title="Touch the sacred thread to untie and open the card"
        >
          {/* Golden Ribbon Line */}
          <div className="thread-cord-line" />

          {/* Center Golden Knot with Medallion */}
          <div className="thread-center-knot">
            <GaneshaMotif size={34} className="mx-auto" />
            <span className="font-royal fw-bold text-maroon-dark" style={{ fontSize: '0.6rem', letterSpacing: '0.05em' }}>
              UNTIE
            </span>
          </div>

          {/* Hanging Golden Silk Tassels */}
          <div className="thread-tassels">
            <div className="tassel-strand" />
            <div className="tassel-strand" />
          </div>

          {/* Touch / Click Hint */}
          <div className="touch-thread-hint">
            <Sparkles size={16} className="text-warning" />
            <span className="font-telugu text-maroon-royal fw-bold small">
              దారాన్ని తాకండి • Touch Thread to Open
            </span>
            <HeartHandshake size={16} className="text-maroon-royal" />
          </div>
        </div>

      </div>
    </div>
  );
};
