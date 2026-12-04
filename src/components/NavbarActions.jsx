import React, { useState } from 'react';
import {
  Share2,
  Printer,
  Volume2,
  VolumeX,
  MapPin,
  Calendar,
  Heart,
  RotateCcw,
  Sparkles
} from 'lucide-react';

export const NavbarActions = ({
  isPlaying,
  onToggleMusic,
  onShareClick,
  onPrintClick,
  onResetWelcome
}) => {
  return (
    <header className="top-action-bar sticky-top py-2 px-3 no-print">
      <div className="container-xl d-flex align-items-center justify-content-between flex-wrap gap-2">
        {/* Brand / Title shortcut */}
        <div className="d-flex align-items-center gap-2">
          <span className="font-decorative text-maroon-royal fw-bold fs-6">
            గృహప్రవేశం
          </span>
          <span className="text-gold-antique d-none d-sm-inline">•</span>
          <span className="font-royal text-gold-deep small fw-semibold d-none d-sm-inline">
            Gruha Pravesham
          </span>
        </div>

        {/* Quick in-page links */}
        <nav className="d-none d-md-flex align-items-center gap-3">
          <a href="#rituals" className="text-decoration-none text-maroon-dark small fw-semibold font-royal hover-gold">
            <Calendar size={14} className="me-1 text-gold-antique" />
            Rituals
          </a>
          <a href="#venue" className="text-decoration-none text-maroon-dark small fw-semibold font-royal hover-gold">
            <MapPin size={14} className="me-1 text-gold-antique" />
            Venue
          </a>
          <a href="#rsvp" className="text-decoration-none text-maroon-dark small fw-semibold font-royal hover-gold">
            <Heart size={14} className="me-1 text-gold-antique" />
            RSVP
          </a>
        </nav>

        {/* Action Controls */}
        <div className="d-flex align-items-center gap-2">
          {/* Replay Curtains */}
          <button
            onClick={onResetWelcome}
            className="btn btn-sm btn-outline-secondary rounded-pill py-1 px-2 d-flex align-items-center gap-1 font-royal text-maroon-dark border-cream-subtle"
            title="Re-open Royal Curtains"
            style={{ fontSize: '0.78rem' }}
          >
            <RotateCcw size={13} className="text-gold-antique" />
            <span className="d-none d-lg-inline">Curtains</span>
          </button>

          {/* Share Button */}
          <button
            onClick={onShareClick}
            className="btn btn-sm btn-royal-outline py-1 px-3 d-flex align-items-center gap-1"
            title="Share on WhatsApp"
            style={{ fontSize: '0.8rem' }}
          >
            <Share2 size={14} className="text-gold-deep" />
            <span>Share</span>
          </button>

          {/* Print / Save PDF Button */}
          <button
            onClick={onPrintClick}
            className="btn btn-sm btn-royal-gold py-1 px-3 d-flex align-items-center gap-1"
            title="Print or Save Invitation as PDF"
            style={{ fontSize: '0.8rem' }}
          >
            <Printer size={14} />
            <span className="d-none d-sm-inline">Print / PDF</span>
            <span className="d-sm-none">PDF</span>
          </button>

          {/* Music Toggle */}
          <button
            onClick={onToggleMusic}
            className={`btn btn-sm rounded-circle p-2 d-flex align-items-center justify-content-center ${isPlaying ? 'btn-warning text-dark shadow-sm' : 'btn-outline-secondary text-muted'
              }`}
            title={isPlaying ? 'Pause Festive Music' : 'Play Festive Music'}
            aria-label="Toggle festive music"
            style={{ width: '34px', height: '34px' }}
          >
            {isPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
        </div>
      </div>
    </header>
  );
};
