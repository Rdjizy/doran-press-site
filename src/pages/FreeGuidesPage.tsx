import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Download, Eye } from 'lucide-react';
import { getFreeProducts, getProductBySlug } from '../data/catalog';
import { useCart } from '../context/CartContext';
import { PreviewImage } from '../components/PreviewImage';
import { PayhipBuyButton } from '../components/PayhipBuyButton';
import { Reveal } from '../components/Reveal';

export const FreeGuidesPage: React.FC = () => {
  const freeGuides = getFreeProducts();
  const flagship = getProductBySlug('the-quiet-advantage')!;
  const { openLightbox } = useCart();

  return (
    <div className="bg-[#FAF8F3]">
      <section className="paper-grain border-b border-[#0F3D2E]/12 py-14 sm:py-18 lg:py-20">
        <div className="editorial-container max-w-4xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F4B88A] bg-[#FFF1E6] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B54708]">
            Free Starter Library &middot; $0 Editions
          </span>
          <h1 className="display-product mt-4 text-[#0F3D2E]">
            Print-ready starter packs you can use tonight
          </h1>
          <p className="mt-4 max-w-[60ch] text-[16.5px] leading-[1.68] text-[#4F5955]">
            No paywall, no credit card, and no bloated course funnel. Grab a clean 1-page or 2-page PDF designed to deliver an immediate win before deciding whether a full kit makes sense.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-18">
        <div className="editorial-container space-y-8">
          {freeGuides.map((guide, idx) => (
            <Reveal key={guide.slug} delay={idx * 0.08}>
              <article className="card-tactile grid gap-8 overflow-hidden rounded-[8px] p-6 lg:grid-cols-12 lg:items-center lg:p-8">
                <div className="lg:col-span-5">
                  <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[6px] border border-[#0F3D2E]/10 bg-[#F2EEE4] p-5">
                    <div
                      className={`h-full overflow-hidden rounded-[3px] book-shadow ${
                        guide.coverOrientation === 'landscape' ? 'w-full' : 'aspect-[187/242]'
                      }`}
                    >
                      <PreviewImage
                        src={guide.coverSrc}
                        alt={guide.title}
                        fallbackProduct={guide}
                        fit={guide.coverOrientation === 'landscape' ? 'contain' : 'cover'}
                        loading="eager"
                      />
                    </div>
                    {guide.previews.length > 0 && (
                      <button
                        type="button"
                        onClick={() => openLightbox(guide.previews, 0)}
                        className="absolute right-3 bottom-3 inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#0F3D2E]/18 bg-white/95 px-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#0F3D2E] shadow-xs hover:border-[#E0641A] hover:text-[#B54708]"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Preview</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B54708]">
                      {guide.seriesCode}
                    </span>
                    <span className="rounded-full border border-[#F4B88A] bg-[#FFF1E6] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#B54708]">
                      {guide.price === 0 ? 'Free — $0' : `$${guide.price}`}
                    </span>
                  </div>

                  <h2 className="mt-2.5 font-serif text-[26px] font-bold leading-snug text-[#0F3D2E] sm:text-[30px]">
                    {guide.title}
                  </h2>
                  <p className="mt-1.5 text-[15px] font-medium text-[#4F5955]">
                    {guide.subtitle}
                  </p>
                  <p className="mt-4 text-[15.5px] leading-[1.68] text-[#202624]">
                    {guide.shortDescription}
                  </p>

                  <ul className="mt-5 grid gap-2 text-[14px] text-[#202624] sm:grid-cols-2">
                    {guide.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[#E0641A]" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <PayhipBuyButton
                      product={guide}
                      className="btn-orange-cta inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md px-6 text-[14.5px] font-semibold"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download Free PDF</span>
                    </PayhipBuyButton>
                    <Link
                      to={`/books/${guide.slug}`}
                      className="group inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-md border border-[#0F3D2E]/24 bg-white px-5 text-[14.5px] font-medium text-[#0F3D2E] hover:border-[#0F3D2E] hover:bg-[#F2EEE4]"
                    >
                      <span>View Edition Details</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Soft bridge to flagship */}
      <section className="border-t border-[#0F3D2E]/12 bg-[#F2EEE4] py-14">
        <div className="editorial-container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B54708]">
              Ready for the full system?
            </span>
            <h2 className="mt-1.5 font-serif text-[26px] font-bold text-[#0F3D2E]">
              {flagship.title} &mdash; Complete Operator Kit
            </h2>
            <p className="mt-2 text-[15px] text-[#4F5955]">
              {flagship.formatLabel}. One-time purchase of ${flagship.price} (regular ${flagship.compareAtPrice}).
            </p>
          </div>
          <Link
            to="/books/the-quiet-advantage"
            className="btn-orange-cta group inline-flex min-h-[48px] items-center gap-2 rounded-md px-6 text-[14.5px] font-semibold whitespace-nowrap"
          >
            <span>Explore Flagship Kit</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </div>
  );
};
