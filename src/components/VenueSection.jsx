import React, { useState } from 'react';
import { invitationConfig } from '../config/invitationConfig';
import { 
  MapPin, 
  Navigation, 
  Copy, 
  Check, 
  ExternalLink, 
  Compass, 
  Car 
} from 'lucide-react';
import { LotusMotif, OrnateCorner } from './motifs/TraditionalMotifs';

export const VenueSection = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(invitationConfig.venue.fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = invitationConfig.venue.fullAddress;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section id="venue" className="venue-section py-3">
      <div className="container" style={{ maxWidth: '820px' }}>
        {/* Section Title */}
        <div className="text-center mb-2" data-reveal="top-to-bottom">
          <div className="d-flex align-items-center justify-content-center gap-2 mb-1">
            <LotusMotif size={16} />
            <span className="font-royal text-gold-deep fw-bold text-uppercase letter-spacing-2" style={{ fontSize: '0.7rem' }}>
              Ceremony Location
            </span>
            <LotusMotif size={16} />
          </div>
          <h2 className="font-decorative text-maroon-royal fs-4 fw-bold mb-0">
            Venue & Directions
          </h2>
          <h3 className="font-telugu text-gold-deep mt-1 mb-0" style={{ fontSize: '0.9rem' }}>
            వేదిక వివరాలు & మార్గదర్శనం
          </h3>
        </div>

        <div className="row g-4 align-items-stretch justify-content-center">
          {/* Address Information (Card-Free) */}
          <div className="col-12 col-lg-5 text-center text-lg-start" data-reveal="left-to-right" data-reveal-delay="1">
            <div className="h-100 py-2 px-2 px-md-3 d-flex flex-column justify-content-between position-relative">

              <div>
                <div className="d-inline-flex p-3 rounded-circle bg-warning bg-opacity-25 text-warning-emphasis mb-3 mx-auto mx-lg-0">
                  <MapPin size={32} className="text-maroon-royal" />
                </div>

                {/* Home Name */}
                <h3 className="font-decorative text-maroon-royal fs-3 fw-bold mb-1">
                  {invitationConfig.venue.homeName}
                </h3>
                <div className="font-telugu text-gold-deep fw-semibold fs-6 mb-3">
                  నూతన నివాసం
                </div>

                <div className="gold-divider-line mb-3" />

                {/* Address Details */}
                <div className="venue-address-block mb-3">
                  <p className="font-royal fs-6 text-maroon-dark fw-bold mb-1">
                    {invitationConfig.venue.plotDetails}
                  </p>
                  <p className="font-sans text-muted mb-1">
                    {invitationConfig.venue.street}
                  </p>
                  {invitationConfig.venue.landmark && (
                    <p className="font-sans text-muted mb-1">
                      <strong className="text-dark">Landmark:</strong> {invitationConfig.venue.landmark}
                    </p>
                  )}
                  <p className="font-sans text-dark fw-semibold mb-0">
                    {invitationConfig.venue.city}, {invitationConfig.venue.state} - {invitationConfig.venue.pincode}
                  </p>
                </div>

                {/* Helpful notes (parking, assistance) */}
                <div className="p-3 rounded-3 small text-muted font-sans my-3" style={{ background: 'rgba(255, 248, 231, 0.08)', border: '1px solid rgba(212, 175, 55, 0.35)' }}>
                  <div className="d-flex align-items-center gap-2 text-maroon-royal fw-bold mb-1">
                    <Car size={16} />
                    <span>Valet & Guest Parking Available</span>
                  </div>
                  Dedicated parking space is arranged for all guests near the residence in Anakapalle.
                </div>
              </div>

              {/* Action Buttons */}
              <div className="d-flex flex-wrap gap-2 mt-3 pt-2">
                <a
                  href={invitationConfig.venue.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-royal-gold flex-grow-1 text-center py-2 px-3 small d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <Navigation size={16} />
                  <span>Get Directions</span>
                  <ExternalLink size={14} />
                </a>

                <button
                  onClick={handleCopyAddress}
                  className="btn-royal-outline flex-grow-1 py-2 px-3 small d-inline-flex align-items-center justify-content-center gap-2"
                >
                  {copied ? (
                    <>
                      <Check size={16} className="text-success" />
                      <span className="text-success fw-bold">Address Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Google Map Embed (Frameless) */}
          <div className="col-12 col-lg-7" data-reveal="top-to-bottom" data-reveal-delay="2">
            <div className="royal-map-frame h-100 position-relative d-flex flex-column bg-white">
              <div className="d-flex align-items-center justify-content-between p-2 px-3 bg-light rounded-top-3 border-bottom border-warning-subtle">
                <span className="font-royal small fw-bold text-maroon-royal d-flex align-items-center gap-2">
                  <Compass size={16} className="text-gold-antique" />
                  Live Navigation Map
                </span>
                <a
                  href={invitationConfig.venue.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="small text-decoration-none text-gold-deep font-sans fw-semibold hover-gold"
                >
                  Open in Maps App ↗
                </a>
              </div>

              <div className="ratio ratio-16x9 flex-grow-1 rounded-bottom-3 overflow-hidden border border-cream-border">
                <iframe
                  title="Venue Google Maps Location"
                  src={invitationConfig.venue.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="p-2 text-center text-muted small font-sans mt-1">
                📍 Tap map or click "Get Directions" for turn-by-turn navigation via Google Maps or Apple Maps.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
