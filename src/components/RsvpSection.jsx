import React, { useState } from 'react';
import { invitationConfig } from '../config/invitationConfig';
import { 
  Heart, 
  Send, 
  Users, 
  User, 
  Utensils, 
  MessageSquare, 
  CheckCircle, 
  Phone, 
  Sparkles,
  MessageCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { LotusMotif, DiyaMotif, OrnateCorner, RangoliDivider } from './motifs/TraditionalMotifs';

export const RsvpSection = () => {
  const [formData, setFormData] = useState({
    guestName: '',
    guestCount: '2',
    attendance: 'Attending Ceremony & Lunch Feast',
    wishes: '',
    recipient: 'primary', // 'primary' or 'secondary'
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleWhatsAppRsvp = (e) => {
    e.preventDefault();
    if (!formData.guestName.trim()) {
      alert("Please enter your name to send the RSVP.");
      return;
    }

    // Determine target WhatsApp contact
    const targetContact = formData.recipient === 'secondary'
      ? invitationConfig.rsvp.secondaryContact
      : invitationConfig.rsvp.primaryContact;

    // Compose formatted WhatsApp greeting message
    const message = [
      `🌸 *GRIHA PRAVESHAM RSVP* 🌸`,
      `Namaste *${invitationConfig.family.hosts}*,`,
      ``,
      `We received your divine Griha Pravesham invitation for *Sunday, 20th December 2026* at *Sri Sai Nilayam*.`,
      ``,
      `👤 *Guest Name:* ${formData.guestName.trim()}`,
      `👥 *Number of Guests:* ${formData.guestCount}`,
      `🍽️ *Attendance:* ${formData.attendance}`,
      formData.wishes.trim() ? `💌 *Our Blessings & Wishes:* "${formData.wishes.trim()}"` : ``,
      ``,
      `We look forward to being part of this auspicious milestone!`,
      `Warm regards,`,
      `${formData.guestName.trim()}`,
    ].filter(Boolean).join('\n');

    const whatsappUrl = `https://wa.me/${targetContact.whatsappNumber}?text=${encodeURIComponent(message)}`;

    // Trigger celebratory confetti
    try {
      confetti({
        particleCount: 80,
        spread: 90,
        origin: { y: 0.7 },
        colors: ['#D4AF37', '#FFD700', '#8B1E3F', '#48BB78', '#DD6B20'],
      });
    } catch {
      // safe fallback
    }

    setSubmitted(true);

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="rsvp" className="rsvp-section py-5 position-relative">
      <div className="container">
        {/* Section Heading */}
        <div className="text-center mb-4">
          <div className="d-flex align-items-center justify-content-center gap-2 mb-2">
            <LotusMotif size={24} />
            <span className="font-royal text-gold-deep small fw-bold text-uppercase letter-spacing-2">
              Warm Hospitality
            </span>
            <LotusMotif size={24} />
          </div>
          <h2 className="font-decorative text-maroon-royal fs-2 fs-md-1 fw-bold">
            RSVP & Blessings
          </h2>
          <h3 className="font-telugu text-gold-deep fs-5 mt-1">
            దయచేసి మీ రాకను తెలియజేయండి
          </h3>
          <p className="font-editorial text-muted mx-auto fs-6" style={{ maxWidth: '600px' }}>
            To help us welcome you with traditional warmth and make seamless arrangements for the Maha Prasadam, kindly confirm your gracious presence.
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-12 col-lg-8">
            <div className="royal-card p-4 p-md-5 position-relative">
              <OrnateCorner position="top-left" />
              <OrnateCorner position="top-right" />
              <OrnateCorner position="bottom-left" />
              <OrnateCorner position="bottom-right" />

              {submitted ? (
                <div className="text-center py-4">
                  <div className="d-inline-flex p-3 rounded-circle bg-success bg-opacity-10 text-success mb-3">
                    <CheckCircle size={48} />
                  </div>
                  <h3 className="font-decorative text-maroon-royal fw-bold mb-2">
                    Thank You, {formData.guestName}!
                  </h3>
                  <p className="font-sans text-muted mb-4">
                    Your RSVP message has been prepared for WhatsApp. We are eagerly looking forward to receiving your family with open arms and joyful hearts.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn btn-sm btn-royal-outline"
                  >
                    Send Another RSVP / Edit Details
                  </button>
                </div>
              ) : (
                <form onSubmit={handleWhatsAppRsvp}>
                  <div className="row g-3">
                    {/* Guest Name */}
                    <div className="col-12 col-md-6">
                      <label className="form-label font-royal small fw-bold text-maroon-dark">
                        <User size={15} className="me-1 text-gold-antique" />
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        name="guestName"
                        value={formData.guestName}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Srikanth & Family"
                        className="form-control form-control-royal"
                      />
                    </div>

                    {/* Number of Guests */}
                    <div className="col-12 col-md-6">
                      <label className="form-label font-royal small fw-bold text-maroon-dark">
                        <Users size={15} className="me-1 text-gold-antique" />
                        Number of Attending Guests
                      </label>
                      <select
                        name="guestCount"
                        value={formData.guestCount}
                        onChange={handleChange}
                        className="form-select form-control-royal"
                      >
                        <option value="1">1 Person</option>
                        <option value="2">2 Persons</option>
                        <option value="3">3 Persons</option>
                        <option value="4">4 Persons</option>
                        <option value="5+">5+ Family Members</option>
                      </select>
                    </div>

                    {/* Attendance Preference */}
                    <div className="col-12">
                      <label className="form-label font-royal small fw-bold text-maroon-dark">
                        <Utensils size={15} className="me-1 text-gold-antique" />
                        Celebration & Lunch Attendance
                      </label>
                      <select
                        name="attendance"
                        value={formData.attendance}
                        onChange={handleChange}
                        className="form-select form-control-royal"
                      >
                        <option value="Attending Ceremony & Lunch Feast">
                          ✦ Attending Both Auspicious Pooja & Lunch Feast
                        </option>
                        <option value="Attending Muhurtham Ceremony Only">
                          ✦ Attending Morning Muhurtham Rituals Only
                        </option>
                        <option value="Attending Lunch Feast Only">
                          ✦ Joining for Maha Prasadam / Lunch Feast
                        </option>
                        <option value="Regret unable to attend, sending warm blessings">
                          ✦ Regret unable to attend, sending heartfelt blessings
                        </option>
                      </select>
                    </div>

                    {/* Send to Host option */}
                    <div className="col-12">
                      <label className="form-label font-royal small fw-bold text-maroon-dark">
                        <MessageCircle size={15} className="me-1 text-gold-antique" />
                        Send RSVP Notification To
                      </label>
                      <div className="d-flex flex-wrap gap-3">
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="recipient"
                            id="recPrimary"
                            value="primary"
                            checked={formData.recipient === 'primary'}
                            onChange={handleChange}
                          />
                          <label className="form-check-label font-sans small text-dark" htmlFor="recPrimary">
                            <strong>{invitationConfig.rsvp.primaryContact.name}</strong> ({invitationConfig.rsvp.primaryContact.phone})
                          </label>
                        </div>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="recipient"
                            id="recSecondary"
                            value="secondary"
                            checked={formData.recipient === 'secondary'}
                            onChange={handleChange}
                          />
                          <label className="form-check-label font-sans small text-dark" htmlFor="recSecondary">
                            <strong>{invitationConfig.rsvp.secondaryContact.name}</strong> ({invitationConfig.rsvp.secondaryContact.phone})
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Wishes & Blessings Note */}
                    <div className="col-12">
                      <label className="form-label font-royal small fw-bold text-maroon-dark">
                        <MessageSquare size={15} className="me-1 text-gold-antique" />
                        Warm Blessings & Congratulatory Message (Optional)
                      </label>
                      <textarea
                        name="wishes"
                        rows="3"
                        value={formData.wishes}
                        onChange={handleChange}
                        placeholder="Write your loving blessings and wishes for our new home..."
                        className="form-control form-control-royal"
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="col-12 text-center mt-4">
                      <button
                        type="submit"
                        className="btn-royal-gold py-3 px-4 px-md-5 fs-6 shadow-sm d-inline-flex align-items-center gap-2 border-0"
                      >
                        <MessageCircle size={20} className="text-success" />
                        <span>Confirm & Send RSVP via WhatsApp</span>
                      </button>
                      <div className="small text-muted font-sans mt-2">
                        📱 Clicking will open WhatsApp with your pre-formatted RSVP details.
                      </div>
                    </div>
                  </div>
                </form>
              )}

              <RangoliDivider className="my-4" />

              {/* Direct Call / Contact Cards */}
              <div className="text-center">
                <span className="font-royal text-muted small text-uppercase letter-spacing-1 d-block mb-3">
                  Or Call Hosts Directly For Assistance
                </span>
                <div className="d-flex flex-wrap justify-content-center gap-3">
                  <a
                    href={`tel:${invitationConfig.rsvp.primaryContact.phone.replace(/\s+/g, '')}`}
                    className="btn btn-sm btn-light border border-warning-subtle rounded-pill py-2 px-3 d-inline-flex align-items-center gap-2 font-sans small"
                  >
                    <Phone size={14} className="text-maroon-royal" />
                    <span>{invitationConfig.rsvp.primaryContact.name}:</span>
                    <strong className="text-maroon-royal">{invitationConfig.rsvp.primaryContact.phone}</strong>
                  </a>

                  <a
                    href={`tel:${invitationConfig.rsvp.secondaryContact.phone.replace(/\s+/g, '')}`}
                    className="btn btn-sm btn-light border border-warning-subtle rounded-pill py-2 px-3 d-inline-flex align-items-center gap-2 font-sans small"
                  >
                    <Phone size={14} className="text-maroon-royal" />
                    <span>{invitationConfig.rsvp.secondaryContact.name}:</span>
                    <strong className="text-maroon-royal">{invitationConfig.rsvp.secondaryContact.phone}</strong>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
