import React from 'react';
import { invitationConfig } from '../config/invitationConfig';
import {
  LotusMotif,
  DiyaMotif,
  KalashMotif
} from './motifs/TraditionalMotifs';
import { ChevronUp, Heart, Sparkles, Share2, Printer } from 'lucide-react';

export const FooterSection = ({ onShareClick, onPrintClick }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-section pt-4 pb-3 position-relative" style={{ background: 'var(--maroon-gradient)' }}>
      <div className="container text-center pt-2" data-reveal="up-to-bottom">
        {/* Sacred Kalash & Diyas */}
        <div className="d-flex justify-content-center align-items-center gap-4 mb-3">
          <DiyaMotif size={42} />
          <KalashMotif size={64} />
          <DiyaMotif size={42} />
        </div>

        {/* Warm Cartoon Family Portrait */}
        <div className="my-3 mx-auto px-2" style={{ maxWidth: '460px' }}>
          <img
            src={`${import.meta.env.BASE_URL}family-portrait.jpg`}
            alt="Medapati Family Warmly Welcomes You"
            className="img-fluid mx-auto d-block rounded-4"
            style={{
              width: '100%',
              maxHeight: '340px',
              objectFit: 'cover',
              objectPosition: 'top center',
              border: '2px solid rgba(212, 175, 55, 0.8)',
              boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45), 0 0 22px rgba(212, 175, 55, 0.25)'
            }}
          />
        </div>

        {/* Shloka Quote */}
        <div className="my-3 px-3">
          <blockquote className="font-royal fs-5 fst-italic mb-1" style={{ color: '#FFE58F' }}>
            {invitationConfig.footer.quote}
          </blockquote>
          <p className="font-editorial small mb-0" style={{ color: 'rgba(255, 248, 231, 0.88)' }}>
            {invitationConfig.footer.quoteTranslation}
          </p>
        </div>

        <div className="gold-divider-line my-4 mx-auto" style={{ maxWidth: '400px' }} />

        {/* Thank You Note */}
        <div className="px-3 my-3">
          <span className="font-script fs-2 text-warning d-block">
            Your presence will make our celebration more special
          </span>
          <p className="font-sans text-light small mx-auto my-2" style={{ maxWidth: '600px', opacity: '0.9' }}>
            {invitationConfig.footer.closingMessage}
          </p>
        </div>

        {/* Sign-off */}
        <div className="my-3">
          <div className="font-sans small text-warning text-uppercase letter-spacing-1">
            {invitationConfig.footer.gratitude}
          </div>
          <h4 className="font-royal text-white fw-bold mt-1 hosts-single-line">
            {invitationConfig.family.hosts}
          </h4>
          <div className="font-telugu small" style={{ color: '#F6D983' }}>
            {invitationConfig.family.hostsTelugu}
          </div>
          <div className="font-sans text-light small opacity-75 mt-1">
            {invitationConfig.family.familySignature}
          </div>
        </div>

        {/* Share & Print Action Controls */}
        <div className="mt-4 pt-2 d-flex flex-wrap justify-content-center gap-3 no-print">
          {onShareClick && (
            <button
              onClick={onShareClick}
              className="btn btn-sm btn-royal-gold rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2 border-0 shadow-sm"
              title="Share Invitation on WhatsApp"
            >
              <Share2 size={16} />
              <span>Share Invitation</span>
            </button>
          )}

          {onPrintClick && (
            <button
              onClick={onPrintClick}
              className="btn btn-sm btn-outline-warning rounded-pill px-4 py-2 d-inline-flex align-items-center gap-2 text-warning"
              title="Print or Save Invitation as PDF"
            >
              <Printer size={16} />
              <span>Print / Save PDF</span>
            </button>
          )}
        </div>

        {/* Back to top button */}
        <div className="mt-4 pt-2 no-print">
          <button
            onClick={scrollToTop}
            className="btn btn-sm btn-outline-warning rounded-circle p-2 text-warning"
            title="Scroll to top"
            aria-label="Back to top"
            style={{ width: '40px', height: '40px' }}
          >
            <ChevronUp size={20} />
          </button>
        </div>

        {/* Copyright / Auspicious blessing */}
        <div className="mt-4 pt-3 px-2 mx-auto border-top border-warning border-opacity-25 small font-sans" style={{ color: '#FFF8E7', maxWidth: '540px' }}>
          <div className="text-center" style={{ lineHeight: '1.5' }}>
            Designed with <Heart size={13} className="text-danger fill-danger mx-1 align-text-bottom" /> for Medapati Family Gruha Pravesham • 2026
          </div>
          <div className="mt-1 font-telugu" style={{ fontSize: '0.76rem', color: '#FFE58F' }}>
            ॥ శుభమస్తు • అవిఘ్నమస్తు • ఐశ్వర్యమస్తు ॥
          </div>
        </div>
      </div>
    </footer>
  );
};
