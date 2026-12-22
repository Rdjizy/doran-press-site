import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Download,
  FileSpreadsheet,
  FileText,
  Lock,
  Maximize2,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import { getProductBySlug, PRODUCTS, STORE_FAQS } from '../data/catalog';
import { useCart } from '../context/CartContext';
import { trackViewContent } from '../lib/analytics';
import { PreviewImage } from '../components/PreviewImage';
import { PayhipBuyButton } from '../components/PayhipBuyButton';
import { FaqAccordion } from '../components/FaqAccordion';
import { ProductCard } from '../components/ProductCard';
import { Tilt3DCard } from '../components/Tilt3DCard';

type DetailTab = 'overview' | 'kit' | 'toc' | 'license';
type InnerKitTab = 'guide' | 'workbook' | 'vault';

export const ProductPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { addToBag, isInBag, openBag, openLightbox } = useCart();

  const [selectedPreviewIdx, setSelectedPreviewIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<DetailTab>('overview');
  const [innerKitTab, setInnerKitTab] = useState<InnerKitTab>('guide');
  const [openPartId, setOpenPartId] = useState<string | null>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const heroCtaRef = useRef<HTMLDivElement | null>(null);

  // Reading progress hairline pinned under sticky navbar
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    setSelectedPreviewIdx(0);
    setActiveTab('overview');
    setInnerKitTab('guide');
    setOpenPartId(product?.chapters?.[0]?.id ?? null);

    if (product && !product.comingSoon) {
      trackViewContent(product);
    }
  }, [product?.slug]);

  useEffect(() => {
    const el = heroCtaRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowStickyBar(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [product?.slug]);

  if (!product || product.comingSoon) {
    return (
      <div className="editorial-container py-20 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B54708]">
          Catalog Notice
        </p>
        <h1 className="display-section mt-2 text-[#0F3D2E]">
          Edition not found
        </h1>
        <p className="mx-auto mt-3 max-w-md text-[15.5px] text-[#4F5955]">
          This edition may be in production or moved. Browse our current catalog below.
        </p>
        <Link
          to="/#catalog"
          className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#0F3D2E] px-5 text-[14px] font-medium text-[#FAF8F3]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Catalog</span>
        </Link>
      </div>
    );
  }

  const isFree = product.price === 0;
  const inBag = isInBag(product.slug);
  const currentSpread = product.previews[selectedPreviewIdx];
  const isCover3D =
    selectedPreviewIdx === 0 &&
    (currentSpread?.orientation === 'portrait' || product.coverOrientation === 'portrait');
  const savings = product.compareAtPrice ? product.compareAtPrice - product.price : 0;

  const relatedProducts = PRODUCTS.filter(
    (p) => p.slug !== product.slug && !p.comingSoon,
  ).slice(0, 3);

  const detailTabs: Array<{ id: DetailTab; label: string }> = [
    { id: 'overview', label: 'Overview' },
    { id: 'kit', label: "What's Inside the Kit" },
    ...(product.chapters && product.chapters.length > 0
      ? [{ id: 'toc' as DetailTab, label: 'Table of Contents' }]
      : []),
    { id: 'license', label: 'License & FAQ' },
  ];

  const faqsToShow = product.productFaqs?.length ? product.productFaqs : STORE_FAQS.slice(0, 3);

  return (
    <div className="bg-[#FAF8F3] pb-24 md:pb-0">
      {/* Brand Orange Reading Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="pointer-events-none fixed top-16 right-0 left-0 z-40 h-[2.5px] origin-left bg-[#E0641A] lg:top-[72px]"
      />

      {/* Breadcrumb */}
      <div className="border-b border-[#0F3D2E]/10 bg-[#FAF8F3]">
        <div className="editorial-container flex min-h-[48px] items-center gap-2 py-2 text-[13px] text-[#4F5955]">
          <Link to="/" className="hover:text-[#0F3D2E]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/#catalog" className="hover:text-[#0F3D2E]">
            Catalog
          </Link>
          <span aria-hidden="true">/</span>
          <span className="truncate font-medium text-[#0F3D2E]">{product.title}</span>
        </div>
      </div>

      {/* Focused Split Hero */}
      <section className="py-10 sm:py-14 lg:py-16">
        <div className="editorial-container">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left: 3D Cover + Framed Thumbnail Switcher */}
            <div className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-[8px] border border-[#0F3D2E]/14 bg-white sheet-shadow">
                <button
                  type="button"
                  onClick={() =>
                    product.previews.length > 0 &&
                    openLightbox(product.previews, selectedPreviewIdx)
                  }
                  className="group relative flex aspect-[4/3] w-full items-center justify-center bg-gradient-to-b from-[#F5F1E8] to-[#ECE6D8] p-5 sm:p-8"
                  aria-label={`Zoom preview of ${currentSpread?.label || product.title}`}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSpread?.id || product.slug}
                      initial={{ opacity: 0, y: 6, scale: 0.985 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="flex h-full w-full items-center justify-center"
                    >
                      {isCover3D ? (
                        <Tilt3DCard
                          maxTilt={4}
                          glare
                          className="flex h-full aspect-[187/242] max-w-full items-center justify-center"
                        >
                          <PreviewImage
                            src={currentSpread?.src || product.coverSrc}
                            alt={currentSpread?.alt || product.title}
                            fallbackProduct={product}
                            fit="cover"
                            book3d
                            showPageEdges={!isFree}
                            loading="eager"
                            className="transition-transform duration-300 group-hover:scale-[1.015]"
                          />
                        </Tilt3DCard>
                      ) : (
                        <PreviewImage
                          src={currentSpread?.src || product.coverSrc}
                          alt={currentSpread?.alt || product.title}
                          fallbackProduct={product}
                          fit="contain"
                          loading="eager"
                          className="rounded-[3px] shadow-[0_14px_30px_rgba(9,38,28,0.2)] transition-transform duration-300 group-hover:scale-[1.015]"
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {product.previews.length > 0 && (
                    <span className="absolute right-3 bottom-3 z-20 inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#0F3D2E]/18 bg-white/96 px-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#0F3D2E] shadow-xs">
                      <Maximize2 className="h-3.5 w-3.5 text-[#E0641A]" aria-hidden="true" />
                      <span>Zoom Page</span>
                    </span>
                  )}
                </button>

                {currentSpread && (
                  <div className="border-t border-[#0F3D2E]/10 px-4 py-3 text-[13px] text-[#4F5955] sm:px-5">
                    <span className="mr-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#B54708]">
                      {currentSpread.spec}
                    </span>
                    <span className="text-[#0F3D2E]">{currentSpread.label}</span>
                  </div>
                )}
              </div>

              {product.previews.length > 1 && (
                <div className="no-scrollbar mt-4 flex gap-2.5 overflow-x-auto pb-1">
                  {product.previews.map((spread, idx) => {
                    const isActive = idx === selectedPreviewIdx;
                    const isLand = spread.orientation === 'landscape';
                    return (
                      <button
                        key={spread.id}
                        type="button"
                        onClick={() => setSelectedPreviewIdx(idx)}
                        className={`relative h-[74px] shrink-0 overflow-hidden rounded-[5px] border transition-all ${
                          isLand ? 'w-[92px] bg-[#F2EEE4] p-1' : 'w-[60px] bg-white p-1'
                        } ${
                          isActive
                            ? 'border-[#E0641A] opacity-100 shadow-sm ring-1 ring-[#E0641A]'
                            : 'border-[#0F3D2E]/16 opacity-80 hover:border-[#0F3D2E]/40 hover:opacity-100'
                        }`}
                        aria-label={`Preview ${spread.label}`}
                      >
                        <PreviewImage
                          src={spread.src}
                          alt={spread.label}
                          fallbackProduct={product}
                          fit="cover"
                          className={`rounded-[2px] ${isLand ? 'object-left-top' : 'object-top'}`}
                          compact
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right: Conversion Panel */}
            <div className="min-w-0 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B54708]">
                  {product.seriesCode}
                </span>
                {product.badge && (
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] ${
                      isFree
                        ? 'border border-[#F4B88A] bg-[#FFF1E6] text-[#B54708]'
                        : product.compareAtPrice
                          ? 'bg-[#E0641A] text-white'
                          : 'bg-[#0F3D2E] text-[#FAF8F3]'
                    }`}
                  >
                    {product.badge}
                  </span>
                )}
              </div>

              <h1 className="display-product mt-3 text-[#0F3D2E]">
                {product.title}
              </h1>
              <p className="mt-2 font-serif text-[19px] italic leading-snug text-[#4F5955]">
                {product.subtitle}
              </p>

              {/* Price block */}
              <div className="mt-6 flex flex-wrap items-center gap-3 border-y border-[#0F3D2E]/13 py-4">
                <span className="font-mono text-[34px] font-bold leading-none text-[#0F3D2E] tabular-nums">
                  {isFree ? '$0' : `$${product.price}`}
                </span>
                {product.compareAtPrice && (
                  <span className="font-mono text-[18px] text-[#4F5955] line-through tabular-nums">
                    ${product.compareAtPrice}
                  </span>
                )}
                {savings > 0 && (
                  <span className="rounded-full bg-[#E0641A] px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-white">
                    Save ${savings}
                  </span>
                )}
                <span className="rounded-full border border-[#F4B88A] bg-[#FFF1E6] px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#B54708]">
                  {isFree ? 'Free Download' : 'One-Time Payment'}
                </span>
              </div>

              <p className="mt-5 text-[16px] leading-[1.68] text-[#202624]">
                {product.shortDescription}
              </p>

              {/* Format breakdown */}
              <div className="mt-6 rounded-[8px] border border-[#0F3D2E]/14 bg-white p-5 sheet-shadow">
                <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#B54708]">
                  Included Files &middot; {product.pageCountLabel}
                </div>
                <ul className="mt-3 space-y-2 text-[14px] text-[#202624]">
                  {product.formatItems.map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <Check
                        className="mt-1 h-3.5 w-3.5 shrink-0 text-[#E0641A]"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Primary conversion actions */}
              <div ref={heroCtaRef} className="mt-6 flex flex-col gap-3 sm:flex-row">
                <PayhipBuyButton
                  product={product}
                  className="btn-orange-cta inline-flex min-h-[54px] flex-1 items-center justify-center gap-2 rounded-md px-6 text-[15.5px] font-semibold"
                >
                  {isFree ? (
                    <>
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download Free PDF</span>
                    </>
                  ) : (
                    <>
                      <Lock className="h-4 w-4" aria-hidden="true" />
                      <span>Buy Now &mdash; ${product.price}</span>
                    </>
                  )}
                </PayhipBuyButton>

                {!isFree &&
                  (inBag ? (
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={openBag}
                      className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-md border border-[#F4B88A] bg-[#FFF1E6] px-6 text-[15px] font-semibold text-[#B54708] transition-colors hover:bg-[#FFE5CE]"
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>In Bag &mdash; View Bag</span>
                    </motion.button>
                  ) : (
                    <motion.button
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ y: 1, scale: 0.985 }}
                      onClick={() => addToBag(product, true)}
                      className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-md border border-[#0F3D2E]/30 bg-white px-6 text-[15px] font-semibold text-[#0F3D2E] shadow-xs transition-colors hover:border-[#0F3D2E] hover:bg-[#0F3D2E] hover:text-white"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>Add to Bag</span>
                    </motion.button>
                  ))}
              </div>

              {/* Delivery trust bullets */}
              <div className="mt-5 grid gap-2.5 text-[13px] text-[#4F5955] sm:grid-cols-3">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#E0641A]" aria-hidden="true" />
                  <span>On-site Payhip checkout</span>
                </div>
                <div className="flex items-center gap-2">
                  <Download className="h-4 w-4 shrink-0 text-[#E0641A]" aria-hidden="true" />
                  <span>Instant digital download</span>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 shrink-0 text-[#E0641A]" aria-hidden="true" />
                  <span>{product.licenseType}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE PRODUCT DETAIL TABS */}
      <section className="border-t border-[#0F3D2E]/13 bg-white py-14 sm:py-16">
        <div className="editorial-container">
          <div className="tab-fade-mask -mx-1 overflow-x-auto border-b border-[#0F3D2E]/13 no-scrollbar">
            <div
              role="tablist"
              aria-label="Product details"
              className="flex min-w-max items-center gap-1 px-1"
            >
              {detailTabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative min-h-[48px] px-4 text-[14.5px] font-medium transition-colors whitespace-nowrap sm:px-5 ${
                      isActive ? 'text-[#0F3D2E] font-semibold' : 'text-[#4F5955] hover:text-[#0F3D2E]'
                    }`}
                  >
                    {tab.label}
                    {isActive && (
                      <motion.span
                        layoutId="productDetailTab"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute right-3 bottom-0 left-3 h-[2.5px] rounded-full bg-[#E0641A]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-8">
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="grid gap-10 lg:grid-cols-12"
                >
                  <div className="space-y-4 lg:col-span-7">
                    <h2 className="font-serif text-[26px] font-bold text-[#0F3D2E]">
                      About this edition
                    </h2>
                    {product.fullDescription.map((para, i) => (
                      <p
                        key={i}
                        className="max-w-[65ch] text-[16px] leading-[1.72] text-[#202624]"
                      >
                        {para}
                      </p>
                    ))}
                  </div>

                  <div className="space-y-6 lg:col-span-5">
                    <div className="rounded-[8px] border border-[#0F3D2E]/12 bg-[#FAF8F3] p-6">
                      <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B54708]">
                        Key Highlights
                      </h3>
                      <ul className="mt-4 space-y-2.5 text-[14.5px] leading-relaxed text-[#202624]">
                        {product.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2.5">
                            <Check
                              className="mt-1 h-4 w-4 shrink-0 text-[#E0641A]"
                              aria-hidden="true"
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-[8px] border border-[#0F3D2E]/12 bg-[#FAF8F3] p-6">
                      <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F3D2E]">
                        Built Specifically For
                      </h3>
                      <ul className="mt-3 space-y-2 text-[14.5px] text-[#4F5955]">
                        {product.whoIsItFor.map((w) => (
                          <li key={w} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E0641A]" aria-hidden="true" />
                            <span>{w}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'kit' && (
                <motion.div
                  key="kit"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                >
                  {product.kitBreakdown ? (
                    <div>
                      <div className="mb-6 flex flex-wrap gap-2">
                        {[
                          { id: 'guide' as InnerKitTab, label: '1. 34-Page Field Guide', icon: BookOpen },
                          { id: 'workbook' as InnerKitTab, label: '2. 5-Tab Ops Workbook', icon: FileSpreadsheet },
                          { id: 'vault' as InnerKitTab, label: '3. Prompt & Script Vault', icon: FileText },
                        ].map((sub) => {
                          const Icon = sub.icon;
                          const active = innerKitTab === sub.id;
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => setInnerKitTab(sub.id)}
                              className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-[13.5px] font-semibold transition-colors ${
                                active
                                  ? 'border-[#0F3D2E] bg-[#0F3D2E] text-[#FAF8F3] shadow-xs'
                                  : 'border-[#0F3D2E]/18 bg-[#FAF8F3] text-[#0F3D2E] hover:border-[#E0641A]'
                              }`}
                            >
                              <Icon className="h-4 w-4" aria-hidden="true" />
                              <span>{sub.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      <AnimatePresence mode="wait">
                        {innerKitTab === 'guide' && (
                          <motion.div
                            key="guide"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="grid gap-8 lg:grid-cols-12"
                          >
                            <div className="lg:col-span-5">
                              <h3 className="font-serif text-[24px] font-bold text-[#0F3D2E]">
                                The 34-Page Field Guide (PDF)
                              </h3>
                              <p className="mt-3 text-[15.5px] leading-relaxed text-[#4F5955]">
                                {product.kitBreakdown.guideSummary}
                              </p>
                              <ul className="mt-5 space-y-2.5 text-[14.5px] text-[#202624]">
                                {product.kitBreakdown.guideHighlights.map((line) => (
                                  <li key={line} className="flex items-start gap-2.5">
                                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#E0641A]" aria-hidden="true" />
                                    <span>{line}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="lg:col-span-7">
                              {product.chapters && (
                                <div className="divide-y divide-[#0F3D2E]/12 rounded-[8px] border border-[#0F3D2E]/13 bg-[#FAF8F3]">
                                  {product.chapters.map((part) => {
                                    const isOpen = openPartId === part.id;
                                    return (
                                      <div key={part.id}>
                                        <button
                                          type="button"
                                          onClick={() => setOpenPartId(isOpen ? null : part.id)}
                                          className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3 text-left sm:px-5"
                                          aria-expanded={isOpen}
                                        >
                                          <span className="font-serif text-[16px] font-bold text-[#0F3D2E]">
                                            {part.label}
                                          </span>
                                          <div className="flex shrink-0 items-center gap-2">
                                            <span className="font-mono text-[11px] font-semibold text-[#B54708]">
                                              p.{part.pageStart}
                                            </span>
                                            <ChevronDown
                                              className={`h-4 w-4 text-[#E0641A] transition-transform ${isOpen ? 'rotate-180' : ''}`}
                                              aria-hidden="true"
                                            />
                                          </div>
                                        </button>
                                        {isOpen && (
                                          <ul className="divide-y divide-[#0F3D2E]/8 border-t border-[#0F3D2E]/10 bg-white px-4 py-2 sm:px-5">
                                            {part.chapters.map((ch) => (
                                              <li key={ch.num} className="py-3">
                                                <div className="flex items-baseline justify-between gap-3">
                                                  <div>
                                                    <span className="mr-2 font-mono text-[10.5px] font-semibold text-[#B54708]">
                                                      {ch.num}
                                                    </span>
                                                    <span className="font-serif text-[15.5px] font-semibold text-[#0F3D2E]">
                                                      {ch.title}
                                                    </span>
                                                  </div>
                                                  <span className="shrink-0 font-mono text-[11px] text-[#4F5955]">
                                                    p.{ch.page}
                                                  </span>
                                                </div>
                                                <p className="mt-1 text-[13.5px] leading-relaxed text-[#4F5955]">
                                                  {ch.summary}
                                                </p>
                                              </li>
                                            ))}
                                          </ul>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}

                        {innerKitTab === 'workbook' && (
                          <motion.div
                            key="workbook"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-6"
                          >
                            <div className="max-w-3xl">
                              <h3 className="font-serif text-[24px] font-bold text-[#0F3D2E]">
                                {product.kitBreakdown.workbookTitle}
                              </h3>
                              <p className="mt-2 text-[15.5px] leading-relaxed text-[#4F5955]">
                                {product.kitBreakdown.workbookIntro}
                              </p>
                            </div>

                            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                              {product.kitBreakdown.workbookTabs?.map((tab) => (
                                <div
                                  key={tab.tabName}
                                  className="rounded-[8px] border border-[#0F3D2E]/12 bg-[#FAF8F3] p-5"
                                >
                                  <div className="font-mono text-[12px] font-semibold text-[#B54708]">
                                    {tab.tabName}
                                  </div>
                                  <p className="mt-2 text-[14.5px] font-medium leading-snug text-[#0F3D2E]">
                                    {tab.purpose}
                                  </p>
                                  <ul className="mt-3 space-y-1.5 text-[13.5px] text-[#4F5955]">
                                    {tab.highlights.map((h) => (
                                      <li key={h} className="flex items-start gap-2">
                                        <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#E0641A]" aria-hidden="true" />
                                        <span>{h}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>

                            {product.kitBreakdown.workbookPreviewSrcs && (
                              <div className="grid gap-5 md:grid-cols-2">
                                {product.kitBreakdown.workbookPreviewSrcs.map((src, i) => (
                                  <button
                                    key={src}
                                    type="button"
                                    onClick={() =>
                                      openLightbox(
                                        product.previews,
                                        Math.max(
                                          0,
                                          product.previews.findIndex((p) => p.src === src),
                                        ),
                                      )
                                    }
                                    className="overflow-hidden rounded-[8px] border border-[#0F3D2E]/13 bg-[#FAF8F3] p-2 text-left transition-colors hover:border-[#E0641A]"
                                  >
                                    <div className="aspect-[242/187] overflow-hidden rounded-[4px] bg-white">
                                      <img
                                        src={src}
                                        alt={`Workbook preview ${i + 1}`}
                                        className="h-full w-full object-contain"
                                      />
                                    </div>
                                  </button>
                                ))}
                              </div>
                            )}
                          </motion.div>
                        )}

                        {innerKitTab === 'vault' && (
                          <motion.div
                            key="vault"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-6"
                          >
                            <div className="max-w-3xl">
                              <h3 className="font-serif text-[24px] font-bold text-[#0F3D2E]">
                                {product.kitBreakdown.vaultTitle}
                              </h3>
                              <p className="mt-2 text-[15.5px] leading-relaxed text-[#4F5955]">
                                {product.kitBreakdown.vaultIntro}
                              </p>
                            </div>

                            <div className="grid gap-4 md:grid-cols-2">
                              {product.kitBreakdown.vaultItems?.map((item) => (
                                <div
                                  key={item.code}
                                  className="rounded-[8px] border border-[#0F3D2E]/12 bg-[#FAF8F3] p-5"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#B54708]">
                                      {item.code}
                                    </span>
                                    <span className="font-mono text-[10.5px] text-[#4F5955]">
                                      {item.channel}
                                    </span>
                                  </div>
                                  <h4 className="mt-2 font-serif text-[19px] font-bold text-[#0F3D2E]">
                                    {item.title}
                                  </h4>
                                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#4F5955]">
                                    {item.summary}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <div className="max-w-2xl rounded-[8px] border border-[#0F3D2E]/12 bg-[#FAF8F3] p-6">
                      <h3 className="font-serif text-[22px] font-bold text-[#0F3D2E]">
                        Everything included in this download
                      </h3>
                      <ul className="mt-4 space-y-2.5 text-[15px] text-[#202624]">
                        {product.formatItems.map((line) => (
                          <li key={line} className="flex items-start gap-2.5">
                            <Check className="mt-1 h-4 w-4 shrink-0 text-[#E0641A]" aria-hidden="true" />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === 'toc' && product.chapters && (
                <motion.div
                  key="toc"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="max-w-4xl space-y-6"
                >
                  {product.chapters.map((part) => (
                    <div
                      key={part.id}
                      className="overflow-hidden rounded-[8px] border border-[#0F3D2E]/13"
                    >
                      <div className="flex items-center justify-between gap-4 border-b border-[#0F3D2E]/10 bg-[#F2EEE4] px-5 py-3">
                        <h3 className="font-serif text-[18px] font-bold text-[#0F3D2E]">
                          {part.label}
                        </h3>
                        <span className="font-mono text-[11px] font-semibold text-[#B54708]">
                          p.{part.pageStart}
                        </span>
                      </div>
                      <ul className="divide-y divide-[#0F3D2E]/10 bg-white px-5">
                        {part.chapters.map((ch) => (
                          <li key={ch.num} className="py-4">
                            <div className="flex items-baseline justify-between gap-4">
                              <div>
                                <span className="mr-2.5 font-mono text-[11px] font-semibold text-[#B54708]">
                                  {ch.num}
                                </span>
                                <span className="font-serif text-[17px] font-semibold text-[#0F3D2E]">
                                  {ch.title}
                                </span>
                              </div>
                              <span className="shrink-0 font-mono text-[11.5px] text-[#4F5955]">
                                p.{ch.page}
                              </span>
                            </div>
                            <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#4F5955]">
                              {ch.summary}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'license' && (
                <motion.div
                  key="license"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="grid gap-10 lg:grid-cols-12"
                >
                  <div className="lg:col-span-5">
                    <div className="rounded-[8px] border border-[#0F3D2E]/12 bg-[#FAF8F3] p-6">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B54708]">
                        {product.licenseType}
                      </span>
                      <h3 className="mt-2 font-serif text-[22px] font-bold text-[#0F3D2E]">
                        Clear, fair usage terms
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-[#202624]">
                        {product.licenseSummary}
                      </p>
                    </div>
                  </div>
                  <div className="lg:col-span-7">
                    <FaqAccordion items={faqsToShow} defaultOpenIndex={0} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* HONEST SCOPE & QUALITY CALLOUT */}
      <section className="border-t border-[#0F3D2E]/12 bg-[#FAF8F3] py-12">
        <div className="editorial-container">
          <div className="rounded-[8px] border border-[#F4B88A] bg-[#FFF1E6] p-6 sm:p-7">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-5">
              <ShieldCheck className="h-6 w-6 shrink-0 text-[#E0641A]" aria-hidden="true" />
              <div>
                <h3 className="font-serif text-[20px] font-bold text-[#0F3D2E]">
                  Honest Scope &amp; Digital Delivery Notice
                </h3>
                <p className="mt-2 max-w-4xl text-[14.5px] leading-relaxed text-[#202624]">
                  All Doran Press editions are independent digital downloads delivered instantly after checkout. Nothing in our guides constitutes legal, tax, compliance, medical, or financial advice, and illustrative operational examples are never guarantees of specific revenue or academic results. Please review local messaging/privacy laws before turning on automated customer outreach.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED EDITIONS */}
      <section className="border-t border-[#0F3D2E]/12 bg-[#F2EEE4]/70 py-14 sm:py-16">
        <div className="editorial-container">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B54708]">
                More From the Shelves
              </p>
              <h2 className="display-section mt-1.5 text-[#0F3D2E]">
                Pair with these editions
              </h2>
            </div>
            <Link
              to="/#catalog"
              className="group hidden min-h-[44px] items-center gap-1.5 font-mono text-[12px] font-semibold uppercase tracking-[0.1em] text-[#0F3D2E] hover:text-[#B54708] sm:inline-flex"
            >
              <span>All Editions</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </div>
      </section>

      {/* MOBILE STICKY BOTTOM CHECKOUT BAR (< 768px) */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 34 }}
            className="safe-pb fixed right-0 bottom-0 left-0 z-30 border-t border-[#0F3D2E]/15 bg-[#FAF8F3]/98 px-4 pt-3 shadow-[0_-10px_28px_rgba(9,38,28,0.14)] backdrop-blur-sm md:hidden"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="truncate font-serif text-[14.5px] font-bold text-[#0F3D2E]">
                  {product.title}
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono text-[16px] font-bold text-[#0F3D2E] tabular-nums">
                    {isFree ? '$0' : `$${product.price}`}
                  </span>
                  {product.compareAtPrice && (
                    <span className="font-mono text-[12px] text-[#4F5955] line-through tabular-nums">
                      ${product.compareAtPrice}
                    </span>
                  )}
                </div>
              </div>

              <PayhipBuyButton
                product={product}
                className="btn-orange-cta inline-flex min-h-[46px] shrink-0 items-center justify-center gap-1.5 rounded-md px-5 text-[14px] font-semibold whitespace-nowrap"
              >
                {isFree ? (
                  <>
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Get Free</span>
                  </>
                ) : (
                  <>
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Buy Now</span>
                  </>
                )}
              </PayhipBuyButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
