import React, { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Download,
  Eye,
  FileSpreadsheet,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import {
  type CatalogCategory,
  getFreeProducts,
  getProductBySlug,
  getProductsByCategory,
  QUIET_ADVANTAGE_SPREADS,
  STORE_FAQS,
} from '../data/catalog';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';
import { LookInsideShowcase } from '../components/LookInsideShowcase';
import { FaqAccordion } from '../components/FaqAccordion';
import { PreviewImage } from '../components/PreviewImage';
import { PayhipBuyButton } from '../components/PayhipBuyButton';
import { Reveal } from '../components/Reveal';
import { Tilt3DCard } from '../components/Tilt3DCard';

const SHELF_TABS: Array<'All Editions' | CatalogCategory> = [
  'All Editions',
  'Business & Ops',
  'Study & Focus',
  'Free Guides',
];

const STANDARDS = [
  {
    num: '01',
    icon: FileSpreadsheet,
    title: 'Real Working Files',
    body: 'Not just walls of PDF prose. Every flagship edition ships with editable Excel/Google Sheets trackers, Word docs, and plain-text copy-paste vaults ready to put to work the same afternoon.',
  },
  {
    num: '02',
    icon: BookOpen,
    title: 'Plain-English Operator Voice',
    body: 'Zero hype, zero vague filler, and zero buzzword salad. We explain workflows the way a calm senior operator explains them across a kitchen table—with concrete examples and honest boundaries.',
  },
  {
    num: '03',
    icon: Printer,
    title: 'Print & Screen Engineered',
    body: 'Formatted cleanly on US Letter grids with generous margins, clear typographic hierarchy, and easy-on-ink palettes so worksheets print crisply at home or open cleanly inside GoodNotes.',
  },
];

const heroItemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export const HomePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { openLightbox } = useCart();
  const prefersReducedMotion = useReducedMotion();

  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-linked 3D parallax depths
  const blueprintY = useTransform(heroScroll, [0, 1], [0, -34]);
  const bookY = useTransform(heroScroll, [0, 1], [0, -14]);
  const workbookY = useTransform(heroScroll, [0, 1], [0, -48]);

  const paramCat = searchParams.get('category');
  const initialTab: 'All Editions' | CatalogCategory =
    paramCat && SHELF_TABS.includes(paramCat as CatalogCategory)
      ? (paramCat as CatalogCategory)
      : 'All Editions';

  const [activeTab, setActiveTab] = useState<'All Editions' | CatalogCategory>(initialTab);

  useEffect(() => {
    if (paramCat && SHELF_TABS.includes(paramCat as CatalogCategory)) {
      setActiveTab(paramCat as CatalogCategory);
    } else if (!paramCat) {
      setActiveTab('All Editions');
    }
  }, [paramCat]);

  const handleSelectTab = (tab: 'All Editions' | CatalogCategory) => {
    setActiveTab(tab);
    if (tab === 'All Editions') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: tab }, { replace: true });
    }
  };

  const flagship = getProductBySlug('the-quiet-advantage')!;
  const freeGuides = getFreeProducts();
  const visibleProducts = getProductsByCategory(activeTab);

  return (
    <div className="bg-[#FAF8F3]">
      {/* EDITORIAL HERO WITH CHOREOGRAPHED ENTRANCE & 3D PARALLAX */}
      <section
        ref={heroRef}
        className="paper-grain relative border-b border-[#0F3D2E]/13 pt-6 pb-10 sm:py-14 lg:py-20"
      >
        <div className="editorial-container">
          <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <motion.div
                custom={0}
                initial="hidden"
                animate="visible"
                variants={heroItemVariants}
                className="inline-flex items-center gap-2 rounded-full border border-[#F4B88A] bg-[#FFF1E6] px-3 py-1"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#E0641A]" aria-hidden="true" />
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#B54708] sm:text-[11px]">
                  Field Guide Series &middot; No. 01
                </span>
              </motion.div>

              <motion.h1
                custom={0.07}
                initial="hidden"
                animate="visible"
                variants={heroItemVariants}
                className="display-hero mt-3.5 text-[#0F3D2E] sm:mt-5"
              >
                The Quiet Advantage
              </motion.h1>

              <motion.p
                custom={0.14}
                initial="hidden"
                animate="visible"
                variants={heroItemVariants}
                className="mt-2 font-serif text-[18px] italic leading-snug text-[#4F5955] sm:mt-3 sm:text-[23px]"
              >
                The Small Business Playbook for AI &amp; Automation
              </motion.p>

              <motion.p
                custom={0.21}
                initial="hidden"
                animate="visible"
                variants={heroItemVariants}
                className="mt-3 max-w-[56ch] text-[15.5px] leading-[1.62] text-[#202624] sm:mt-5 sm:text-[17px] sm:leading-[1.68]"
              >
                Practical field guides, playbooks, and operational toolkits—built to be used, not just read. Reclaim 10+ hours a week with calm, no-code workflows, a 5-tab Excel/Sheets ops workbook, and copy-paste customer follow-up scripts.
              </motion.p>

              <motion.div
                custom={0.28}
                initial="hidden"
                animate="visible"
                variants={heroItemVariants}
                className="mt-5 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3"
              >
                <motion.div whileHover={{ y: -2 }} whileTap={{ y: 1, scale: 0.985 }} transition={{ duration: 0.16 }}>
                  <Link
                    to="/books/the-quiet-advantage"
                    className="btn-orange-cta group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md px-6 text-[15px] font-semibold sm:min-h-[52px] sm:w-auto"
                  >
                    <span>
                      Explore Flagship Kit &mdash; $10{' '}
                      <span className="ml-1 text-[13px] line-through opacity-75">$49</span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </motion.div>

                <button
                  type="button"
                  onClick={() => openLightbox(QUIET_ADVANTAGE_SPREADS, 0)}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-[#0F3D2E]/28 bg-white px-5 text-[15px] font-medium text-[#0F3D2E] shadow-xs transition-colors hover:border-[#0F3D2E] hover:bg-[#F2EEE4] sm:min-h-[52px]"
                >
                  <Eye className="h-4 w-4 text-[#E0641A]" aria-hidden="true" />
                  <span>Look Inside Pages</span>
                </button>
              </motion.div>

              <motion.div
                custom={0.35}
                initial="hidden"
                animate="visible"
                variants={heroItemVariants}
                className="mt-4 flex flex-col gap-1.5 border-t border-[#0F3D2E]/12 pt-3.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#4F5955] sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 sm:gap-y-2 sm:pt-5 sm:text-[11px]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#E0641A]" aria-hidden="true" />
                  Instant ZIP Delivery
                </span>
                <span className="hidden sm:inline" aria-hidden="true">&bull;</span>
                <span>Excel + PDF + Scripts</span>
                <span className="hidden sm:inline" aria-hidden="true">&bull;</span>
                <span>Single-Business License</span>
              </motion.div>
            </div>

            {/* Right 3D Physical Book Stack + Scroll Parallax */}
            <div className="lg:col-span-5">
              <div className="perspective-stage relative mx-auto flex max-w-[440px] items-center justify-center py-2 sm:py-8 lg:max-w-none lg:py-4">
                {/* Warm orange ambient backlight separating Royal Green cover from warm paper */}
                <div
                  className="hero-orange-glow pointer-events-none absolute inset-0 rounded-full blur-2xl"
                  aria-hidden="true"
                />

                {/* Secondary floating workflow blueprint page (top-right) */}
                <motion.div
                  initial={{ opacity: 0, x: -24, rotate: 0 }}
                  animate={{ opacity: 1, x: 0, rotate: 6 }}
                  transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  style={prefersReducedMotion ? undefined : { y: blueprintY }}
                  className="absolute -top-2 right-0 z-0 hidden w-[46%] overflow-hidden rounded-[4px] border border-[#0F3D2E]/14 bg-white p-1.5 sheet-shadow sm:block lg:-right-2"
                >
                  <div className="aspect-[187/242] overflow-hidden rounded-[2px] bg-[#FAF8F3]">
                    <img
                      src="/assets/previews/quiet-advantage/04-ch7-workflow-blueprints.png"
                      alt="Workflow Blueprints preview page"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </motion.div>

                {/* Primary 3D-tilted flagship book cover with interactive mouse tilt + page edges */}
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  style={prefersReducedMotion ? undefined : { y: bookY }}
                  className="relative z-10 w-[70%] max-w-[270px] sm:mr-14 sm:w-[68%] sm:max-w-[300px] lg:mr-10 lg:w-[72%]"
                >
                  <Tilt3DCard maxTilt={6} className="w-full">
                    <button
                      type="button"
                      onClick={() => openLightbox(QUIET_ADVANTAGE_SPREADS, 0)}
                      className="block w-full text-left"
                      aria-label="Open full-screen preview of The Quiet Advantage"
                    >
                      <div className="aspect-[187/242] w-full">
                        <PreviewImage
                          src={flagship.coverSrc}
                          alt="The Quiet Advantage cover"
                          fallbackProduct={flagship}
                          book3d
                          showPageEdges
                          loading="eager"
                        />
                      </div>
                    </button>
                  </Tilt3DCard>
                </motion.div>

                {/* Floating Excel workbook preview card (bottom-right) */}
                <motion.div
                  initial={{ opacity: 0, y: 30, x: -16 }}
                  animate={{ opacity: 1, y: 0, x: 0 }}
                  transition={{ duration: 0.65, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  style={prefersReducedMotion ? undefined : { y: workbookY }}
                  className="absolute -right-1 bottom-2 z-20 hidden w-[56%] max-w-[238px] sm:block"
                >
                  <div className="animate-gentle-float overflow-hidden rounded-[6px] border border-[#0F3D2E]/15 bg-white p-1.5 shadow-[0_18px_36px_-10px_rgba(9,38,28,0.22),0_4px_10px_rgba(9,38,28,0.08)]">
                    <div className="mb-1 flex items-center justify-between px-1">
                      <span className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.1em] text-[#B54708]">
                        5-Tab Ops Workbook
                      </span>
                      <span className="rounded bg-[#FFF1E6] px-1 font-mono text-[8px] font-semibold text-[#B54708]">
                        XLSX
                      </span>
                    </div>
                    <div className="aspect-[242/187] overflow-hidden rounded-[2px] border border-[#0F3D2E]/10 bg-[#FAF8F3]">
                      <img
                        src="/assets/previews/quiet-advantage/workbook-preview-time-leak.png"
                        alt="Time-Leak Audit spreadsheet preview"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Mobile companion caption */}
              <div className="mt-2 flex items-center justify-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#4F5955] sm:hidden">
                <span>Tap cover to look inside</span>
                <span aria-hidden="true">&bull;</span>
                <span>Includes 5-Tab XLSX</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATALOG SHELF WITH INTERACTIVE TABS */}
      <section id="catalog" className="py-16 sm:py-20 lg:py-24">
        <div className="editorial-container">
          <div className="flex flex-col justify-between gap-6 border-b border-[#0F3D2E]/13 pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B54708]">
                The Catalog
              </p>
              <h2 className="display-section mt-2 text-[#0F3D2E]">
                Current Editions &amp; Starter Packs
              </h2>
            </div>

            {/* Scrollable shelf tabs with Framer Motion layoutId */}
            <div className="tab-fade-mask -mx-1 overflow-x-auto no-scrollbar">
              <div
                role="tablist"
                aria-label="Filter editions by shelf"
                className="flex min-w-max items-center gap-1 px-1"
              >
                {SHELF_TABS.map((tab) => {
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectTab(tab)}
                      className={`relative min-h-[44px] px-4 text-[14px] font-medium transition-colors whitespace-nowrap ${
                        isActive
                          ? 'text-[#0F3D2E] font-semibold'
                          : 'text-[#4F5955] hover:text-[#0F3D2E]'
                      }`}
                    >
                      {tab}
                      {isActive && (
                        <motion.span
                          layoutId="shelfTabIndicator"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute right-3 bottom-0 left-3 h-[2.5px] rounded-full bg-[#E0641A]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.995 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7"
            >
              {visibleProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* LOOK INSIDE BEFORE YOU BUY */}
      <LookInsideShowcase />

      {/* RICH ROYAL GREEN BRAND PILLAR BAND: THE DORAN PRESS STANDARD */}
      <section
        id="standard"
        className="relative overflow-hidden bg-gradient-to-br from-[#0F3D2E] via-[#0D3528] to-[#09261C] py-16 text-[#FAF8F3] sm:py-20 lg:py-24"
      >
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#E0641A]/12 blur-3xl"
          aria-hidden="true"
        />
        <div className="editorial-container relative z-10">
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FFAD70]">
                The Doran Press Standard
              </p>
              <h2 className="display-section mt-2 text-[#FAF8F3]">
                Why our guides don&apos;t read like generic AI PDFs
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-[#CFE0D9]">
                Every volume is built as a working desk tool—paired with live spreadsheets, print-ready layouts, and honest scope rules.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-7">
            {STANDARDS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.num} delay={idx * 0.06}>
                  <div className="group flex h-full flex-col rounded-[8px] border border-[#FAF8F3]/12 bg-white p-6 text-[#202624] shadow-[0_20px_42px_-16px_rgba(0,0,0,0.42)] transition-transform duration-300 hover:-translate-y-1 sm:p-7">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF1E6] font-mono text-[11.5px] font-bold text-[#B54708] ring-1 ring-[#F4B88A]">
                        {item.num}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#0F3D2E]/8 text-[#0F3D2E] transition-colors group-hover:bg-[#0F3D2E] group-hover:text-white">
                        <Icon className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="mt-5 font-serif text-[22px] font-bold text-[#0F3D2E]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.68] text-[#4F5955]">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* FREE STARTER LIBRARY BAND */}
      <section className="border-b border-[#0F3D2E]/12 bg-[#F2EEE4] py-16 sm:py-20 lg:py-24">
        <div className="editorial-container">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B54708]">
                Free Starter Library &middot; $0 Editions
              </p>
              <h2 className="display-section mt-2 text-[#0F3D2E]">
                Test our approach before you spend a dollar
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-[#4F5955]">
                Download either print-ready starter PDF free—no subscription trap and no credit card needed.
              </p>
            </div>
            <Link
              to="/free-guides"
              className="group inline-flex min-h-[44px] items-center gap-1.5 self-start font-mono text-[12px] font-semibold uppercase tracking-[0.1em] text-[#0F3D2E] underline decoration-[#E0641A] decoration-2 underline-offset-4 hover:text-[#B54708] md:self-auto"
            >
              <span>View Free Library</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {freeGuides.map((guide) => (
              <div
                key={guide.slug}
                className="card-tactile flex flex-col gap-5 rounded-[8px] p-5 sm:flex-row sm:items-center sm:p-6"
              >
                <div className="h-40 w-32 shrink-0 overflow-hidden rounded-[3px] border border-[#0F3D2E]/12 bg-[#FAF8F3] shadow-[0_10px_22px_-8px_rgba(9,38,28,0.2)]">
                  <PreviewImage
                    src={guide.coverSrc}
                    alt={guide.title}
                    fallbackProduct={guide}
                    fit="cover"
                    compact
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#B54708]">
                    {guide.seriesCode} &middot; $0
                  </span>
                  <h3 className="mt-1.5 font-serif text-[21px] font-bold leading-snug text-[#0F3D2E]">
                    {guide.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[14.5px] leading-relaxed text-[#4F5955]">
                    {guide.shortDescription}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <PayhipBuyButton
                      product={guide}
                      className="btn-orange-cta inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md px-4 text-[13.5px] font-semibold whitespace-nowrap"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download Free</span>
                    </PayhipBuyButton>
                    <Link
                      to={`/books/${guide.slug}`}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#0F3D2E]/24 bg-white px-4 text-[13.5px] font-medium text-[#0F3D2E] transition-colors hover:border-[#0F3D2E] hover:bg-[#FAF8F3] whitespace-nowrap"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="editorial-container max-w-4xl">
          <div className="mb-10">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B54708]">
              Common Questions
            </p>
            <h2 className="display-section mt-2 text-[#0F3D2E]">
              Delivery, files &amp; licensing
            </h2>
          </div>

          <FaqAccordion items={STORE_FAQS} defaultOpenIndex={0} />
        </div>
      </section>
    </div>
  );
};
