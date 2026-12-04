import React from 'react';
import {
  GaneshaMotif,
  KalashMotif,
  LotusMotif,
  DiyaMotif,
  TempleArch,
  OrnateCorner,
  RangoliDivider
} from './motifs/TraditionalMotifs';
import { invitationConfig } from '../config/invitationConfig';
import { Sparkles, Calendar, Clock, MapPin } from 'lucide-react';

export const InvitationSection = () => {
  return (
    <section className="invitation-hero-section pb-4 pb-md-5 pt-2 pt-md-3 position-relative">
      <div className="container-md">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10 col-xl-9">
            {/* Seamless Royal Scroll Hero (Card-Free) */}
            <div className="royal-scroll-container px-2 px-sm-4 px-md-5 py-3 position-relative text-center" data-reveal="up-to-bottom">

              {/* Temple Arch Framing */}
              <TempleArch>
                {/* Top Lord Ganesha Illustration */}
                <div className="text-center mt-1 mb-3">
                  <img
                    src={`${import.meta.env.BASE_URL}ganesha-top.jpg`}
                    alt="Sri Ganeshaya Namaha"
                    className="img-fluid mx-auto d-block"
                    style={{
                      maxHeight: '215px',
                      objectFit: 'contain',
                      mixBlendMode: 'multiply'
                    }}
                  />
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

                {/* Memory of Elders */}
                <div className="p-2 px-3 my-3 bg-white rounded-pill border border-warning-subtle d-inline-block shadow-sm">
                  <span className="font-royal small text-muted text-uppercase me-1" style={{ fontSize: '0.75rem' }}>
                    In the sacred loving memory of:
                  </span>
                  <span className="font-royal small fw-bold text-maroon-royal">
                    {invitationConfig.family.elders}
                  </span>
                </div>

                <RangoliDivider className="my-3" />

                {/* Main Invitation Title */}
                <div className="invitation-main-title my-3">
                  <span className="font-script fs-2 text-gold-antique d-block">
                    We cordially invite you and your family to
                  </span>
                  <h1 className="font-decorative gold-text-metallic fs-2 fs-md-1 my-2 fw-bold text-uppercase">
                    {invitationConfig.sacred.ceremonyTitle}
                  </h1>
                  <h2 className="font-telugu text-maroon-royal fs-4 fw-bold mb-2">
                    {invitationConfig.sacred.ceremonyTeluguTitle}
                  </h2>
                  <p className="font-editorial text-muted fs-6 mb-3">
                    ({invitationConfig.sacred.ceremonySubtitle})
                  </p>
                </div>

                {/* Central Kalash Motif */}
                <div className="d-flex justify-content-center my-3">
                  <KalashMotif size={60} />
                </div>

                {/* Warm Invitation Note */}
                <p className="font-sans text-muted lead fs-6 px-2 px-md-5 mx-auto mb-4" style={{ maxWidth: '680px' }}>
                  {invitationConfig.sacred.invitationNote}
                </p>

                {/* Host Family Presentation Band (Card-Free Hairline) */}
                <div className="royal-hairline-band py-4 px-3 my-4 mx-auto"
                     data-reveal="right-to-bottom"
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
                <div className="row g-0 justify-content-center mt-4 royal-date-strip mx-auto text-center text-md-start" style={{ maxWidth: '680px' }}>
                  <div className="col-12 col-md-6 py-3 px-3" data-reveal="up-to-bottom" data-reveal-delay="1">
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

                  <div className="col-12 col-md-6 py-3 px-3 royal-date-divider" data-reveal="right-to-bottom" data-reveal-delay="2">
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
                          Sumuhurtham (Royal Entry)
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative Bottom Corner Diyas */}
                <div className="d-flex justify-content-between align-items-center mt-4 pt-2">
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
              </TempleArch>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
