'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import Container from '@/components/ui/Container';

/* ── Inline Icons ───────────────────────────────────────────── */
function ArrowIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function ExpandIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="15 3 21 3 21 9" />
      <polyline points="9 21 3 21 3 15" />
      <line x1="21" y1="3" x2="14" y2="10" />
      <line x1="3" y1="21" x2="10" y2="14" />
    </svg>
  );
}

function ChevronLeftIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function ChevronRightIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

function XIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function GridIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
    </svg>
  );
}

function LayoutIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="7" />
      <rect x="3" y="14" width="8" height="7" />
      <rect x="14" y="14" width="7" height="7" />
    </svg>
  );
}

const GALLERY_ITEMS = [
  {
    id: 'gal-01',
    code: 'GAL-01 · FASTENERS',
    category: 'fasteners',
    categoryLabel: 'Cold-Forged Fasteners',
    title: 'High-Tensile Hexagon & Flange Bolts',
    plant: 'IMT Manesar Unit',
    spec: 'BIS IS 1367 · Cold-Forged & Thread-Rolled',
    featured: true,
    spanClass: 'md:col-span-7 md:row-span-2',
    image:
      'https://images.unsplash.com/photo-1586864387789-628af9feed72?auto=format&fit=crop&w=1400&q=80',
    alt: 'Precision steel hexagon bolts and industrial fasteners',
    caption:
      'Multi-stage cold-forged hexagon and flange bolts engineered with continuous grain flow and rolled threads for automotive and structural assemblies.',
    rfqItem: 'Hexagon & Flange Bolts',
  },
  {
    id: 'gal-02',
    code: 'GAL-02 · POWERTRAIN',
    category: 'gears',
    categoryLabel: 'Gear & Powertrain',
    title: 'Precision Steel Gear & Shaft Assemblies',
    plant: 'IMT Manesar & MET Badli',
    spec: 'Heat-Treated Core · Tight Concentricity',
    featured: true,
    spanClass: 'md:col-span-5',
    image:
      'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&w=1200&q=80',
    alt: 'Interlocking machined steel gears and transmission assemblies',
    caption:
      'High-load gear assemblies and transmission hardware built for repeatable torque transfer and wear endurance.',
    rfqItem: 'Gear Assemblies',
  },
  {
    id: 'gal-03',
    code: 'GAL-03 · SHOP FLOOR',
    category: 'plant',
    categoryLabel: 'Shop-Floor & Forming',
    title: 'Automated Forming & Machining Line',
    plant: 'MET Badli (Jhajjar)',
    spec: 'High-Volume OEM Production Discipline',
    featured: true,
    spanClass: 'md:col-span-5',
    image:
      'https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=1200&q=80',
    alt: 'Modern automated industrial manufacturing floor and machinery',
    caption:
      'Synchronized shop-floor operations across our Haryana facilities ensure steady high-volume output for OEM schedules.',
    rfqItem: 'High-Volume OEM Fasteners',
  },
  {
    id: 'gal-04',
    code: 'GAL-04 · QUALITY LAB',
    category: 'lab',
    categoryLabel: 'Quality Lab & Testing',
    title: 'Precision Metrology & Thread Verification',
    plant: 'In-House QC Lab',
    spec: 'IATF 16949:2016 · 100% Lot Traceability',
    featured: false,
    spanClass: 'md:col-span-4',
    image:
      'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80',
    alt: 'Quality control engineer inspecting precision components',
    caption:
      'Every production batch passes dimensional, Go/No-Go thread gauge, and hardness checks inside our dedicated quality control laboratory.',
    rfqItem: 'PPAP & Lab-Tested Fasteners',
  },
  {
    id: 'gal-05',
    code: 'GAL-05 · CUSTOM CAD',
    category: 'fasteners',
    categoryLabel: 'Cold-Forged Fasteners',
    title: 'Built-to-Print CAD Specials & Stepped Pins',
    plant: 'Tooling & Development Cell',
    spec: '2D / 3D Drawing Execution · Custom Profiles',
    featured: false,
    spanClass: 'md:col-span-4',
    image:
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80',
    alt: 'Engineering CAD blueprint review and precision metal parts',
    caption:
      'Non-standard shoulder bolts, stepped shafts, and custom cold-headed specials manufactured directly to customer CAD blueprints.',
    rfqItem: 'Custom CAD Special Fasteners',
  },
  {
    id: 'gal-06',
    code: 'GAL-06 · SURFACE FINISH',
    category: 'lab',
    categoryLabel: 'Quality Lab & Testing',
    title: 'Electroplated Zinc & Protective Finishes',
    plant: 'Finishing & Dispatch Control',
    spec: 'BIS IS 7887 Standard Compliance',
    featured: false,
    spanClass: 'md:col-span-4',
    image:
      'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
    alt: 'Precision finished steel industrial hardware and tooling',
    caption:
      'Verified surface coatings and corrosion-resistant finishes validated to BIS IS 7887 specifications for harsh automotive and outdoor duty.',
    rfqItem: 'Electroplated Zinc Fasteners (IS 7887)',
  },
  {
    id: 'gal-07',
    code: 'GAL-07 · HEAVY DRIVETRAIN',
    category: 'gears',
    categoryLabel: 'Gear & Powertrain',
    title: 'Heavy-Duty Chassis & Transmission Hardware',
    plant: 'IMT Manesar Unit',
    spec: 'High Clamp Load · Vibration Resistant',
    featured: false,
    spanClass: 'md:col-span-6',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    alt: 'Heavy duty machined steel gears and industrial mechanical assembly',
    caption:
      'Rugged fasteners and precision gear components built for heavy commercial vehicles, off-highway machinery, and industrial drives.',
    rfqItem: 'Heavy-Duty Chassis & Drivetrain Fasteners',
  },
  {
    id: 'gal-08',
    code: 'GAL-08 · LOGISTICS & DISPATCH',
    category: 'plant',
    categoryLabel: 'Shop-Floor & Forming',
    title: 'Lot-Tagged OEM Packaging & Dispatch',
    plant: 'IMT Manesar & MET Badli',
    spec: 'Full Raw-to-Dispatch Batch Traceability',
    featured: false,
    spanClass: 'md:col-span-6',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    alt: 'Organized industrial warehouse and palletized OEM dispatch',
    caption:
      'Every carton leaves our Haryana plants with clear heat-lot identification, inspection clearance, and scheduled OEM delivery alignment.',
    rfqItem: 'Scheduled OEM Supply Enquiry',
  },
];

