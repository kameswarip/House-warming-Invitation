import React, { useState, useRef, useEffect } from 'react';
import { indianMusicPlayer } from './utils/indianMusicPlayer';
import { CurtainReveal } from './components/CurtainReveal';
import { RoyalBorderFrame } from './components/RoyalBorderFrame';
import { MangoToran } from './components/motifs/TraditionalMotifs';
import { InvitationSection } from './components/InvitationSection';
import { CountdownTimer } from './components/CountdownTimer';
import { EventDetails } from './components/EventDetails';
import { VenueSection } from './components/VenueSection';
import { FooterSection } from './components/FooterSection';
import { ShareModal } from './components/ShareModal';
import { PdfExportModal } from './components/PdfExportModal';
import { Volume2, VolumeX } from 'lucide-react';

export function App() {
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);

  const userToggledMusicRef = useRef(false);

  // Always start at the top of the page on reload
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  // Auto-start auspicious Raga Hamsadhwani flute on first user interaction (unless muted)
  useEffect(() => {
    const startOnFirstInteraction = () => {
      if (userToggledMusicRef.current || indianMusicPlayer.isPlaying) return;
      indianMusicPlayer
        .start()
        .then(() => setIsPlayingMusic(true))
        .catch(() => {});
    };

    window.addEventListener('pointerdown', startOnFirstInteraction, { once: true });
    window.addEventListener('keydown', startOnFirstInteraction, { once: true });

    return () => {
      window.removeEventListener('pointerdown', startOnFirstInteraction);
      window.removeEventListener('keydown', startOnFirstInteraction);
      indianMusicPlayer.stop();
    };
  }, []);

  // Bidirectional scroll-reveal observer (animates on both scroll down & scroll up)
  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]');
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          } else {
            entry.target.classList.remove('is-visible');
          }
        });
      },
      {
        threshold: 0.02,
        rootMargin: '50px 0px 50px 0px',
      }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Toggle festive Raga Hamsadhwani background audio
  const toggleMusic = () => {
    userToggledMusicRef.current = true;
    if (isPlayingMusic) {
      indianMusicPlayer.stop();
      setIsPlayingMusic(false);
    } else {
      indianMusicPlayer
        .start()
        .then(() => setIsPlayingMusic(true))
        .catch((err) => {
          console.warn("Audio play prevented by browser:", err);
          setIsPlayingMusic(false);
        });
    }
  };

  return (
    <div className="indian-pattern-bg min-vh-100 position-relative text-dark">

      {/* 1. Realistic Red Velvet Curtains Opening on Page Load */}
      <CurtainReveal />

      {/* Traditional Temple & Floral Outline Border Frame */}
      <RoyalBorderFrame />

      {/* Main Content Area */}
      <main className="main-invitation-content">
        {/* Sticky Top Banthi Puvvula Thoranam */}
        <div className="sticky-toran-header no-print">
          <MangoToran />
        </div>

        {/* 2. Invitation Section (Temple Arch, Ganesha, Family Names, Auspicious Note) */}
        <InvitationSection />

        {/* 5. Live Countdown Timer */}
        <CountdownTimer />

        {/* 3. Event Details & Rituals Timeline (Ganapathi Pooja, Muhurtham, Lunch) */}
        <EventDetails />

        {/* 4. Venue & Google Maps Integration */}
        <VenueSection />
      </main>

      {/* 7. Footer with Family Blessings, Sign-off, Share & Print */}
      <FooterSection 
        onShareClick={() => setIsShareModalOpen(true)}
        onPrintClick={() => setIsPdfModalOpen(true)}
      />

      {/* Floating Traditional Music Controller in Bottom-Right */}
      <button
        onClick={toggleMusic}
        className="floating-audio-control no-print"
        aria-label="Toggle festive Indian music"
        title={isPlayingMusic ? "Mute Festive Music" : "Play Festive Shehnai/Nadaswaram"}
      >
        {isPlayingMusic ? (
          <>
            <Volume2 size={18} className="text-warning" />
            <span className="d-none d-sm-inline">Music: Playing</span>
          </>
        ) : (
          <>
            <VolumeX size={18} />
            <span className="d-none d-sm-inline">Music: Paused</span>
          </>
        )}
      </button>

      {/* Modals */}
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
      />

      <PdfExportModal
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
      />
    </div>
  );
}

export default App;
