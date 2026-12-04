import React, { useState } from 'react';
import { invitationConfig } from '../config/invitationConfig';
import { 
  X, 
  Share2, 
  MessageCircle, 
  Copy, 
  Check, 
  Send,
  Sparkles,
  Smartphone
} from 'lucide-react';
import { LotusMotif, OrnateCorner } from './motifs/TraditionalMotifs';

export const ShareModal = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://gruhapravesham.invitation.site';

  const shareText = `${invitationConfig.share.text}\n${currentUrl}`;

  const handleWhatsAppShare = () => {
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: invitationConfig.share.title,
          text: invitationConfig.share.text,
          url: currentUrl,
        });
      } catch (err) {
        console.log('Share canceled or failed', err);
      }
    } else {
      handleCopyLink();
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = currentUrl;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(46, 5, 13, 0.75)', backdropFilter: 'blur(5px)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content royal-card border-warning p-3 p-md-4 position-relative">
          <OrnateCorner position="top-left" />
          <OrnateCorner position="top-right" />

          {/* Modal Header */}
          <div className="d-flex align-items-center justify-content-between pb-2 border-bottom border-warning-subtle">
            <div className="d-flex align-items-center gap-2">
              <LotusMotif size={24} />
              <h5 className="modal-title font-decorative text-maroon-royal fw-bold mb-0">
                Share Digital Invitation
              </h5>
            </div>
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary rounded-circle p-1"
              onClick={onClose}
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>

          {/* Modal Body */}
          <div className="modal-body py-4 text-center">
            <p className="font-sans text-muted small mb-4">
              Invite your dear friends, family, and loved ones to the Gruha Pravesham celebration via WhatsApp or direct link.
            </p>

            {/* WhatsApp Share Button */}
            <div className="mb-3">
              <button
                onClick={handleWhatsAppShare}
                className="btn-royal-gold w-100 py-3 d-inline-flex align-items-center justify-content-center gap-2 border-0 shadow-sm"
              >
                <MessageCircle size={22} className="text-success" />
                <span>Share On WhatsApp</span>
              </button>
            </div>

            {/* Native Mobile Share if supported */}
            {typeof navigator !== 'undefined' && navigator.share && (
              <div className="mb-3">
                <button
                  onClick={handleNativeShare}
                  className="btn btn-royal-maroon w-100 py-2 d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <Smartphone size={18} />
                  <span>Share via Apps / Messages</span>
                </button>
              </div>
            )}

            {/* Link Copy Box */}
            <div className="p-2 bg-light rounded-3 border border-warning-subtle d-flex align-items-center justify-content-between gap-2 mt-3">
              <span className="small text-truncate font-sans text-muted ps-2" style={{ maxWidth: '280px' }}>
                {currentUrl}
              </span>
              <button
                onClick={handleCopyLink}
                className="btn btn-sm btn-royal-outline py-1 px-3 d-flex align-items-center gap-1 flex-shrink-0"
              >
                {copied ? (
                  <>
                    <Check size={14} className="text-success" />
                    <span className="text-success fw-bold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="text-center pt-2 border-top border-warning-subtle font-telugu small text-gold-deep">
            ॥ సర్వేజనా సుఖినోభవంతు ॥
          </div>
        </div>
      </div>
    </div>
  );
};
