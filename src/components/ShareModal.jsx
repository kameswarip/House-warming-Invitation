import React, { useState } from 'react';
import { invitationConfig } from '../config/invitationConfig';
import {
  X,
  MessageCircle,
  Copy,
  Check,
  Download,
  Smartphone
} from 'lucide-react';
import { LotusMotif, OrnateCorner } from './motifs/TraditionalMotifs';

export const ShareModal = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://gruhapravesham.invitation.site';

  const shareImageUrl = `${import.meta.env.BASE_URL}og-gruha-pravesham.jpg`;

  const shareText = `${invitationConfig.share.title}\n${currentUrl}`;

  const handleWhatsAppShare = () => {
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleNativeShare = async () => {
    if (!navigator.share) {
      handleCopyLink();
      return;
    }

    try {
      const response = await fetch(shareImageUrl);
      const blob = await response.blob();
      const file = new File([blob], 'gruha-pravesham-invitation.jpg', { type: 'image/jpeg' });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: invitationConfig.share.title,
          text: `${invitationConfig.share.title}\n${currentUrl}`,
          files: [file],
        });
        return;
      }
    } catch {
      // Fallback to URL-only native share
    }

    try {
      await navigator.share({
        title: invitationConfig.share.title,
        text: invitationConfig.share.title,
        url: currentUrl,
      });
    } catch (err) {
      console.log('Share canceled or failed', err);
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
          <div className="modal-body py-3 text-center">
            <img
              src={shareImageUrl}
              alt="Gruha Pravesham Invitation Preview"
              className="img-fluid rounded-3 mb-3 border border-warning"
              style={{ maxHeight: '160px', width: '100%', objectFit: 'cover' }}
            />
            <p className="font-sans text-muted small mb-3">
              Share the invitation link (with preview image) or download the Gruha Pravesham image to send directly on WhatsApp.
            </p>

            {/* WhatsApp Share Button */}
            <div className="mb-2">
              <button
                onClick={handleWhatsAppShare}
                className="btn-royal-gold w-100 py-2 d-inline-flex align-items-center justify-content-center gap-2 border-0 shadow-sm"
              >
                <MessageCircle size={20} className="text-success" />
                <span>Share On WhatsApp</span>
              </button>
            </div>

            {/* Download Image Button */}
            <div className="mb-2">
              <a
                href={shareImageUrl}
                download="gruha-pravesham-invitation.jpg"
                className="btn btn-royal-outline w-100 py-2 d-inline-flex align-items-center justify-content-center gap-2"
              >
                <Download size={18} />
                <span>Download Invitation Image</span>
              </a>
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
