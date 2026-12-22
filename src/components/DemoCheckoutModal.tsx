import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, FileCode2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { getMultiCartCheckoutUrl, getSingleCheckoutUrl, isPlaceholderKey } from '../lib/payhip';

export const DemoCheckoutModal: React.FC = () => {
  const { demoCheckout, closeDemoCheckout } = useCart();

  useEffect(() => {
    if (!demoCheckout.isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDemoCheckout();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [demoCheckout.isOpen, closeDemoCheckout]);

  const { items, mode } = demoCheckout;
  const subtotal = items.reduce((sum, i) => sum + i.price, 0);
  const previewUrl =
    mode === 'multi'
      ? getMultiCartCheckoutUrl(items.map((i) => i.payhipKey || 'KEY'))
      : getSingleCheckoutUrl(items[0]?.payhipKey || 'KEY');

  return (
    <AnimatePresence>
      {demoCheckout.isOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Demo checkout preview"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDemoCheckout}
            className="absolute inset-0 bg-[#09261C]/65 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-[10px] border border-[#0F3D2E]/15 bg-[#FAF8F3] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#0F3D2E]/12 bg-white px-5 py-4 sm:px-6">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#B54708]">
                  <AlertCircle className="h-3.5 w-3.5 text-[#E0641A]" aria-hidden="true" />
                  Demo Checkout Preview
                </span>
                <h2 className="mt-1 font-serif text-[22px] font-bold text-[#0F3D2E]">
                  Payhip Key Setup Notice
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDemoCheckout}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md text-[#0F3D2E] hover:bg-[#0F3D2E]/6"
                aria-label="Close demo checkout modal"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-4 px-5 py-5 sm:px-6">
              <p className="text-[14.5px] leading-relaxed text-[#202624]">
                One or more selected editions still use a placeholder Payhip key, so checkout is safely intercepted here instead of sending you to a 404 page.
              </p>

              <div className="rounded-[8px] border border-[#0F3D2E]/13 bg-white p-4">
                <div className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#4F5955]">
                  Order Summary ({mode === 'multi' ? 'Multi-Item Cart' : 'Single Item Overlay'})
                </div>
                <ul className="divide-y divide-[#0F3D2E]/8">
                  {items.map((item) => {
                    const placeholder = isPlaceholderKey(item.payhipKey);
                    return (
                      <li key={item.slug} className="flex items-start justify-between gap-3 py-2.5">
                        <div className="min-w-0">
                          <div className="font-serif text-[15px] font-bold text-[#0F3D2E]">
                            {item.title}
                          </div>
                          <div className="mt-0.5 flex flex-wrap items-center gap-2 font-mono text-[10.5px]">
                            <span className={placeholder ? 'text-[#B54708]' : 'text-[#0F3D2E]'}>
                              key: {item.payhipKey || 'UNSET'}
                            </span>
                            {!placeholder && (
                              <span className="inline-flex items-center gap-1 rounded bg-[#0F3D2E]/8 px-1.5 py-0.5 text-[#0F3D2E]">
                                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                                Live
                              </span>
                            )}
                          </div>
                        </div>
                        <span className="shrink-0 font-mono text-[14px] font-bold text-[#0F3D2E] tabular-nums">
                          {item.price === 0 ? '$0' : `$${item.price}`}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-2 flex items-center justify-between border-t border-[#0F3D2E]/12 pt-3">
                  <span className="text-[13.5px] font-medium text-[#4F5955]">Total</span>
                  <span className="font-mono text-[18px] font-bold text-[#0F3D2E] tabular-nums">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="rounded-[8px] border border-[#F4B88A] bg-[#FFF1E6] p-4 text-[13.5px] text-[#202624]">
                <div className="flex items-center gap-2 font-semibold text-[#B54708]">
                  <FileCode2 className="h-4 w-4 shrink-0 text-[#E0641A]" aria-hidden="true" />
                  <span>Where to activate live checkout</span>
                </div>
                <p className="mt-1.5 leading-relaxed">
                  Paste your real Payhip product key into{' '}
                  <code className="rounded bg-white/85 px-1.5 py-0.5 font-mono text-[12px] text-[#0F3D2E]">
                    src/config/store.ts
                  </code>{' '}
                  under <code className="font-mono text-[12px]">PAYHIP_KEYS</code>. Once replaced, clicking Buy Now or Download Free opens Payhip&apos;s live on-site overlay automatically.
                </p>
                <div className="mt-2.5 overflow-x-auto rounded bg-white/90 px-2.5 py-2 font-mono text-[11px] text-[#4F5955]">
                  {previewUrl}
                </div>
              </div>
            </div>

            <div className="flex justify-end border-t border-[#0F3D2E]/12 bg-white px-5 py-3.5 sm:px-6">
              <button
                type="button"
                onClick={closeDemoCheckout}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#0F3D2E] px-5 text-[14px] font-medium text-[#FAF8F3] hover:bg-[#09261C]"
              >
                Got it
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
