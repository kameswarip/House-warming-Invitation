import React from 'react';
import {
  KalashMotif,
  LotusMotif,
  DiyaMotif,
  RangoliDivider
} from './motifs/TraditionalMotifs';
import { invitationConfig } from '../config/invitationConfig';
import { Sparkles, Calendar, Clock, MapPin } from 'lucide-react';

export const InvitationSection = () => {
  return (
    <section className="invitation-hero-section py-2 position-relative">
      <div className="container-md">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10 col-xl-9">
            {/* Seamless Royal Scroll Hero (Card-Free) */}
            <div className="royal-scroll-container px-2 px-sm-4 px-md-5 py-1 position-relative text-center" data-reveal="up-to-bottom">
                {/* Top Lord Ganesha Illustration with Divine Aura & Sparkles */}
                <div className="text-center mt-0 mb-2">
                  <div className="ganesha-divine-stage">
                    <div className="ganesha-radiant-glow" />
                    <div className="ganesha-sunburst-rays" />
                    <div className="ganesha-halo-ring" />
                    <span className="ganesha-sparkle sp-1" />
                    <span className="ganesha-sparkle sp-2" />
                    <span className="ganesha-sparkle sp-3" />
                    <span className="ganesha-sparkle sp-4" />
                    <span className="ganesha-sparkle sp-5" />
                    <span className="ganesha-sparkle sp-6" />
                    <img
                      src={`${import.meta.env.BASE_URL}ganesha-top.jpg`}
                      alt="Sri Ganeshaya Namaha"
                      className="img-fluid mx-auto d-block ganesha-hero-img"
                    />
                  </div>
                  <div className="font-telugu text-maroon-royal fw-bold fs-4 mt-2">
                    {invitationConfig.sacred.ganeshaTelugu}
                  </div>
                </div>

                {/* Blessings from Almighty & Elders */}
                <div className="my-3 px-2 px-md-4">
                  <div className="font-editorial fst-italic text-muted mb-1 fs-6">
                    {invitationConfig.sacred.blessingEnglish}
                  </div>
                  <div className="font-telugu text-maroon-royal small">
                    {invitationConfig.sacred.blessingTelugu}
                  </div>
                </div>

                {/* Blessings of Elders */}
                <div className="my-2 px-2">
                  <span className="font-royal small fw-bold text-maroon-royal">
                    {invitationConfig.family.elders}
                  </span>
                </div>

                <RangoliDivider className="my-2" />

                {/* Main Invitation Title */}
                <div className="invitation-main-title my-2">
                  <span className="font-script fs-2 text-gold-antique d-block">
                    We cordially invite you and your family to
                  </span>
                  <h1 className="font-decorative gold-text-metallic fs-2 fs-md-1 my-1 fw-bold text-uppercase">
                    {invitationConfig.sacred.ceremonyTitle}
                  </h1>
                  <h2 className="font-telugu text-maroon-royal fs-4 fw-bold mb-1">
                    {invitationConfig.sacred.ceremonyTeluguTitle}
                  </h2>
                  <p className="font-editorial text-muted fs-6 mb-2">
                    ({invitationConfig.sacred.ceremonySubtitle})
                  </p>
                </div>

                {/* Central Kalash Motif */}
                <div className="d-flex justify-content-center my-2">
                  <KalashMotif size={56} />
                </div>

                {/* Sacred Cow & Calf Entering the New Home (Go Pravesham) */}
                <div className="my-3 mx-auto" style={{ maxWidth: '380px' }}>
                  <img
                    src={`${import.meta.env.BASE_URL}go-pravesham.jpg`}
                    alt="Sacred Cow and Calf Entering New Home - Go Pravesham"
                    className="img-fluid mx-auto d-block rounded-4"
                    style={{
                      maxHeight: '340px',
                      width: '100%',
                      objectFit: 'cover',
                      border: '2px solid rgba(212, 175, 55, 0.75)',
                      boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45), 0 0 22px rgba(212, 175, 55, 0.25)'
                    }}
                  />
                  <div className="font-telugu text-gold-deep small mt-2 fw-semibold">
                    ॥ శుభ గో ప్రవేశం • Sacred Go Pravesham ॥
                  </div>
                </div>

                {/* Warm Invitation Note */}
                <p className="font-sans text-muted lead fs-6 px-2 px-md-5 mx-auto mb-3" style={{ maxWidth: '680px' }}>
                  {invitationConfig.sacred.invitationNote}
                </p>

                {/* Host Family Presentation Band (Card-Free Hairline) */}
                <div className="royal-hairline-band py-3 px-3 my-2 mx-auto"
                     style={{ maxWidth: '640px' }}>
                  <div className="font-script fs-3 text-gold-deep mb-1">
                    Warmly Hosted By
                  </div>
                  <h3 className="font-royal text-maroon-royal fs-4 fs-md-3 fw-bold mb-1">
                    {invitationConfig.family.hosts}
                  </h3>
                  <div className="font-telugu text-gold-deep fw-semibold fs-6 mb-3">
                    {invitationConfig.family.hostsTelugu}
                  </div>

                  <div className="gold-divider-line my-2 mx-auto" style={{ width: '60%' }} />

                  {/* Children & Extended Family */}
                  <div className="mt-2">
                    <span className="font-sans small text-muted d-block text-uppercase letter-spacing-1">
                      Together With
                    </span>
                    <span className="font-royal text-maroon-dark fw-bold fs-6">
                      {invitationConfig.family.children}
                    </span>
                  </div>

                  <div className="mt-2 text-muted small font-royal fst-italic">
                    & {invitationConfig.family.familySignature}
                  </div>
                </div>

                {/* Auspicious Date & Muhurtham Hairline Strip */}
                <div className="row g-0 justify-content-center mt-2 royal-date-strip mx-auto text-center text-md-start" style={{ maxWidth: '680px' }}>
                  <div className="col-12 col-md-6 py-2 px-3">
                    <div className="d-flex align-items-center justify-content-center justify-content-md-start gap-3">
                      <Calendar size={22} className="text-gold-deep flex-shrink-0" />
                      <div>
                        <div className="small text-muted font-sans text-uppercase" style={{ fontSize: '0.7rem', letterSpacing: '0.1em' }}>
                          Auspicious Date
                        </div>
                        <div className="font-royal fw-bold text-maroon-royal">
                          {invitationConfig.event.dateFormatted}
                        </div>
                        <div className="font-telugu small text-muted" style={{ fontSize: '0.78rem' }}>
                          {invitationConfig.event.teluguTithi}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-12 col-md-6 py-2 px-3 royal-date-divider">
                    <div className="d-flex align-items-center justify-content-center justify-content-md-start gap-3">
                      <Clock size={22} className="text-gold-deep flex-shrink-0" />
                      <div>
                        <div className="small text-muted font-sans text-uppercase" style={{ fontSize: '0.7rem', letterSpacing: '0.1em' }}>
                          Auspicious Muhurtham
                        </div>
                        <div className="font-royal fw-bold text-maroon-royal">
                          {invitationConfig.event.auspiciousMuhurtham}
                        </div>
                        <div className="small text-gold-deep fw-semibold">
                          Gruha Pravesham &amp; Shankusthapanam
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative Bottom Corner Diyas */}
                <div className="d-flex justify-content-between align-items-center mt-3 pt-1">
                  <DiyaMotif size={40} />
                  <div className="d-flex align-items-center gap-2">
                    <LotusMotif size={28} />
                    <span className="font-royal text-gold-antique small letter-spacing-2">
                      ॥ సర్వే జనాః సుఖినో భవన్తు ॥
                    </span>
                    <LotusMotif size={28} />
                  </div>
                  <DiyaMotif size={40} />
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
