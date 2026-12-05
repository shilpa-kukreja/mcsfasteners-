'use client';

import { useState, useMemo } from 'react';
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

function SearchIcon({ className = 'w-4 h-4' }) {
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
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function ChevronDownIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function SparklesIcon({ className = 'w-4 h-4' }) {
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
      <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
    </svg>
  );
}

const FAQ_CATEGORIES = [
  { id: 'all', label: 'All Answers (12)' },
  { id: 'products', label: 'Products & Cold-Forging' },
  { id: 'quality', label: 'Quality, BIS & IATF' },
  { id: 'custom', label: 'Custom CAD & Samples' },
  { id: 'orders', label: 'RFQ, Plants & Dispatch' },
];

const FAQ_ITEMS = [
  {
    id: 'faq-01',
    code: 'Q-01',
    category: 'products',
    categoryLabel: 'Products & Cold-Forging',
    question: 'What core products does MCS Fasteners India Ltd manufacture?',
    answer:
      'Established in September 1993, we specialize in cold-forged fasteners (including hexagon and flange bolts), precision gear assemblies, and custom built-to-print CAD specials across 10 core product lines for automotive, EV, heavy commercial vehicle, and industrial machinery OEMs.',
    highlight: 'Cold-Forged Fasteners · Gear Assemblies · CAD Specials',
    ctaLabel: 'Browse Catalog',
    ctaHref: '/products',
  },
  {
    id: 'faq-02',
    code: 'Q-02',
    category: 'products',
    categoryLabel: 'Products & Cold-Forging',
    question: 'Why choose cold-forged and thread-rolled fasteners over machined or cut-from-bar parts?',
    answer:
      'Multi-stage cold-forming shapes steel wire while keeping metal grain flow continuous around the head, flange, and shank. Combined with precision thread rolling, this improves fatigue strength, clamp reliability, and material efficiency for high-volume OEM assemblies.',
    highlight: 'Continuous Grain Flow · High Fatigue Strength',
    ctaLabel: 'Why MCS Fasteners',
    ctaHref: '/why-us',
  },
  {
    id: 'faq-03',
    code: 'Q-03',
    category: 'products',
    categoryLabel: 'Products & Cold-Forging',
    question: 'Which industry sectors do your components serve?',
    answer:
      'Our fasteners and precision assemblies support Automotive & Tier-1 OEMs, Electric Vehicles (EV), Heavy Vehicles & Off-Highway equipment, and Industrial Machinery builders.',
    highlight: 'Automotive · EV · Heavy Vehicles · Industrial',
    ctaLabel: 'Explore Industries',
    ctaHref: '/industries',
  },
  {
    id: 'faq-04',
    code: 'Q-04',
    category: 'quality',
    categoryLabel: 'Quality, BIS & IATF',
    question: 'What quality certifications and standards are available on the Quality page?',
    answer:
      'Our Quality & Lab section features preview-only PDF documentation for IATF 16949:2016 (valid 08.05.28), BIS IS 1367 Hexagon Bolt Licence, and BIS IS 7887 Electroplated Coating Licence (valid 17.03.2027), alongside our in-house quality control lab workflow.',
    highlight: 'IATF 16949:2016 · BIS IS 1367 · IS 7887',
    ctaLabel: 'Open Quality & PDFs',
    ctaHref: '/quality#quality-certificates',
  },
  {
    id: 'faq-05',
    code: 'Q-05',
    category: 'quality',
    categoryLabel: 'Quality, BIS & IATF',
    question: 'How do you maintain batch and lot traceability from raw wire to dispatch?',
    answer:
      'Every incoming wire/bar lot is checked and tagged before cold-forging, followed by in-process dimensional/thread checks, heat-treatment & hardness verification in our in-house QC lab, and lot-linked final release so each batch remains traceable end-to-end.',
    highlight: '4-Gate Inspection · Raw-to-Dispatch Lot Tracking',
    ctaLabel: 'See 4-Gate Protocol',
    ctaHref: '/quality',
  },
  {
    id: 'faq-06',
    code: 'Q-06',
    category: 'quality',
    categoryLabel: 'Quality, BIS & IATF',
    question: 'Can you support OEM PPAP submissions, inspection reports, and sample lots?',
    answer:
      'Yes. We support OEM vendor audits, first-article / dimensional inspection records, sample lots, and PPAP documentation workflows tailored to your engineering approval requirements.',
    highlight: 'PPAP · Dimensional Reports · Sample Lots',
    ctaLabel: 'Request PPAP / MTC',
    ctaHref: '/contact',
  },
  {
    id: 'faq-07',
    code: 'Q-07',
    category: 'custom',
    categoryLabel: 'Custom CAD & Samples',
    question: 'Can you manufacture custom fasteners or parts from our 2D/3D CAD drawings?',
    answer:
      'Yes. We manufacture custom cold-forged specials, stepped pins, shouldered bolts, and specialized components directly from customer drawings and technical specifications after tooling and forming feasibility review.',
    highlight: '2D / 3D Blueprints · Custom Tooling',
    ctaLabel: 'Submit CAD RFQ',
    ctaHref: '/contact',
  },
  {
    id: 'faq-08',
    code: 'Q-08',
    category: 'custom',
    categoryLabel: 'Custom CAD & Samples',
    question: 'What details should we share when requesting a custom or standard quote?',
    answer:
      'Share the part name or drawing/CAD reference, thread/size or grade specification, surface finish requirement, estimated annual or batch volume, and target delivery location so our team can give an accurate quote quickly.',
    highlight: 'Spec · Finish · Volume · Drawing',
    ctaLabel: 'Go to RFQ Form',
    ctaHref: '/contact',
  },
  {
    id: 'faq-09',
    code: 'Q-09',
    category: 'custom',
    categoryLabel: 'Custom CAD & Samples',
    question: 'Can we test prototype or sample pieces before placing a bulk order?',
    answer:
      'Yes. For custom CAD specials and new OEM qualifications, we coordinate sample/prototype runs and dimensional/lab verification prior to scaling into recurring production batches.',
    highlight: 'Prototype / Sample Qualification',
    ctaLabel: 'Request Sample',
    ctaHref: '/contact',
  },
  {
    id: 'faq-10',
    code: 'Q-10',
    category: 'orders',
    categoryLabel: 'RFQ, Plants & Dispatch',
    question: 'Where are MCS Fasteners India Ltd manufacturing facilities located?',
    answer:
      'We operate dual manufacturing facilities in Haryana (NCR)—at IMT Manesar and MET Badli (Jhajjar)—providing strong regional capacity, supply continuity, and convenient access to North Indian OEM hubs.',
    highlight: 'IMT Manesar · MET Badli (Jhajjar)',
    ctaLabel: 'View Plant Locations',
    ctaHref: '/contact',
  },
  {
    id: 'faq-11',
    code: 'Q-11',
    category: 'orders',
    categoryLabel: 'RFQ, Plants & Dispatch',
    question: 'How does the RFQ workflow work on the website?',
    answer:
      'You can shortlist products directly on the catalog page into your RFQ list or jump to the Contact page, select/review your requested items, fill in your contact and requirement details, and submit your inquiry directly.',
    highlight: 'Shortlist SKUs · Instant RFQ Submission',
    ctaLabel: 'Open RFQ Page',
    ctaHref: '/contact',
  },
  {
    id: 'faq-12',
    code: 'Q-12',
    category: 'orders',
    categoryLabel: 'RFQ, Plants & Dispatch',
    question: 'Can we schedule a plant visit or technical discussion with your team?',
    answer:
      'Yes. OEM engineering, quality, and procurement teams can reach out via the Contact page to coordinate technical discussions, sample reviews, or facility visits at our Haryana plants.',
    highlight: 'OEM Audits & Engineering Calls',
    ctaLabel: 'Contact Engineering',
    ctaHref: '/contact',
  },
];

