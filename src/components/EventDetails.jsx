import React from 'react';
import { invitationConfig } from '../config/invitationConfig';
import { 
  Sun, 
  Sparkles, 
  Flame, 
  Crown, 
  Flower2, 
  Utensils, 
  Calendar, 
  Clock, 
  CheckCircle2,
  CalendarPlus
} from 'lucide-react';
import { LotusMotif, DiyaMotif, RangoliDivider, OrnateCorner } from './motifs/TraditionalMotifs';

export const EventDetails = () => {
  // Helper to get matching icons
  const getRitualIcon = (iconName) => {
    switch (iconName) {
      case 'sun': return <Sun size={20} className="text-warning" />;
      case 'sparkles': return <Sparkles size={20} className="text-warning" />;
      case 'flame': return <Flame size={20} className="text-danger" />;
      case 'crown': return <Crown size={20} className="text-warning" />;
      case 'flower': return <Flower2 size={20} className="text-success" />;
      case 'utensils': return <Utensils size={20} className="text-primary" />;
      default: return <Clock size={20} className="text-gold-antique" />;
    }
  };

  // Generate real working Google Calendar link
  const createGoogleCalendarUrl = () => {
    // 2026-12-13 from 06:30 AM to 03:00 PM IST (01:00 UTC to 09:30 UTC)
    const startDate = "20261213T010000Z";
    const endDate = "20261213T093000Z";
    const title = encodeURIComponent(invitationConfig.event.calendarSummary);
    const details = encodeURIComponent(
      `${invitationConfig.event.calendarDescription}\n\nHost: ${invitationConfig.family.hosts}\nVenue: ${invitationConfig.venue.fullAddress}`
    );
    const location = encodeURIComponent(invitationConfig.venue.fullAddress);
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startDate}/${endDate}&details=${details}&location=${location}`;
  };

  // Download iCal (.ics) file
  const downloadIcsFile = () => {
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Gruha Pravesham Invitation//EN",
      "BEGIN:VEVENT",
      "UID:" + Date.now() + "@gruhapravesham.invitation",
      "DTSTAMP:20261129T000000Z",
      "DTSTART:20261213T010000Z",
      "DTEND:20261213T093000Z",
      `SUMMARY:${invitationConfig.event.calendarSummary}`,
      `DESCRIPTION:${invitationConfig.event.calendarDescription} \\nHosted by: ${invitationConfig.family.hosts}`,
      `LOCATION:${invitationConfig.venue.fullAddress}`,
      "STATUS:CONFIRMED",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', 'Gruha_Pravesham_Invitation.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="rituals" className="event-details-section py-3">
      <div className="container">
        {/* Section Heading */}
        <div className="text-center mb-2" data-reveal="up-to-bottom">
          <div className="d-flex align-items-center justify-content-center gap-2 mb-2">
            <LotusMotif size={24} />
            <span className="font-royal text-gold-deep small fw-bold text-uppercase letter-spacing-2">
              Auspicious Schedule & Program
            </span>
            <LotusMotif size={24} />
          </div>
          <h2 className="font-decorative text-maroon-royal fs-2 fs-md-1 fw-bold">
            Sacred Rituals & Timings
          </h2>
          <h3 className="font-telugu text-gold-deep fs-5 mt-1">
            శుభ ముహూర్తం & పూజా కార్యక్రమాలు
          </h3>
          <p className="font-editorial text-muted mx-auto fs-6" style={{ maxWidth: '600px' }}>
            We invite you to participate in these divine Vedic ceremonies and shower your auspicious blessings upon our new home.
          </p>
        </div>

        {/* Calendar Sync Action Banner */}
        <div className="text-center mb-3 no-print">
          <div className="d-inline-flex flex-wrap gap-2 justify-content-center">
            <a
              href={createGoogleCalendarUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-royal-gold rounded-pill px-3 py-2 d-inline-flex align-items-center gap-2"
            >
              <CalendarPlus size={16} />
              <span>Add to Google Calendar</span>
            </a>
            <button
              onClick={downloadIcsFile}
              className="btn btn-sm btn-royal-outline rounded-pill px-3 py-2 d-inline-flex align-items-center gap-2"
            >
              <Calendar size={16} />
              <span>Download iCal / Outlook</span>
            </button>
          </div>
        </div>

        {/* Sacred Vertical Rituals Timeline (Card-Free) */}
        <div className="sacred-timeline">
          {invitationConfig.rituals.map((ritual, index) => (
            <div
              key={index}
              className={`sacred-timeline-item ${ritual.isMuhurtham ? 'is-muhurtham' : ''}`}
              data-reveal={index % 2 === 0 ? 'up-to-bottom' : 'right-to-bottom'}
              data-reveal-delay={(index % 3) + 1}
            >
              <div className="sacred-timeline-node">
                {getRitualIcon(ritual.icon)}
              </div>

              <div className="d-flex flex-column flex-sm-row align-items-start align-items-sm-center gap-3">
                {ritual.image && (
                  <img
                    src={`${import.meta.env.BASE_URL}${ritual.image}`}
                    alt={ritual.title}
                    className="rounded-3 flex-shrink-0"
                    style={{
                      width: '92px',
                      height: '92px',
                      objectFit: 'cover',
                      border: '1.5px solid rgba(212, 175, 55, 0.72)',
                      boxShadow: '0 6px 16px rgba(0, 0, 0, 0.35), 0 0 12px rgba(212, 175, 55, 0.2)'
                    }}
                  />
                )}
                <div className="flex-grow-1">
                  <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-1">
                    <span className="font-royal fw-bold text-maroon-royal" style={{ fontSize: '0.95rem', letterSpacing: '0.04em' }}>
                      {ritual.time}
                    </span>
                    {ritual.isMuhurtham && (
                      <span className="font-royal fw-bold text-uppercase text-gold-antique" style={{ fontSize: '0.72rem', letterSpacing: '0.08em' }}>
                        ★ Main Muhurtham
                      </span>
                    )}
                    {ritual.isFeast && (
                      <span className="font-royal fw-bold text-uppercase text-success" style={{ fontSize: '0.72rem', letterSpacing: '0.08em' }}>
                        ★ Maha Prasadam
                      </span>
                    )}
                  </div>

                  <h4 className="font-royal fw-bold text-maroon-dark fs-5 mb-1">
                    {ritual.title}
                  </h4>
                  <div className="font-telugu text-gold-deep small fw-semibold mb-0">
                    {ritual.teluguTitle}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Traditional Lunch Feast Highlight (Hairline Band) */}
        <div className="mt-3 py-3 px-3 royal-hairline-band text-center mx-auto" style={{ maxWidth: '750px' }} data-reveal="up-to-bottom">
          <div className="d-flex justify-content-center mb-2">
            <Utensils size={32} className="text-gold-antique" />
          </div>
          <h3 className="font-decorative text-maroon-royal fs-4 fw-bold">
            Maha Prasadam & Traditional Feast
          </h3>
          <div className="font-telugu text-gold-deep fw-bold fs-6 mb-2">
            ఆశీర్వచనం మరియు సాంప్రదాయ అరటి ఆకు విందు భోజనం
          </div>
          <p className="font-sans text-muted small px-md-4 mb-2">
            Please join us for the grand South Indian feast served on traditional banana leaves with divine temple delicacies from <strong>12:30 PM onwards</strong>.
          </p>
          <div className="font-script fs-4 text-maroon-royal">
            Your blessings and presence are our honor.
          </div>
        </div>
      </div>
    </section>
  );
};
