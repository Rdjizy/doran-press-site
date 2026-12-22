import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const LightboxModal: React.FC = () => {
  const { lightbox, closeLightbox, setLightboxIndex } = useCart();
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [lightbox.index, lightbox.isOpen]);

  useEffect(() => {
    if (!lightbox.isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') setLightboxIndex(lightbox.index + 1);
      if (e.key === 'ArrowLeft') setLightboxIndex(lightbox.index - 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox.isOpen, lightbox.index, closeLightbox, setLightboxIndex]);

  const current = lightbox.spreads[lightbox.index];
  const total = lightbox.spreads.length;

  return (
    <AnimatePresence>
      {lightbox.isOpen && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex flex-col bg-[#09261C]/95 text-[#FAF8F3] backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={`Preview: ${current.label}`}
        >
          {/* Top toolbar */}
          <div className="flex items-center justify-between gap-4 border-b border-[#F8F6F1]/12 px-4 py-3 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#E7C289] tabular-nums">
                {String(lightbox.index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <span className="hidden h-3.5 w-[1px] bg-[#F8F6F1]/20 sm:inline-block" aria-hidden="true" />
              <span className="truncate font-serif text-[16px] font-semibold text-[#F8F6F1]">
                {current.label}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#F8F6F1]/20 px-3 font-mono text-[11px] uppercase tracking-[0.06em] text-[#F8F6F1] transition-colors hover:bg-[#F8F6F1]/10"
                aria-label={zoomed ? 'Fit image to screen' : 'Zoom image'}
              >
                {zoomed ? (
                  <>
                    <ZoomOut className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Fit</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Zoom</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={closeLightbox}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#F8F6F1]/20 text-[#F8F6F1] transition-colors hover:bg-[#F8F6F1]/10"
                aria-label="Close preview lightbox"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Stage */}
          <div className="relative flex flex-1 items-center justify-center overflow-auto p-4 sm:p-8">
            {total > 1 && (
              <button
                type="button"
                onClick={() => setLightboxIndex(lightbox.index - 1)}
                className="fixed top-1/2 left-2 z-20 inline-flex min-h-[48px] min-w-[48px] -translate-y-1/2 items-center justify-center rounded-full border border-[#FAF8F3]/22 bg-[#0F3D2E]/92 text-[#FAF8F3] shadow-lg transition-colors hover:bg-[#E0641A] sm:left-5"
                aria-label="Previous page"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
            )}

            <motion.img
              key={current.id}
              src={current.src}
              alt={current.alt}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: zoomed ? 1.45 : 1 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setZoomed((z) => !z)}
              className={`max-h-[72vh] w-auto max-w-full cursor-zoom-in rounded-[3px] bg-white shadow-2xl ${
                zoomed ? 'cursor-zoom-out' : ''
              }`}
              style={{ transformOrigin: 'center center' }}
            />

            {total > 1 && (
              <button
                type="button"
                onClick={() => setLightboxIndex(lightbox.index + 1)}
                className="fixed top-1/2 right-2 z-20 inline-flex min-h-[48px] min-w-[48px] -translate-y-1/2 items-center justify-center rounded-full border border-[#FAF8F3]/22 bg-[#0F3D2E]/92 text-[#FAF8F3] shadow-lg transition-colors hover:bg-[#E0641A] sm:right-5"
                aria-label="Next page"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Caption */}
          <div className="safe-pb border-t border-[#F8F6F1]/12 px-4 pt-3.5 text-center sm:px-8">
            <p className="mx-auto max-w-2xl text-[13.5px] leading-relaxed text-[#DCE7E4]">
              <span className="mr-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#E7C289]">
                {current.spec}
              </span>
              {current.caption}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