const HERO_STAGGER = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.06 },
  },
};

const HERO_ITEM = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function FaqPageView() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openIds, setOpenIds] = useState(['faq-01', 'faq-04']);

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchesCat =
        selectedCategory === 'all' || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.highlight.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const toggleItem = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const expandAllVisible = () => {
    setOpenIds(filteredFaqs.map((f) => f.id));
  };

  const collapseAllVisible = () => {
    const visibleSet = new Set(filteredFaqs.map((f) => f.id));
    setOpenIds((prev) => prev.filter((id) => !visibleSet.has(id)));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-steel-50 min-h-screen">
        {/* ── 1. ARCHITECTURAL DARK-NAVY HERO + SEARCH BAR ──────── */}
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
            animate={{ scale: [1, 1.07, 1], opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 65% 85% at 88% 20%, rgba(242,107,33,0.26), transparent 70%)',
            }}
          />

          <Container className="relative z-10 py-14 md:py-20">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-steel-300/75 mb-4"
            >
              <Link href="/" className="hover:text-accent transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-accent font-bold">FAQs &amp; Knowledge Base</span>
            </nav>

            <motion.div
              variants={HERO_STAGGER}
              initial="hidden"
              animate="show"
              className="max-w-3xl"
            >
              {/* <motion.div
                variants={HERO_ITEM}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.07] border border-white/15 font-mono text-[10px] uppercase tracking-[0.2em] text-accent mb-4"
              >
                <SparklesIcon className="w-3.5 h-3.5 text-accent" />
                <span>Instant Answers · Engineering, BIS/IATF &amp; RFQ</span>
              </motion.div> */}

              <motion.h1
                variants={HERO_ITEM}
                className="font-heading font-bold text-3xl sm:text-5xl lg:text-[3.3rem] text-white tracking-tight leading-[1.04]"
              >
                Frequently Asked Questions
              </motion.h1>

              <motion.p
                variants={HERO_ITEM}
                className="mt-4 text-sm sm:text-base text-steel-300/90 leading-relaxed"
              >
                Quick answers for OEM procurement, quality engineers, and product designers covering cold-forged fasteners, gear assemblies, custom CAD specials, IATF/BIS standards, and Haryana plant operations.
              </motion.p>

              {/* Live Search Input */}
              <motion.div variants={HERO_ITEM} className="mt-7 relative">
                <SearchIcon className="w-4 h-4 text-steel-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search questions (e.g., IATF, IS 1367, CAD, Manesar, PPAP, cold-forged)..."
                  aria-label="Search frequently asked questions"
                  className="w-full pl-11 pr-24 py-3.5 rounded-xl bg-white text-navy-900 placeholder:text-steel-400 text-xs sm:text-sm font-medium border border-white/20 focus:outline-none focus:ring-2 focus:ring-accent shadow-xl"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded bg-steel-100 hover:bg-accent hover:text-white font-mono text-[10px] font-bold uppercase tracking-wider text-navy-900 transition-colors cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </motion.div>
            </motion.div>
          </Container>
        </section>

        {/* ── 2. FILTER COMMAND BAR + QUICK-JUMP + ACCORDION ─────── */}
        <section className="py-12 md:py-16">
          <Container>
            {/* Category Tabs & Expand/Collapse Controls */}
            <div className="rounded-[20px] bg-white border border-steel-300/90 p-4 sm:p-5 shadow-xs mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {FAQ_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`relative px-3.5 py-2 rounded-btn font-mono text-[10px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                        active
                          ? 'text-white border-navy-900'
                          : 'bg-steel-50 text-navy-900 border-steel-300/80 hover:border-accent hover:text-accent'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="faqActiveCategoryPill"
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-btn bg-navy-900"
                        />
                      )}
                      <span className="relative z-10">{cat.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider">
                <button
                  type="button"
                  onClick={expandAllVisible}
                  className="px-3 py-1.5 rounded-btn bg-steel-50 hover:bg-navy-900 hover:text-white border border-steel-300 text-navy-900 transition-colors cursor-pointer"
                >
                  Expand All
                </button>
                <button
                  type="button"
                  onClick={collapseAllVisible}
                  className="px-3 py-1.5 rounded-btn bg-steel-50 hover:bg-navy-900 hover:text-white border border-steel-300 text-navy-900 transition-colors cursor-pointer"
                >
                  Collapse All
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Sticky Topic Index & Engineering Desk */}
              <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
                <div className="rounded-[20px] bg-white border border-steel-300/90 p-5 shadow-xs">
                  <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-accent">
                    Quick Topic Jump
                  </span>
                  <h2 className="mt-1 font-heading font-bold text-base text-navy-900">
                    Questions ({filteredFaqs.length})
                  </h2>

                  <ul className="mt-3.5 space-y-1.5 max-h-[320px] overflow-y-auto pr-1">
                    {filteredFaqs.map((item) => {
                      const isOpen = openIds.includes(item.id);
                      return (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            onClick={() => {
                              if (!isOpen) toggleItem(item.id);
                            }}
                            className={`flex items-start gap-2.5 px-3 py-2 rounded-lg text-xs transition-colors ${
                              isOpen
                                ? 'bg-navy-900 text-white font-semibold'
                                : 'text-steel-700 hover:bg-steel-100 hover:text-navy-900'
                            }`}
                          >
                            <span className="font-mono text-[9.5px] font-bold text-accent shrink-0 mt-0.5">
                              {item.code}
                            </span>
                            <span className="line-clamp-2 leading-snug">
                              {item.question}
                            </span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Direct Engineering Desk Card */}
                <div className="rounded-[20px] bg-navy-900 text-white border border-white/10 p-6 relative overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(ellipse 75% 75% at 100% 0%, rgba(242,107,33,0.24), transparent 70%)',
                    }}
                  />
                  <div className="relative z-10">
                    <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-accent">
                      Need Technical Help?
                    </span>
                    <h3 className="mt-1 font-heading font-bold text-lg text-white">
                      Talk to Engineering &amp; Sales
                    </h3>
                    <p className="mt-2 text-xs text-steel-300/90 leading-relaxed">
                      Have a specific thread grade, surface finish, CAD blueprint, or PPAP requirement? Send an RFQ and our team will assist.
                    </p>
                    <div className="mt-5 flex flex-col gap-2.5">
                      <Link
                        href="/contact"
                        className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-[10.5px] font-bold uppercase tracking-wider transition-colors"
                      >
                        <span>Submit an RFQ</span>
                        <ArrowIcon className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        href="/quality"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-btn bg-white/[0.07] hover:bg-white/[0.14] border border-white/15 text-white font-mono text-[10px] font-bold uppercase tracking-wider transition-colors"
                      >
                        <span>View Quality Certificates</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </aside>

              {/* Right Animated Accordion Stack */}
              <div className="lg:col-span-8 space-y-4">
                {filteredFaqs.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-[22px] bg-white border border-steel-300 p-8 text-center shadow-xs"
                  >
                    <h3 className="font-heading font-bold text-lg text-navy-900">
                      No matching questions found
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-steel-600">
                      Try another keyword or reset your category filter.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('all');
                      }}
                      className="mt-4 px-4 py-2.5 rounded-btn bg-navy-900 hover:bg-accent text-white font-mono text-[10.5px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Reset Filters
                    </button>
                  </motion.div>
                ) : (
                  filteredFaqs.map((faq, idx) => {
                    const isOpen = openIds.includes(faq.id);
                    return (
                      <motion.div
                        key={faq.id}
                        id={faq.id}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.12 }}
                        transition={{
                          duration: 0.4,
                          delay: Math.min(idx * 0.03, 0.2),
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`rounded-[20px] bg-white border transition-all duration-300 overflow-hidden scroll-mt-24 ${
                          isOpen
                            ? 'border-accent shadow-md'
                            : 'border-steel-300/90 hover:border-navy-900/40 shadow-2xs'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleItem(faq.id)}
                          aria-expanded={isOpen}
                          className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 cursor-pointer"
                        >
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-accent">
                                {faq.code}
                              </span>
                              <span className="px-2 py-0.5 rounded bg-steel-100 font-mono text-[9px] font-semibold uppercase tracking-wider text-steel-600">
                                {faq.categoryLabel}
                              </span>
                            </div>
                            <h3 className="font-heading font-bold text-base sm:text-lg text-navy-900 leading-snug">
                              {faq.question}
                            </h3>
                          </div>

                          <motion.span
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                              isOpen
                                ? 'bg-accent text-white border-accent'
                                : 'bg-steel-50 text-navy-900 border-steel-300'
                            }`}
                          >
                            <ChevronDownIcon className="w-4 h-4" />
                          </motion.span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              key="content"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                duration: 0.32,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="overflow-hidden"
                            >
                              <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-steel-200/80 space-y-4">
                                <p className="text-xs sm:text-sm text-steel-700 leading-relaxed pt-3">
                                  {faq.answer}
                                </p>

                                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                                  <span className="inline-block px-3 py-1 rounded-md bg-navy-900 text-accent font-mono text-[9.5px] font-bold uppercase tracking-wider">
                                    {faq.highlight}
                                  </span>

                                  <Link
                                    href={faq.ctaHref}
                                    className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-navy-900 hover:text-accent transition-colors"
                                  >
                                    <span>{faq.ctaLabel}</span>
                                    <ArrowIcon className="w-3.5 h-3.5" />
                                  </Link>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })
                )}
              </div>
            </div>
          </Container>
        </section>
      </div>
    </MotionConfig>
  );
}