import React from 'react';
import { 
  GaneshaMotif, 
  KalashMotif, 
  LotusMotif, 
  DiyaMotif, 
  TempleArch, 
  OrnateCorner, 
  RangoliDivider,
  MangoToran
} from './motifs/TraditionalMotifs';
import { invitationConfig } from '../config/invitationConfig';
import { Sparkles, Calendar, Clock, MapPin } from 'lucide-react';

export const InvitationSection = () => {
  return (
    <section className="invitation-hero-section py-4 py-md-5 position-relative">
      {/* Decorative top toran on the invitation header */}
      <div className="w-100 mb-3">
        <MangoToran />
      </div>

      <div className="container-md">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10 col-xl-9">
            {/* Grand Royal Card */}
            <div className="royal-card royal-double-border p-3 p-sm-4 p-md-5 position-relative text-center">
              <OrnateCorner position="top-left" />
              <OrnateCorner position="top-right" />
              <OrnateCorner position="bottom-left" />
              <OrnateCorner position="bottom-right" />

              {/* Temple Arch Framing */}
              <TempleArch>
                {/* Sacred Purna Kalash with Coconut, Gold & Pearls at Top */}
                <div className="text-center my-2 my-md-3">
                  <img
                    src="/sacred-kalash.jpg"
                    alt="Auspicious Griha Pravesham Kalash"
                    className="img-fluid mx-auto d-block"
                    style={{
                      maxHeight: '210px',
                      filter: 'drop-shadow(0 12px 28px rgba(197, 155, 39, 0.35))',
                      objectFit: 'contain',
                      borderRadius: '12px'
                    }}
                  />
                </div>

                {/* Lord Ganesha Invocation */}
                <div className="text-center mt-2 mb-3">
                  <div className="d-flex justify-content-center align-items-center gap-3 mb-2">
                    <DiyaMotif size={36} className="d-none d-sm-block" />
                    <GaneshaMotif size={64} />
                    <DiyaMotif size={36} className="d-none d-sm-block" />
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

                {/* Host Family Presentation Card */}
                <div className="host-presentation-box p-3 p-md-4 rounded-4 my-4 mx-auto border border-warning-subtle" 
                     style={{ 
                       background: 'linear-gradient(180deg, #FFFFFF 0%, #FFFDF7 100%)',
                       boxShadow: '0 8px 25px rgba(197, 155, 39, 0.12)',
                       maxWidth: '620px'
                     }}>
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

                {/* Auspicious Muhurtham Highlight Ribbon */}
                <div className="row g-2 justify-content-center mt-3 text-start">
                  <div className="col-12 col-md-5">
                    <div className="p-3 rounded-3 bg-white border border-warning-subtle h-100 shadow-sm d-flex align-items-center gap-3">
                      <div className="p-2 rounded-circle bg-warning bg-opacity-25 text-warning-emphasis">
                        <Calendar size={24} className="text-maroon-royal" />
                      </div>
                      <div>
                        <div className="small text-muted font-sans text-uppercase" style={{ fontSize: '0.72rem' }}>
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

                  <div className="col-12 col-md-5">
                    <div className="p-3 rounded-3 bg-white border border-warning-subtle h-100 shadow-sm d-flex align-items-center gap-3">
                      <div className="p-2 rounded-circle bg-warning bg-opacity-25 text-warning-emphasis">
                        <Clock size={24} className="text-maroon-royal" />
                      </div>
                      <div>
                        <div className="small text-muted font-sans text-uppercase" style={{ fontSize: '0.72rem' }}>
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
