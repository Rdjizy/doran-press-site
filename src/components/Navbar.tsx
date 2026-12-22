import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const NAV_LINKS = [
  { label: 'Catalog', to: '/#catalog' },
  { label: 'Business & Ops', to: '/?category=Business+%26+Ops#catalog' },
  { label: 'Study & Focus', to: '/?category=Study+%26+Focus#catalog' },
  { label: 'Free Guides', to: '/free-guides' },
  { label: 'About', to: '/about' },
];

export const Navbar: React.FC = () => {
  const { itemCount, openBag } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const hasItems = itemCount > 0;

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b transition-all duration-200 ${
          scrolled
            ? 'border-[#0F3D2E]/16 bg-[#FAF8F3]/97 shadow-[0_6px_18px_-10px_rgba(9,38,28,0.12)] backdrop-blur-sm'
            : 'border-[#0F3D2E]/12 bg-[#FAF8F3]'
        }`}
      >
        <div className="editorial-container flex h-16 items-center justify-between gap-4 lg:h-[72px]">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-1.5 font-serif text-[19px] font-bold tracking-[0.06em] text-[#0F3D2E] uppercase whitespace-nowrap sm:text-[21px]"
          >
            <span>Doran Press</span>
            <span
              className="mb-2.5 inline-block h-[7px] w-[7px] rounded-full bg-[#E0641A] shadow-[0_0_0_2px_rgba(224,100,26,0.16)]"
              aria-hidden="true"
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-7"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                (item.to === '/free-guides' && location.pathname === '/free-guides') ||
                (item.to === '/about' && location.pathname === '/about');
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`group relative inline-flex min-h-[44px] items-center text-[14px] font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#0F3D2E]'
                      : 'text-[#0F3D2E]/78 hover:text-[#0F3D2E]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 bottom-2 left-0 h-[2px] origin-left bg-[#E0641A] transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <motion.button
              type="button"
              onClick={openBag}
              key={itemCount}
              initial={hasItems ? { scale: 0.92 } : false}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 460, damping: 20 }}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-full border px-3 text-[13px] font-medium transition-colors sm:px-3.5 ${
                hasItems
                  ? 'border-[#F4B88A] bg-[#FFF1E6] text-[#B54708] shadow-xs hover:bg-[#FFE5D0]'
                  : 'border-[#0F3D2E]/14 bg-white/75 text-[#0F3D2E] hover:border-[#0F3D2E]/35 hover:bg-white'
              }`}
              aria-label={`Open shopping bag, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}
            >
              <ShoppingBag className="h-[16px] w-[16px] stroke-[1.85]" aria-hidden="true" />
              <span className="font-mono text-[12px] font-semibold tracking-wide tabular-nums">
                Bag ({itemCount})
              </span>
            </motion.button>

            <Link
              to="/books/missed-call-quote-script-pack"
              className="btn-orange-cta group hidden min-h-[42px] items-center gap-1.5 rounded-full px-4 text-[13px] font-semibold whitespace-nowrap lg:inline-flex"
            >
              <span>Free Scripts</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#0F3D2E]/18 bg-white/70 text-[#0F3D2E] transition-colors hover:bg-[#0F3D2E]/6 lg:hidden"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile menu">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-[#09261C]/60 backdrop-blur-[2px]"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="absolute inset-y-0 right-0 flex w-full max-w-[320px] flex-col bg-[#FAF8F3] shadow-2xl"
            >
              <div className="flex h-16 items-center justify-between border-b border-[#0F3D2E]/12 px-5">
                <span className="inline-flex items-center gap-1.5 font-serif text-lg font-bold tracking-[0.06em] text-[#0F3D2E] uppercase">
                  Doran Press
                  <span className="mb-2 inline-block h-[6px] w-[6px] rounded-full bg-[#E0641A]" aria-hidden="true" />
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md text-[#0F3D2E] hover:bg-[#0F3D2E]/6"
                  aria-label="Close navigation menu"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-5 py-4" aria-label="Mobile navigation">
                <ul className="divide-y divide-[#0F3D2E]/10">
                  {NAV_LINKS.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.to}
                        onClick={() => setMobileOpen(false)}
                        className="group flex min-h-[52px] items-center justify-between font-serif text-[20px] font-medium text-[#0F3D2E] transition-colors hover:text-[#B54708]"
                      >
                        <span>{item.label}</span>
                        <ArrowRight
                          className="h-4 w-4 text-[#E0641A] transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 space-y-3 border-t border-[#0F3D2E]/12 pt-6">
                  <Link
                    to="/books/missed-call-quote-script-pack"
                    onClick={() => setMobileOpen(false)}
                    className="btn-orange-cta group flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md px-5 text-[15px] font-semibold"
                  >
                    <span>Download Free Scripts</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      openBag();
                    }}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md border border-[#0F3D2E]/25 bg-white px-5 text-[15px] font-medium text-[#0F3D2E] hover:bg-[#F2EEE4]"
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    <span className="tabular-nums">View Bag ({itemCount})</span>
                  </button>
                </div>
              </nav>

              <div className="border-t border-[#0F3D2E]/12 px-5 py-4 text-xs text-[#4F5955]">
                Independent digital editions — instant ZIP &amp; PDF delivery.
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
