import React from 'react';
import { 
  X, 
  Printer, 
  FileDown, 
  CheckCircle, 
  Sparkles,
  Info
} from 'lucide-react';
import { LotusMotif, OrnateCorner } from './motifs/TraditionalMotifs';

export const PdfExportModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    onClose();
    setTimeout(() => {
      window.print();
    }, 300);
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
                Print or Save Invitation as PDF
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
            <div className="d-inline-flex p-3 rounded-circle bg-warning bg-opacity-10 text-warning-emphasis mb-3">
              <Printer size={36} className="text-maroon-royal" />
            </div>

            <h5 className="font-royal text-maroon-dark fw-bold mb-2">
              High Quality Keepsake Card
            </h5>
            <p className="font-sans text-muted small mb-4">
              You can instantly generate and download a clean, high-resolution PDF copy of this Gruha Pravesham invitation or print it on paper.
            </p>

            <div className="p-3 bg-light rounded-3 border border-warning-subtle text-start mb-4">
              <div className="d-flex align-items-start gap-2 small text-muted font-sans">
                <Info size={18} className="text-gold-antique flex-shrink-0 mt-1" />
                <div>
                  <strong className="text-dark d-block mb-1">Pro Tip for Best PDF Quality:</strong>
                  In the print preview window, set destination to <strong>"Save as PDF"</strong> and ensure <strong>"Background graphics"</strong> is checked for rich royal gold and cream textures.
                </div>
              </div>
            </div>

            {/* Print / Save Action */}
            <button
              onClick={handlePrint}
              className="btn-royal-gold w-100 py-3 d-inline-flex align-items-center justify-content-center gap-2 border-0 shadow-sm"
            >
              <FileDown size={20} />
              <span>Open PDF / Print Dialog</span>
            </button>
          </div>

          {/* Modal Footer */}
          <div className="text-center pt-2 border-top border-warning-subtle font-telugu small text-gold-deep">
            ॥ శుభకార్య ఆహ్వానం ॥
          </div>
        </div>
      </div>
    </div>
  );
};
