import React, { useState, useRef, useEffect } from 'react';
import { invitationConfig } from './config/invitationConfig';
import { WelcomeScreen } from './components/WelcomeScreen';
import { InvitationSection } from './components/InvitationSection';
import { CountdownTimer } from './components/CountdownTimer';
import { EventDetails } from './components/EventDetails';
import { VenueSection } from './components/VenueSection';
import { RsvpSection } from './components/RsvpSection';
import { FooterSection } from './components/FooterSection';
import { ShareModal } from './components/ShareModal';
import { PdfExportModal } from './components/PdfExportModal';
import { Volume2, VolumeX } from 'lucide-react';

export function App() {
  const [isEntered, setIsEntered] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);

  const audioRef = useRef(null);

  // Toggle festive background audio
  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlayingMusic) {
      audioRef.current.pause();
      setIsPlayingMusic(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlayingMusic(true))
        .catch((err) => {
          console.warn("Audio play prevented by browser:", err);
          setIsPlayingMusic(false);
        });
    }
  };

  // Start music upon welcome screen button click
  const handleStartMusic = () => {
    if (!audioRef.current) return;
    audioRef.current.play()
      .then(() => setIsPlayingMusic(true))
      .catch(() => {
        // Autoplay may need direct user toggle
      });
  };

  return (
    <div className="indian-pattern-bg min-vh-100 position-relative text-dark">
      {/* Background Traditional Music Audio Element */}
      <audio
        ref={audioRef}
        src={invitationConfig.audio.url}
        loop
        preload="auto"
      />

      {/* 1. Welcome Screen with Royal Parting Curtains */}
      <WelcomeScreen
        isEntered={isEntered}
        onEnterInvitation={() => setIsEntered(true)}
        onStartMusic={handleStartMusic}
      />

      {/* Main Content Area */}
      <main className="main-invitation-content">
        {/* 2. Invitation Section (Temple Arch, Ganesha, Family Names, Auspicious Note) */}
        <InvitationSection />

        {/* 5. Live Countdown Timer */}
        <CountdownTimer />

        {/* 3. Event Details & Rituals Timeline (Ganapathi Pooja, Muhurtham, Lunch) */}
        <EventDetails />

        {/* 4. Venue & Google Maps Integration */}
        <VenueSection />

        {/* 6. RSVP with WhatsApp Integration & Blessings */}
        <RsvpSection />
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
