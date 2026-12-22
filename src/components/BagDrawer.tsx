import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Lock, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { trackInitiateCheckout } from '../lib/analytics';
import {
  getMultiCartCheckoutUrl,
  isPlaceholderKey,
  openPayhipCheckoutForSingleKey,
} from '../lib/payhip';
import { PreviewImage } from './PreviewImage';

export const BagDrawer: React.FC = () => {
  const {
    items,
    itemCount,
    subtotal,
    isBagOpen,
    closeBag,
    removeFromBag,
    clearBag,
    openDemoCheckout,
  } = useCart();

  useEffect(() => {
    if (!isBagOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBag();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isBagOpen, closeBag]);

  const handleCheckout = () => {
    if (items.length === 0) return;
    trackInitiateCheckout(items);

    const hasPlaceholder = items.some((item) => isPlaceholderKey(item.payhipKey));

    if (items.length === 1) {
      const single = items[0];
      if (hasPlaceholder || !single.payhipKey) {
        closeBag();
        openDemoCheckout([single], 'single');
        return;
      }
      closeBag();
      openPayhipCheckoutForSingleKey(single.payhipKey);
      return;
    }

    if (hasPlaceholder) {
      closeBag();
      openDemoCheckout(items, 'multi');
      return;
    }

    const keys = items.map((item) => item.payhipKey!).filter(Boolean);
    const url = getMultiCartCheckoutUrl(keys);
    closeBag();
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isBagOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeBag}
            className="absolute inset-0 bg-[#09261C]/60 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF8F3] shadow-2xl"
          >
            <div className="flex h-16 items-center justify-between border-b border-[#0F3D2E]/13 bg-white px-5 sm:px-6">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#0F3D2E]" aria-hidden="true" />
                <h2 className="font-serif text-[20px] font-bold text-[#0F3D2E]">
                  Your Bag
                </h2>
                <span className="rounded-full bg-[#E0641A] px-2 py-0.5 font-mono text-[11px] font-semibold text-white tabular-nums">
                  {itemCount}
                </span>
              </div>

              <button
                type="button"
                onClick={closeBag}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md text-[#0F3D2E] transition-colors hover:bg-[#0F3D2E]/8"
                aria-label="Close bag"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#0F3D2E]/13 bg-white text-[#4F5955] shadow-xs">
                  <ShoppingBag className="h-6 w-6 stroke-[1.5]" aria-hidden="true" />
                </div>
                <p className="mt-4 font-serif text-[20px] font-semibold text-[#0F3D2E]">
                  Your bag is empty
                </p>
                <p className="mt-2 max-w-[260px] text-[14.5px] leading-relaxed text-[#4F5955]">
                  Explore our practical playbooks and printable planners—or grab a free operator pack.
                </p>
                <Link
                  to="/#catalog"
                  onClick={closeBag}
                  className="btn-orange-cta group mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-md px-5 text-[14px] font-semibold"
                >
                  <span>Browse Editions</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
                  <ul className="space-y-4">
                    {items.map((item) => (
                      <li
                        key={item.slug}
                        className="flex gap-3.5 rounded-[8px] border border-[#0F3D2E]/13 bg-white p-3.5 sheet-shadow"
                      >
                        <Link
                          to={`/books/${item.slug}`}
                          onClick={closeBag}
                          className="h-20 w-16 shrink-0 overflow-hidden rounded-[3px] border border-[#0F3D2E]/12 bg-[#F2EEE4]"
                        >
                          <PreviewImage
                            src={item.coverSrc}
                            alt={item.title}
                            fallbackProduct={item}
                            fit={item.coverOrientation === 'landscape' ? 'contain' : 'cover'}
                            compact
                          />
                        </Link>

                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#B54708]">
                                {item.seriesCode}
                              </span>
                              <Link
                                to={`/books/${item.slug}`}
                                onClick={closeBag}
                                className="block truncate font-serif text-[15.5px] font-bold leading-snug text-[#0F3D2E] hover:text-[#B54708]"
                              >
                                {item.title}
                              </Link>
                            </div>
                            <span className="shrink-0 font-mono text-[14px] font-bold text-[#0F3D2E] tabular-nums">
                              {item.price === 0 ? '$0' : `$${item.price}`}
                            </span>
                          </div>

                          <p className="mt-1 line-clamp-1 text-[12px] text-[#4F5955]">
                            {item.formatLabel}
                          </p>

                          <div className="mt-auto flex items-center justify-between pt-2">
                            <span className="text-[11px] text-[#4F5955]">
                              {item.licenseType}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeFromBag(item.slug)}
                              className="inline-flex min-h-[36px] items-center gap-1 rounded px-2 text-[12px] font-medium text-[#4F5955] transition-colors hover:bg-[#0F3D2E]/6 hover:text-[#0F3D2E]"
                              aria-label={`Remove ${item.title} from bag`}
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {items.length > 1 && (
                    <div className="mt-4 flex justify-end">
                      <button
                        type="button"
                        onClick={clearBag}
                        className="text-[12px] font-medium text-[#4F5955] underline underline-offset-4 hover:text-[#0F3D2E]"
                      >
                        Clear bag
                      </button>
                    </div>
                  )}
                </div>

                <div className="safe-pb border-t border-[#0F3D2E]/13 bg-white px-5 pt-5 sm:px-6">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[14px] font-medium text-[#4F5955]">Subtotal</span>
                    <span className="font-mono text-[22px] font-bold text-[#0F3D2E] tabular-nums">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[12.5px] text-[#4F5955]">
                    Instant digital ZIP / PDF delivery via Payhip secure checkout.
                    {items.length >= 2 && ' Multi-item bag opens combined checkout.'}
                  </p>

                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 1, scale: 0.985 }}
                    onClick={handleCheckout}
                    className="btn-orange-cta group mt-4 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-md px-5 text-[15px] font-semibold"
                  >
                    <Lock className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {items.length === 1
                        ? `Checkout — $${subtotal}`
                        : `Checkout ${items.length} Editions — $${subtotal}`}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </motion.button>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
