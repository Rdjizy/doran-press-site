import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Maximize2 } from 'lucide-react';
import { getProductBySlug, QUIET_ADVANTAGE_SPREADS } from '../data/catalog';
import { useCart } from '../context/CartContext';
import { PreviewImage } from './PreviewImage';

export const LookInsideShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { openLightbox } = useCart();
  const flagship = getProductBySlug('the-quiet-advantage')!;
  const activeSpread = QUIET_ADVANTAGE_SPREADS[activeIndex];
  const isCoverSpread = activeSpread.id === 'qa-cover';

  return (
    <section
      id="look-inside"
      className="border-y border-[#0F3D2E]/13 bg-[#F2EEE4]/80 py-16 sm:py-20 lg:py-24"
    >
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B54708]">
              Look Inside Before You Buy
            </p>
            <h2 className="display-section mt-2 text-[#0F3D2E]">
              Real pages, diagrams &amp; live workbook sheets
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#4F5955]">
              Flip through actual interior exports from <span className="font-medium text-[#0F3D2E]">The Quiet Advantage</span>—no mockups hiding empty pages. Click any spread to zoom full-screen.
            </p>
          </div>

          <Link
            to="/books/the-quiet-advantage"
            className="group inline-flex min-h-[44px] items-center gap-2 self-start rounded-md border border-[#0F3D2E]/26 bg-white px-4 text-[14px] font-medium text-[#0F3D2E] shadow-xs transition-colors hover:border-[#0F3D2E] hover:bg-[#FAF8F3] whitespace-nowrap md:self-auto"
          >
            <span>Open Full Edition Page</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Active spread reader */}
          <div className="min-w-0 lg:col-span-8">
            <div className="overflow-hidden rounded-[8px] border border-[#0F3D2E]/14 bg-white sheet-shadow">
              <div className="flex items-center justify-between gap-3 border-b border-[#0F3D2E]/10 px-4 py-3 sm:px-5">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="truncate font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#B54708]">
                    {activeSpread.spec}
                  </span>
                  <span className="hidden h-3 w-[1px] bg-[#0F3D2E]/15 sm:inline-block" aria-hidden="true" />
                  <span className="hidden truncate text-[13px] font-medium text-[#0F3D2E] sm:inline">
                    {activeSpread.label}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => openLightbox(QUIET_ADVANTAGE_SPREADS, activeIndex)}
                  className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-md border border-[#0F3D2E]/18 px-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#0F3D2E] transition-colors hover:border-[#E0641A] hover:text-[#B54708]"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Expand</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => openLightbox(QUIET_ADVANTAGE_SPREADS, activeIndex)}
                className="group relative flex w-full items-center justify-center bg-gradient-to-b from-[#FAF8F3] to-[#F2EEE4] p-4 sm:p-6 lg:p-8"
                aria-label={`Zoom full-screen preview of ${activeSpread.label}`}
              >
                <div className="relative flex aspect-[4/3] w-full max-w-[680px] items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSpread.id}
                      initial={{ opacity: 0, y: 8, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.99 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="flex h-full w-full items-center justify-center"
                    >
                      {isCoverSpread ? (
                        <div className="flex h-full aspect-[187/242] max-w-full items-center justify-center">
                          <PreviewImage
                            src={activeSpread.src}
                            alt={activeSpread.alt}
                            fallbackProduct={flagship}
                            fit="cover"
                            book3d
                            showPageEdges
                            loading="eager"
                            className="transition-transform duration-300 group-hover:scale-[1.015]"
                          />
                        </div>
                      ) : (
                        <PreviewImage
                          src={activeSpread.src}
                          alt={activeSpread.alt}
                          fallbackProduct={flagship}
                          fit="contain"
                          loading="eager"
                          className="rounded-[3px] shadow-[0_14px_32px_rgba(9,38,28,0.18)] transition-transform duration-300 group-hover:scale-[1.015]"
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </button>

              <div className="border-t border-[#0F3D2E]/10 bg-white px-4 py-4 sm:px-6">
                <p className="text-[14.5px] leading-relaxed text-[#202624]">
                  <span className="font-serif font-semibold text-[#0F3D2E]">{activeSpread.label}:</span>{' '}
                  {activeSpread.caption}
                </p>
              </div>
            </div>
          </div>

          {/* Thumbnail selector strip */}
          <div className="min-w-0 lg:col-span-4">
            <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-1 lg:gap-2.5 lg:overflow-visible lg:pb-0">
              {QUIET_ADVANTAGE_SPREADS.map((spread, idx) => {
                const isActive = idx === activeIndex;
                const isLand = spread.orientation === 'landscape';
                return (
                  <button
                    key={spread.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`flex shrink-0 items-center gap-3 rounded-[8px] border p-2.5 text-left transition-all lg:w-full ${
                      isActive
                        ? 'border-[#E0641A] bg-white shadow-[0_8px_20px_-8px_rgba(224,100,26,0.32),0_2px_6px_rgba(9,38,28,0.08)]'
                        : 'border-[#0F3D2E]/12 bg-white/80 hover:border-[#0F3D2E]/32 hover:bg-white'
                    }`}
                  >
                    <div
                      className={`h-14 shrink-0 overflow-hidden rounded-[3px] border border-[#0F3D2E]/13 bg-[#F2EEE4] ${
                        isLand ? 'w-[70px] p-0.5' : 'w-12'
                      }`}
                    >
                      <PreviewImage
                        src={spread.src}
                        alt={spread.label}
                        fallbackProduct={flagship}
                        fit="cover"
                        className={isLand ? 'object-left-top rounded-[2px]' : ''}
                        compact
                      />
                    </div>
                    <div className="min-w-0 pr-2 lg:pr-0">
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#B54708]">
                        {spread.spec}
                      </div>
                      <div className="mt-0.5 truncate font-serif text-[15px] font-semibold text-[#0F3D2E]">
                        {spread.label}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