const FILTER_TABS = [
  { id: 'all', label: 'All Showcase (8)' },
  { id: 'fasteners', label: 'Cold-Forged Fasteners' },
  { id: 'gears', label: 'Gear & Powertrain' },
  { id: 'plant', label: 'Shop-Floor & Plants' },
  { id: 'lab', label: 'Quality Lab & Coating' },
];

const HERO_STAGGER = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
};

const HERO_ITEM = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function GalleryPageView() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [layoutMode, setLayoutMode] = useState('bento'); // 'bento' | 'grid'
  const [heroSlide, setHeroSlide] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const featuredSlides = useMemo(
    () => GALLERY_ITEMS.filter((item) => item.featured),
    []
  );

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % featuredSlides.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [featuredSlides.length]);

  const handlePrevLightbox = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return prev === 0 ? filteredItems.length - 1 : prev - 1;
    });
  }, [filteredItems.length]);

  const handleNextLightbox = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') handlePrevLightbox();
      if (e.key === 'ArrowRight') handleNextLightbox();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, handlePrevLightbox, handleNextLightbox]);

  const activeHeroItem = featuredSlides[heroSlide] || featuredSlides[0];
  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-steel-50 min-h-screen">
        {/* ── 1. ARCHITECTURAL DARK-NAVY HERO WITH FRAMER MOTION ─── */}
        <section className="relative bg-navy-900 text-white border-b border-white/10 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.16) 1px, transparent 1px)',
              backgroundSize: '36px 36px',
            }}
          />
          <motion.div
            aria-hidden="true"
            animate={{
              scale: [1, 1.08, 1],
              opacity: [0.75, 1, 0.75],
            }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 65% 85% at 88% 20%, rgba(242,107,33,0.28), transparent 70%)',
            }}
          />

          <Container className="relative z-10 py-12 md:py-12">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-steel-300/75 mb-4"
            >
              <Link href="/" className="hover:text-accent transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-accent font-bold">Gallery &amp; Showcase</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <motion.div
                variants={HERO_STAGGER}
                initial="hidden"
                animate="show"
                className="lg:col-span-6"
              >
                {/* <motion.div
                  variants={HERO_ITEM}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.07] border border-white/15 font-mono text-[10px] uppercase tracking-[0.2em] text-accent mb-4"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  <span>Visual Engineering Tour · Products &amp; Plants</span>
                </motion.div> */}

                <motion.h1
                  variants={HERO_ITEM}
                  className="font-heading font-bold text-3xl sm:text-5xl lg:text-[3.3rem] text-white tracking-tight leading-[1.04]"
                >
                  Precision Cold-Forging &amp; Manufacturing in Focus
                </motion.h1>

                <motion.p
                  variants={HERO_ITEM}
                  className="mt-4 text-sm sm:text-base text-steel-300/90 max-w-xl leading-relaxed"
                >
                  Explore high-tensile fasteners, precision gear assemblies, custom CAD specials, and quality-controlled manufacturing operations across our IMT Manesar and MET Badli facilities.
                </motion.p>

                <motion.div
                  variants={HERO_ITEM}
                  className="mt-7 flex flex-wrap items-center gap-3"
                >
                  <motion.a
                    href="#visual-gallery"
                    whileHover={{ y: -2, scale: 1.015 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-xs font-bold uppercase tracking-wider shadow-lg shadow-accent/25"
                  >
                    <span>Explore Full Gallery</span>
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </motion.a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-btn bg-white/[0.07] hover:bg-white/[0.15] border border-white/15 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    <span>Request Part Samples / RFQ</span>
                  </Link>
                </motion.div>
              </motion.div>

              {/* Animated Spotlight Reel */}
              <motion.div
                initial={{ opacity: 0, x: 28, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="lg:col-span-6"
              >
                <div className="relative rounded-[22px] overflow-hidden border border-white/15 bg-navy-950 shadow-2xl">
                  <div className="relative h-[280px] sm:h-[340px] overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeHeroItem.id}
                        src={activeHeroItem.image}
                        alt={activeHeroItem.alt}
                        initial={{ opacity: 0, scale: 1.08 }}
                        animate={{ opacity: 1, scale: 1.02 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    </AnimatePresence>

                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(7,21,36,0.94) 10%, rgba(7,21,36,0.2) 60%, transparent 100%)',
                      }}
                    />
{/* 
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
                      <span className="px-2.5 py-1 rounded bg-navy-950/85 backdrop-blur-xs border border-white/15 font-mono text-[9.5px] font-bold uppercase tracking-widest text-accent">
                        {activeHeroItem.code}
                      </span>
                      <span className="px-2.5 py-1 rounded bg-white/10 backdrop-blur-xs font-mono text-[9.5px] font-semibold uppercase tracking-wider text-white">
                        {activeHeroItem.plant}
                      </span>
                    </div> */}

                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 z-10">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`${activeHeroItem.id}-meta`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.35 }}
                        >
                          <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
                            {activeHeroItem.spec}
                          </p>
                          <h2 className="font-heading font-bold text-lg sm:text-xl text-white mt-0.5">
                            {activeHeroItem.title}
                          </h2>
                        </motion.div>
                      </AnimatePresence>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {featuredSlides.map((s, idx) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => setHeroSlide(idx)}
                            aria-label={`Show slide ${idx + 1}`}
                            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                              idx === heroSlide
                                ? 'w-7 bg-accent'
                                : 'w-2 bg-white/40 hover:bg-white/70'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Container>
        </section>

        {/* ── 2. FILTER BAR & ANIMATED BENTO / GRID GALLERY ──────── */}
        <section id="visual-gallery" className="py-12 md:py-12">
          <Container>
            <div className="rounded-[20px] bg-white border border-steel-300/90 p-4 sm:p-5 shadow-xs mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {FILTER_TABS.map((tab) => {
                  const active = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setActiveCategory(tab.id);
                        setLightboxIndex(null);
                      }}
                      className={`relative px-3.5 py-2 rounded-btn font-mono text-[10px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                        active
                          ? 'text-white border-navy-900'
                          : 'bg-steel-50 text-navy-900 border-steel-300/80 hover:border-accent hover:text-accent'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="galleryActiveFilterPill"
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-btn bg-navy-900 -z-0"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3">
                <span className="font-mono text-[10px] uppercase tracking-wider text-steel-500">
                  Showing {filteredItems.length} Visuals
                </span>

                <div className="inline-flex rounded-btn bg-steel-50 border border-steel-300 p-1">
                  <button
                    type="button"
                    onClick={() => setLayoutMode('bento')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded font-mono text-[9.5px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      layoutMode === 'bento'
                        ? 'bg-navy-900 text-white'
                        : 'text-navy-900 hover:text-accent'
                    }`}
                  >
                    <LayoutIcon className="w-3.5 h-3.5" />
                    <span>Showcase</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLayoutMode('grid')}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded font-mono text-[9.5px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      layoutMode === 'grid'
                        ? 'bg-navy-900 text-white'
                        : 'text-navy-900 hover:text-accent'
                    }`}
                  >
                    <GridIcon className="w-3.5 h-3.5" />
                    <span>Uniform</span>
                  </button>
                </div>
              </div>
            </div>

            <motion.div
              layout
              className={
                layoutMode === 'bento' && activeCategory === 'all'
                  ? 'grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[280px]'
                  : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              }
            >
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item, idx) => {
                  const spanClass =
                    layoutMode === 'bento' && activeCategory === 'all'
                      ? item.spanClass
                      : 'h-[320px]';

                  return (
                    <motion.article
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 22, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{
                        duration: 0.42,
                        delay: Math.min(idx * 0.04, 0.24),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={{ y: -5 }}
                      onClick={() => setLightboxIndex(idx)}
                      className={`group relative rounded-[22px] overflow-hidden bg-navy-900 border border-steel-300/80 hover:border-accent shadow-sm hover:shadow-2xl transition-colors cursor-pointer ${spanClass}`}
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />

                      <div
                        aria-hidden="true"
                        className="absolute inset-0 transition-opacity duration-500"
                        style={{
                          background:
                            'linear-gradient(to top, rgba(11,31,51,0.95) 8%, rgba(11,31,51,0.42) 52%, rgba(11,31,51,0.12) 100%)',
                        }}
                      />

                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded bg-navy-950/85 backdrop-blur-xs border border-white/15 font-mono text-[9.5px] font-bold uppercase tracking-widest text-accent">
                          {item.categoryLabel}
                        </span>
                        <motion.span
                          whileHover={{ rotate: 12, scale: 1.08 }}
                          className="w-9 h-9 rounded-xl bg-navy-950/80 group-hover:bg-accent border border-white/15 text-white flex items-center justify-center transition-colors"
                        >
                          <ExpandIcon className="w-4 h-4" />
                        </motion.span>
                      </div>

                      <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-white">
                        {/* <span className="block font-mono text-[9.5px] font-semibold uppercase tracking-widest text-steel-300/85">
                          {item.plant} · {item.spec}
                        </span> */}
                        <h3 className="mt-1 font-heading font-bold text-lg sm:text-xl text-white group-hover:text-accent transition-colors">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-xs text-steel-200/90 line-clamp-2 max-h-0 opacity-0 group-hover:max-h-20 group-hover:opacity-100 transition-all duration-500 overflow-hidden">
                          {item.caption}
                        </p>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </Container>
        </section>

        {/* ── 3. PLANT VISIT & CUSTOM CAD CTA BANNER ───────────────── */}
        <section className="pb-16 ">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[24px] bg-navy-900 text-white border border-white/10 p-6 sm:p-10 relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 60% 80% at 90% 25%, rgba(242,107,33,0.24), transparent 70%)',
                }}
              />
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-2xl">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                    IMT Manesar &amp; MET Badli (Jhajjar)
                  </span>
                  <h2 className="mt-1 font-heading font-bold text-2xl sm:text-3xl text-white tracking-tight">
                    Want Samples, CAD Feasibility or a Plant Audit?
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-steel-300/90 leading-relaxed">
                    Connect directly with our engineering and quality team for custom cold-forged specials, PPAP documentation, or vendor qualification visits.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <motion.div
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  >
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      <span>Request Quote / Audit</span>
                      <ArrowIcon className="w-3.5 h-3.5" />
                    </Link>
                  </motion.div>
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-btn bg-white/[0.08] hover:bg-white/[0.16] border border-white/15 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    <span>View Product Specs</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </Container>
        </section>

        {/* ── 4. FRAMER MOTION CENTERED LIGHTBOX MODAL ──────────── */}
        <AnimatePresence>
          {activeLightboxItem && (
            <motion.div
              key="gallery-lightbox-backdrop"
              role="dialog"
              aria-modal="true"
              aria-label={activeLightboxItem.title}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 z-[9999] bg-navy-950/85 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
            >
              <motion.div
                key={`lightbox-card-${activeLightboxItem.id}`}
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 12 }}
                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-4xl my-auto rounded-[24px] bg-white text-navy-900 border border-steel-300 shadow-2xl overflow-hidden"
              >
                <div className="px-6 py-4 bg-navy-900 text-white flex items-center justify-between gap-3">
                  <div>
                    <span className="font-mono text-[9.5px] font-bold uppercase tracking-widest text-accent">
                      {activeLightboxItem.code} · {activeLightboxItem.plant}
                    </span>
                    <h3 className="font-heading font-bold text-lg sm:text-xl text-white">
                      {activeLightboxItem.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="hidden sm:inline-block font-mono text-[10px] text-steel-300 mr-2">
                      {lightboxIndex + 1} / {filteredItems.length}
                    </span>
                    <button
                      type="button"
                      onClick={handlePrevLightbox}
                      aria-label="Previous image"
                      className="w-9 h-9 rounded-lg bg-white/10 hover:bg-accent text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeftIcon />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextLightbox}
                      aria-label="Next image"
                      className="w-9 h-9 rounded-lg bg-white/10 hover:bg-accent text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRightIcon />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(null)}
                      aria-label="Close lightbox"
                      className="w-9 h-9 rounded-lg bg-white/10 hover:bg-accent text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <XIcon />
                    </button>
                  </div>
                </div>

                <div className="relative bg-navy-950 h-[300px] sm:h-[440px] flex items-center justify-center overflow-hidden">
                  <motion.img
                    key={activeLightboxItem.image}
                    src={activeLightboxItem.image}
                    alt={activeLightboxItem.alt}
                    initial={{ opacity: 0.35, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35 }}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
                  <div className="max-w-2xl">
                    <span className="inline-block font-mono text-[10px] font-bold uppercase tracking-wider text-accent mb-1">
                      {activeLightboxItem.spec}
                    </span>
                    <p className="text-xs sm:text-sm text-steel-700 leading-relaxed">
                      {activeLightboxItem.caption}
                    </p>
                  </div>

                  <Link
                    href={`/contact?items=${encodeURIComponent(
                      activeLightboxItem.rfqItem
                    )}`}
                    onClick={() => setLightboxIndex(null)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-[10.5px] font-bold uppercase tracking-wider transition-colors shrink-0"
                  >
                    <span>Quote Similar Part</span>
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}