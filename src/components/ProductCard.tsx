import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Clock, Download, Eye, Plus } from 'lucide-react';
import type { Product } from '../data/catalog';
import { useCart } from '../context/CartContext';
import { PreviewImage } from './PreviewImage';
import { PayhipBuyButton } from './PayhipBuyButton';
import { Tilt3DCard } from './Tilt3DCard';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToBag, isInBag, openBag, openLightbox } = useCart();
  const inBag = isInBag(product.slug);
  const isFree = product.price === 0 && !product.comingSoon;
  const isLandscape = product.coverOrientation === 'landscape';
  const savings = product.compareAtPrice ? product.compareAtPrice - product.price : 0;

  if (product.comingSoon) {
    return (
      <article className="flex h-full flex-col overflow-hidden rounded-[8px] border border-dashed border-[#0F3D2E]/28 bg-[#F2EEE4]/70">
        <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden border-b border-[#0F3D2E]/10 bg-[#E8E1D3]/60 px-5 pt-11 pb-5">
          <div className="h-full max-h-[206px] aspect-[3/4]">
            <PreviewImage
              alt={product.title}
              fallbackProduct={product}
              className="h-full w-full"
            />
          </div>
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#0F3D2E] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-[#FAF8F3]">
            <Clock className="h-3 w-3 text-[#FFAD70]" aria-hidden="true" />
            {product.releaseEta || 'Coming Soon'}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="mb-2 flex h-6 items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B54708] whitespace-nowrap">
              {product.seriesCode}
            </span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#4F5955] whitespace-nowrap">
              In Production
            </span>
          </div>

          <h3 className="font-serif text-[22px] font-bold leading-snug text-[#0F3D2E]">
            {product.title}
          </h3>
          <p className="mt-1 text-[14px] font-medium text-[#4F5955]">
            {product.subtitle}
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#4F5955]">
            {product.shortDescription}
          </p>

          <div className="mt-auto pt-5">
            <div className="border-t border-[#0F3D2E]/10 pt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[#4F5955]">
              {product.formatLabel}
            </div>
            <Link
              to="/about"
              className="mt-4 flex min-h-[44px] w-full items-center justify-center rounded-md border border-[#0F3D2E]/24 bg-white/70 px-4 text-[14px] font-medium text-[#0F3D2E] transition-colors hover:border-[#0F3D2E] hover:bg-white"
            >
              Read Publishing Notes
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="card-tactile group flex h-full flex-col overflow-hidden rounded-[8px] hover:-translate-y-1.5">
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden border-b border-[#0F3D2E]/10 bg-gradient-to-b from-[#F5F1E8] to-[#ECE6D8] px-5 pt-11 pb-5 sm:px-6 sm:pt-11 sm:pb-6">
        <Tilt3DCard
          maxTilt={4.5}
          glare={!isLandscape}
          className={
            isLandscape
              ? 'flex h-full w-full items-center justify-center'
              : 'flex h-full aspect-[187/242] items-center justify-center'
          }
        >
          <Link
            to={`/books/${product.slug}`}
            className="flex h-full w-full items-center justify-center"
            aria-label={`View ${product.title}`}
          >
            <PreviewImage
              src={product.coverSrc}
              alt={product.previews[0]?.alt || product.title}
              fallbackProduct={product}
              fit={isLandscape ? 'contain' : 'cover'}
              book3d={!isLandscape}
              showPageEdges={!isLandscape && product.price > 0}
              loading="eager"
              className={
                isLandscape
                  ? 'rounded-[3px] border border-[#0F3D2E]/12 bg-white shadow-[0_10px_24px_-8px_rgba(9,38,28,0.22),0_2px_6px_rgba(9,38,28,0.1)]'
                  : ''
              }
            />
          </Link>
        </Tilt3DCard>

        {product.badge && (
          <span
            className={`absolute top-3 left-3 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] ${
              isFree
                ? 'border border-[#F4B88A] bg-[#FFF1E6] text-[#B54708]'
                : product.compareAtPrice
                  ? 'bg-[#E0641A] text-white shadow-[0_4px_12px_-4px_rgba(224,100,26,0.6)]'
                  : 'bg-[#0F3D2E] text-[#FAF8F3]'
            }`}
          >
            {product.badge}
          </span>
        )}

        {product.previews.length > 0 && (
          <button
            type="button"
            onClick={() => openLightbox(product.previews, 0)}
            className="absolute right-3 bottom-3 z-20 inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#0F3D2E]/18 bg-white/96 px-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#0F3D2E] shadow-sm backdrop-blur-xs transition-colors hover:border-[#E0641A] hover:text-[#B54708]"
            aria-label={`Look inside ${product.title}`}
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Look Inside</span>
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Locked single-line metadata row for exact horizontal title baseline alignment */}
        <div className="mb-2 flex h-6 items-center justify-between gap-2 overflow-hidden">
          <span className="truncate font-mono text-[10.5px] font-semibold uppercase tracking-[0.11em] text-[#B54708] whitespace-nowrap">
            {product.seriesCode}
          </span>
          <span className="shrink-0 font-mono text-[10.5px] text-[#4F5955] whitespace-nowrap">
            {product.pageCountLabel}
          </span>
        </div>

        <h3 className="font-serif text-[22px] font-bold leading-snug text-[#0F3D2E]">
          <Link to={`/books/${product.slug}`} className="transition-colors hover:text-[#B54708]">
            {product.title}
          </Link>
        </h3>
        <p className="mt-1 text-[13.5px] font-medium text-[#4F5955]">
          {product.subtitle}
        </p>

        <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-[#202624]/86">
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-[#0F3D2E]/10 pt-4">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="font-mono text-[21px] font-bold text-[#0F3D2E] tabular-nums">
                {isFree ? '$0' : `$${product.price}`}
              </span>
              {product.compareAtPrice && (
                <span className="font-mono text-[13px] text-[#4F5955] line-through tabular-nums">
                  ${product.compareAtPrice}
                </span>
              )}
              {savings > 0 && (
                <span className="rounded-full border border-[#F4B88A] bg-[#FFF1E6] px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.06em] text-[#B54708]">
                  Save ${savings}
                </span>
              )}
              {isFree && (
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#B54708]">
                  Free PDF
                </span>
              )}
            </div>
            <span className="text-[12px] text-[#4F5955]">{product.licenseType}</span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <Link
              to={`/books/${product.slug}`}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#0F3D2E]/24 bg-white px-3 text-[13.5px] font-medium text-[#0F3D2E] transition-colors hover:border-[#0F3D2E] hover:bg-[#FAF8F3] whitespace-nowrap"
            >
              View Details
            </Link>

            {isFree ? (
              <PayhipBuyButton
                product={product}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md bg-[#0F3D2E] px-3 text-[13.5px] font-medium text-[#FAF8F3] shadow-xs transition-colors hover:bg-[#09261C] whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Get Free</span>
              </PayhipBuyButton>
            ) : inBag ? (
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={openBag}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-[#F4B88A] bg-[#FFF1E6] px-3 text-[13.5px] font-semibold text-[#B54708] transition-colors hover:bg-[#FFE4CE] whitespace-nowrap"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>In Bag</span>
              </motion.button>
            ) : (
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ y: 1, scale: 0.98 }}
                transition={{ duration: 0.14 }}
                onClick={() => addToBag(product, true)}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md bg-[#0F3D2E] px-3 text-[13.5px] font-medium text-[#FAF8F3] shadow-xs transition-colors hover:bg-[#175440] whitespace-nowrap"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add to Bag</span>
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
