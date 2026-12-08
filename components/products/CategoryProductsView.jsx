'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Container from '@/components/ui/Container';
import { PRODUCT_CATEGORIES } from '@/data/productsCatalog';
import RfqPopupModal from '@/components/rfq/RfqPopupModal';

/* ── Icons ──────────────────────────────── */
function ArrowIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}
function CheckIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
function PlusIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}
function SearchIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}
function GridIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
    </svg>
  );
}
function ListIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="8" y1="6" x2="21" y2="6" />
      <line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" />
      <line x1="3" y1="6" x2="3.01" y2="6" />
      <line x1="3" y1="12" x2="3.01" y2="12" />
      <line x1="3" y1="18" x2="3.01" y2="18" />
    </svg>
  );
}
function DownloadIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}
function XIcon({ className = 'w-3 h-3' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
function HelpIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

/* ── Safe image ───────────────────────── */
const brokenImages = new Set();

function SafeProductImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(() => brokenImages.has(src));

  if (failed) {
    return (
      <div
        aria-hidden="true"
        className={`w-full h-full flex items-center justify-center bg-gradient-to-br from-navy-900 via-[#122D49] to-[#193B5E] ${className}`}
      >
        <svg viewBox="0 0 64 64" fill="none" className="w-11 h-11 text-accent/75">
          <polygon points="32,10 51,21 51,43 32,54 13,43 13,21" stroke="currentColor" strokeWidth="2" />
          <circle cx="32" cy="32" r="9" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.6" />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      decoding="async"
      onError={() => {
        brokenImages.add(src);
        setFailed(true);
      }}
      className={className}
    />
  );
}

/* ── Main ──────────────────────────────── */
export default function CategoryProductsView({ category }) {
  const [selectedFinish, setSelectedFinish] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [viewMode, setViewMode] = useState('grid');
  const [rfqItems, setRfqItems] = useState([]);
  const [rfqModalOpen, setRfqModalOpen] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const uniqueFinishes = useMemo(
    () => ['ALL', ...new Set(category.variants.map((v) => v.finish))],
    [category.variants]
  );

  const finishCounts = useMemo(() => {
    const counts = { ALL: category.variants.length };
    category.variants.forEach((v) => {
      counts[v.finish] = (counts[v.finish] || 0) + 1;
    });
    return counts;
  }, [category.variants]);

  const visibleVariants = useMemo(() => {
    let filtered = category.variants;

    if (selectedFinish !== 'ALL') {
      filtered = filtered.filter((v) => v.finish === selectedFinish);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (v) =>
          v.name.toLowerCase().includes(q) ||
          v.code.toLowerCase().includes(q) ||
          v.standard.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'code') {
      filtered = [...filtered].sort((a, b) => a.code.localeCompare(b.code));
    } else if (sortBy === 'name') {
      filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }

    return filtered;
  }, [category.variants, selectedFinish, searchQuery, sortBy]);

  const toggleRfqItem = (variant) => {
    setRfqItems((prev) => {
      const exists = prev.some((p) => p.code === variant.code);
      if (exists) return prev.filter((p) => p.code !== variant.code);
      return [
        ...prev,
        {
          code: variant.code,
          name: variant.name,
          categoryName: category.name,
        },
      ];
    });
  };

  const removeRfqByCode = (code) => {
    setRfqItems((prev) => prev.filter((p) => p.code !== code));
  };

  const hasActiveFilters = selectedFinish !== 'ALL' || searchQuery.trim() !== '';
  const clearAllFilters = () => {
    setSelectedFinish('ALL');
    setSearchQuery('');
  };

  return (
    <div style={{ contain: 'layout paint' }} className="bg-steel-50 min-h-screen">
      {/* ═══════════════════════════════════════════════
          HEADER — technical spec-sheet style
          ═══════════════════════════════════════════════ */}
      <section className="relative bg-navy-900 text-white border-b border-white/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-15"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 50% 80% at 90% 35%, rgba(242,107,33,0.20), transparent 70%)',
          }}
        />

        <Container className="relative z-10 py-9 md:py-12">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-steel-300/70 mb-4"
          >
            <Link href="/" className="hover:text-accent transition-colors">
              Home
            </Link>
            <span className="text-white/30">/</span>
            <Link href="/products" className="hover:text-accent transition-colors">
              Categories
            </Link>
            <span className="text-white/30">/</span>
            <span className="text-accent font-semibold">
              № {category.num} · {category.name}
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.05]">
                {category.name}
              </h1>

              <p className="mt-3 text-xs sm:text-sm text-steel-300/90 leading-relaxed">
                {category.summary}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRfqModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-[10.5px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Request a Quote
                  <ArrowIcon />
                </button>
                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-btn bg-white/[0.04] border border-white/15 hover:border-accent hover:text-accent text-white font-mono text-[10.5px] font-bold uppercase tracking-wider transition-colors"
                >
                  <DownloadIcon />
                  Spec Sheet PDF
                </a>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 font-mono shrink-0">
              <div className="rounded-lg bg-white/[0.04] border border-white/10 px-3.5 py-3">
                <span className="block text-[8.5px] uppercase tracking-widest text-steel-300/60">
                  RANGE
                </span>
                <span className="mt-1 block text-xs font-bold text-accent">
                  {category.dimTop}
                </span>
              </div>
              <div className="rounded-lg bg-white/[0.04] border border-white/10 px-3.5 py-3">
                <span className="block text-[8.5px] uppercase tracking-widest text-steel-300/60">
                  PROFILE
                </span>
                <span className="mt-1 block text-xs font-bold text-white">
                  {category.dimRight}
                </span>
              </div>
              <div className="rounded-lg bg-white/[0.04] border border-white/10 px-3.5 py-3">
                <span className="block text-[8.5px] uppercase tracking-widest text-steel-300/60">
                  ITEMS
                </span>
                <span className="mt-1 block text-xs font-bold text-emerald-300">
                  {String(category.variants.length).padStart(2, '0')}
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════
          WORKSPACE — sidebar + grid
          ═══════════════════════════════════════════════ */}
      <section className="py-9 md:py-12">
        <Container>
          <div className="lg:hidden mb-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setShowMobileFilters((v) => !v)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-btn bg-white border border-steel-300 text-navy-900 font-mono text-[10.5px] font-bold uppercase tracking-wider hover:border-accent hover:text-accent transition-colors"
            >
              {showMobileFilters ? 'Hide Filters' : 'Show Filters'}
              {hasActiveFilters && (
                <span className="px-1.5 py-0.5 rounded bg-accent text-white text-[9px]">
                  {(selectedFinish !== 'ALL' ? 1 : 0) + (searchQuery ? 1 : 0)}
                </span>
              )}
            </button>
            <span className="font-mono text-[10px] text-steel-500 uppercase tracking-wider">
              {visibleVariants.length} Results
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* ── Sidebar ─────────────────────── */}
            <aside
              aria-label="Filters and RFQ list"
              className={`lg:col-span-3 lg:sticky lg:top-6 space-y-4 ${
                showMobileFilters ? 'block' : 'hidden lg:block'
              }`}
            >
              {/* Live RFQ Quote Box in Left Sidebar */}
              <div
                className={`rounded-card border p-3.5 transition-colors ${
                  rfqItems.length > 0
                    ? 'bg-navy-900 text-white border-accent'
                    : 'bg-white text-navy-900 border-steel-300/90'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] ${
                      rfqItems.length > 0 ? 'text-accent' : 'text-steel-500'
                    }`}
                  >
                    RFQ Quote List ({rfqItems.length})
                  </span>
                  {rfqItems.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setRfqItems([])}
                      className="font-mono text-[9px] uppercase tracking-wider text-steel-300 hover:text-white cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {rfqItems.length > 0 ? (
                  <>
                    <ul className="space-y-1.5 max-h-40 overflow-y-auto mb-3 pr-1">
                      {rfqItems.map((item) => (
                        <li
                          key={item.code}
                          className="flex items-center justify-between gap-2 text-xs bg-white/[0.08] rounded px-2.5 py-1.5"
                        >
                          <span className="truncate font-medium">{item.name}</span>
                          <button
                            type="button"
                            onClick={() => removeRfqByCode(item.code)}
                            aria-label={`Remove ${item.name}`}
                            className="text-steel-300 hover:text-accent font-bold shrink-0 cursor-pointer"
                          >
                            ×
                          </button>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => setRfqModalOpen(true)}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-[10.5px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <span>Request Quote ({rfqItems.length})</span>
                      <ArrowIcon />
                    </button>
                  </>
                ) : (
                  <p className="text-[11.5px] text-steel-500 leading-relaxed">
                    Click <strong>+ RFQ</strong> on any product below to add items to your quote list.
                  </p>
                )}
              </div>

              {/* Search + Categories card */}
              <div className="rounded-card bg-white border border-steel-300/90 overflow-hidden">
                <div className="p-3 border-b border-steel-300/70">
                  <div className="relative">
                    <SearchIcon className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-steel-500" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search code, standard…"
                      className="w-full pl-8 pr-3 py-2 rounded-btn border border-steel-300/80 bg-steel-50 focus:bg-white focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 font-mono text-[11px] text-navy-900 placeholder:text-steel-500 transition-colors"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center rounded-full bg-steel-300 text-white hover:bg-accent transition-colors"
                        aria-label="Clear search"
                      >
                        <XIcon className="w-2.5 h-2.5" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="p-3">
                  <div className="flex items-center justify-between pb-2.5 mb-2 border-b border-steel-300/70">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-navy-900">
                      Categories (10)
                    </span>
                    <Link
                      href="/products"
                      className="font-mono text-[9.5px] uppercase tracking-wider text-accent hover:underline"
                    >
                      All Lines
                    </Link>
                  </div>

                  <div className="space-y-0.5">
                    {PRODUCT_CATEGORIES.map((cat) => {
                      const isActive = cat.slug === category.slug;
                      return (
                        <Link
                          key={cat.slug}
                          href={`/products/${cat.slug}`}
                          className={`group relative flex items-center justify-between gap-2 pl-3 pr-2.5 py-2.5 rounded-lg text-xs transition-colors duration-150 ${
                            isActive
                              ? 'bg-navy-900 text-white font-semibold'
                              : 'text-navy-900 hover:bg-steel-50 hover:text-accent'
                          }`}
                        >
                          {isActive && (
                            <span className="absolute left-0 top-1.5 bottom-1.5 w-0.5 bg-accent rounded-full" />
                          )}
                          <span className="flex items-center gap-2.5 min-w-0">
                            <span className="truncate">{cat.name}</span>
                          </span>
                          <span
                            className={`font-mono text-[9px] px-1.5 py-0.5 rounded shrink-0 ${
                              isActive
                                ? 'bg-accent text-white font-bold'
                                : 'bg-steel-50 text-steel-500 group-hover:bg-accent group-hover:text-white'
                            }`}
                          >
                            {cat.variants.length}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Finish filter card */}
              {/* <div className="rounded-card bg-white border border-steel-300/90 p-3">
                <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-navy-900 mb-2.5">
                  Filter by Finish
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {uniqueFinishes.map((fin) => {
                    const active = selectedFinish === fin;
                    return (
                      <button
                        key={fin}
                        type="button"
                        onClick={() => setSelectedFinish(fin)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-btn font-mono text-[9.5px] uppercase tracking-wider transition-colors cursor-pointer ${
                          active
                            ? 'bg-accent text-white font-bold'
                            : 'bg-steel-50 text-navy-900 border border-steel-300/80 hover:border-accent hover:text-accent'
                        }`}
                      >
                        <span>{fin === 'ALL' ? 'All' : fin}</span>
                        <span
                          className={`text-[8px] px-1 rounded ${
                            active ? 'bg-white/25' : 'bg-steel-300/60 text-white'
                          }`}
                        >
                          {finishCounts[fin]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div> */}

              {/* Help CTA */}
              <div className="rounded-card bg-navy-900 p-4 text-white relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at 100% 0%, rgba(242,107,33,0.20), transparent 60%)',
                  }}
                />
                <div className="relative">
                  <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center mb-2.5">
                    <HelpIcon className="w-4 h-4 text-white" />
                  </div>
                  <p className="font-heading font-semibold text-sm leading-tight">
                    Not sure which spec?
                  </p>
                  <p className="text-[11px] text-steel-300/85 mt-1 leading-relaxed">
                    Our engineers help match the right fastener to your application.
                  </p>
                  <button
                    type="button"
                    onClick={() => setRfqModalOpen(true)}
                    className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-accent hover:text-white transition-colors cursor-pointer"
                  >
                    Talk to an Engineer
                    <ArrowIcon className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </aside>

            {/* ── Main grid ───────────────────── */}
            <div className="lg:col-span-9">
              {/* Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-steel-300/70">
                <div className="min-w-0">
                  <h2 className="mt-0.5 font-heading font-bold text-lg sm:text-xl text-navy-900 tracking-tight">
                    {visibleVariants.length} product
                    {visibleVariants.length !== 1 ? 's' : ''}
                    {hasActiveFilters && (
                      <span className="text-steel-500 font-medium"> · filtered</span>
                    )}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-2.5 py-1.5 rounded-btn border border-steel-300/80 bg-white font-mono text-[10px] uppercase tracking-wider text-navy-900 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 cursor-pointer"
                    aria-label="Sort products"
                  >
                    <option value="default">Sort: Default</option>
                    <option value="code">Sort: Code A→Z</option>
                    <option value="name">Sort: Name A→Z</option>
                  </select>

                  <div className="inline-flex rounded-btn border border-steel-300/80 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setViewMode('grid')}
                      aria-label="Grid view"
                      aria-pressed={viewMode === 'grid'}
                      className={`p-1.5 transition-colors ${
                        viewMode === 'grid'
                          ? 'bg-navy-900 text-white'
                          : 'bg-white text-steel-500 hover:text-accent'
                      }`}
                    >
                      <GridIcon />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('list')}
                      aria-label="List view"
                      aria-pressed={viewMode === 'list'}
                      className={`p-1.5 transition-colors ${
                        viewMode === 'list'
                          ? 'bg-navy-900 text-white'
                          : 'bg-white text-steel-500 hover:text-accent'
                      }`}
                    >
                      <ListIcon />
                    </button>
                  </div>
                </div>
              </div>

              {/* Active filters */}
              {hasActiveFilters && (
                <div className="flex flex-wrap items-center gap-2 mb-5">
                  <span className="font-mono text-[9.5px] uppercase tracking-wider text-steel-500">
                    Active:
                  </span>
                  {selectedFinish !== 'ALL' && (
                    <button
                      type="button"
                      onClick={() => setSelectedFinish('ALL')}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent/10 border border-accent/30 text-accent font-mono text-[10px] font-medium hover:bg-accent/20 transition-colors"
                    >
                      {selectedFinish}
                      <XIcon className="w-2.5 h-2.5" />
                    </button>
                  )}
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent/10 border border-accent/30 text-accent font-mono text-[10px] font-medium hover:bg-accent/20 transition-colors"
                    >
                      &ldquo;{searchQuery}&rdquo;
                      <XIcon className="w-2.5 h-2.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="font-mono text-[10px] uppercase tracking-wider text-steel-500 hover:text-accent underline-offset-2 hover:underline transition-colors"
                  >
                    Clear all
                  </button>
                </div>
              )}

              {/* Empty state */}
              {visibleVariants.length === 0 && (
                <div className="rounded-card bg-white border border-steel-300/90 p-10 text-center">
                  <div className="w-14 h-14 rounded-full bg-steel-50 flex items-center justify-center mx-auto mb-4">
                    <SearchIcon className="w-6 h-6 text-steel-500" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-navy-900">
                    No products match your filters
                  </h3>
                  <p className="text-sm text-steel-500 mt-1 max-w-sm mx-auto">
                    Try a different finish, or clear your search and filters.
                  </p>
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-[10.5px] font-bold uppercase tracking-wider transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              )}

              {/* Products — grid */}
              {visibleVariants.length > 0 && viewMode === 'grid' && (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {visibleVariants.map((variant) => {
                    const isInRfq = rfqItems.some((p) => p.code === variant.code);
                    const detailHref = `/products/${category.slug}/${variant.variantSlug}`;

                    return (
                      <article
                        key={variant.code}
                        style={{ contain: 'layout paint' }}
                        className={`group rounded-card bg-white border overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 ${
                          isInRfq
                            ? 'border-accent ring-2 ring-accent/30 shadow-lg shadow-accent/10'
                            : 'border-steel-300/90 hover:border-accent hover:shadow-lg hover:shadow-navy-900/5'
                        }`}
                      >
                        <div>
                          <Link href={detailHref} className="block relative h-52 bg-navy-900 overflow-hidden">
                            <SafeProductImage
                              src={variant.image}
                              alt={variant.name}
                              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06] will-change-transform"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/30 to-transparent pointer-events-none" />

                            <div className="absolute bottom-3 left-3.5 right-3.5">
                              <h3 className="font-heading font-bold text-base text-white leading-snug mt-0.5 group-hover:text-accent transition-colors">
                                {variant.name}
                              </h3>
                            </div>
                          </Link>

                          <div className="p-4">
                            <p className="text-xs text-steel-600 leading-relaxed line-clamp-2">
                              {variant.highlight}
                            </p>

                            <div className="mt-3 pt-3 border-t border-steel-300/70 grid grid-cols-2 gap-3 font-mono text-[10px]">
                              <div>
                                <span className="block text-[8.5px] uppercase tracking-widest text-steel-500">
                                  Size
                                </span>
                                <span className="block mt-0.5 font-semibold text-navy-900 truncate">
                                  {variant.sizeRange}
                                </span>
                              </div>
                              <div>
                                <span className="block text-[8.5px] uppercase tracking-widest text-steel-500">
                                  Finish
                                </span>
                                <span className="block mt-0.5 font-semibold text-navy-900 truncate">
                                  {variant.finish}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="px-4 pb-4 pt-1 flex items-center gap-2">
                          <Link
                            href={detailHref}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-btn bg-navy-900 hover:bg-accent text-white font-mono text-[10.5px] font-bold uppercase tracking-wider transition-colors"
                          >
                            <span>View Details</span>
                            <ArrowIcon />
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleRfqItem(variant)}
                            aria-label={
                              isInRfq
                                ? `Remove ${variant.name} from RFQ`
                                : `Add ${variant.name} to RFQ`
                            }
                            className={`inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-btn font-mono text-[10px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                              isInRfq
                                ? 'bg-accent text-white border-accent'
                                : 'bg-steel-50 hover:border-accent hover:text-accent text-navy-900 border-steel-300'
                            }`}
                          >
                            {isInRfq ? <CheckIcon /> : <PlusIcon />}
                            <span>RFQ</span>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              {/* List view */}
              {visibleVariants.length > 0 && viewMode === 'list' && (
                <div className="rounded-card bg-white border border-steel-300/90 overflow-hidden divide-y divide-steel-300/70">
                  {visibleVariants.map((variant) => {
                    const isInRfq = rfqItems.some((p) => p.code === variant.code);
                    const detailHref = `/products/${category.slug}/${variant.variantSlug}`;
                    return (
                      <div
                        key={variant.code}
                        className={`p-3 sm:p-4 flex items-center gap-3 sm:gap-4 transition-colors ${
                          isInRfq ? 'bg-accent/5' : 'hover:bg-steel-50'
                        }`}
                      >
                        <Link
                          href={detailHref}
                          className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-lg bg-navy-900 overflow-hidden shrink-0"
                        >
                          <SafeProductImage
                            src={variant.image}
                            alt={variant.name}
                            className="w-full h-full object-cover"
                          />
                        </Link>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-mono text-[9.5px] font-bold text-accent uppercase tracking-wider">
                              {variant.code}
                            </span>
                            <span className="font-mono text-[9px] uppercase tracking-wider text-steel-500">
                              {variant.standard}
                            </span>
                          </div>
                          <Link
                            href={detailHref}
                            className="block font-heading font-semibold text-sm text-navy-900 mt-0.5 hover:text-accent transition-colors truncate"
                          >
                            {variant.name}
                          </Link>
                          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 font-mono text-[10px] text-steel-500">
                            <span>{variant.sizeRange}</span>
                            <span className="text-accent">·</span>
                            <span>{variant.finish}</span>
                            <span className="text-accent">·</span>
                            <span>{variant.grade}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => toggleRfqItem(variant)}
                            aria-label={isInRfq ? 'Remove from RFQ' : 'Add to RFQ'}
                            className={`inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-btn font-mono text-[10px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                              isInRfq
                                ? 'bg-accent text-white border-accent'
                                : 'bg-white hover:border-accent hover:text-accent text-navy-900 border-steel-300'
                            }`}
                          >
                            {isInRfq ? <CheckIcon /> : <PlusIcon />}
                          </button>
                          <Link
                            href={detailHref}
                            className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-btn bg-navy-900 hover:bg-accent text-white font-mono text-[10px] font-bold uppercase tracking-wider transition-colors"
                          >
                            <span className="hidden sm:inline">View</span>
                            <ArrowIcon />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════════════════════════════════════════
          BOTTOM CTA — custom spec
          ═══════════════════════════════════════════════ */}
      <section className="pb-12 md:pb-16">
        <Container>
          <div className="relative overflow-hidden rounded-card bg-navy-900">
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse 60% 80% at 100% 50%, rgba(242,107,33,0.16), transparent 70%)',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none opacity-30"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.08) 1px, transparent 0)',
                backgroundSize: '20px 20px',
              }}
            />

            <div className="relative grid md:grid-cols-12 gap-6 p-6 md:p-10 items-center">
              <div className="md:col-span-8">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-accent mb-3">
                  Custom Manufacturing
                </p>
                <h3 className="font-heading font-bold text-2xl md:text-3xl text-white tracking-tight leading-tight">
                  Can&apos;t find your exact specification?
                </h3>
                <p className="mt-2.5 text-sm text-steel-300/90 max-w-lg leading-relaxed">
                  Send us a drawing — we manufacture to any standard, grade, or finish. Automotive, industrial, or bespoke.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setRfqModalOpen(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-[10.5px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Send Drawing
                    <ArrowIcon />
                  </button>
                  <a
                    href="https://wa.me/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-btn bg-white/[0.06] border border-white/20 hover:border-accent hover:text-accent text-white font-mono text-[10.5px] font-bold uppercase tracking-wider transition-colors"
                  >
                    WhatsApp Us
                  </a>
                </div>
              </div>

              <div className="md:col-span-4 flex justify-center md:justify-end">
                <svg viewBox="0 0 160 160" fill="none" className="w-32 h-32 md:w-40 md:h-40 text-accent opacity-80 select-none">
                  <polygon points="80,30 115,50 115,90 80,110 45,90 45,50" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeDasharray="3 2.5" />
                  <circle cx="80" cy="70" r="15" stroke="currentColor" strokeWidth="1.3" />
                  <line x1="55" y1="22" x2="105" y2="22" stroke="currentColor" strokeWidth="0.9" opacity="0.6" />
                  <line x1="55" y1="19" x2="55" y2="25" stroke="currentColor" strokeWidth="0.9" opacity="0.6" />
                  <line x1="105" y1="19" x2="105" y2="25" stroke="currentColor" strokeWidth="0.9" opacity="0.6" />
                  <text x="80" y="17" textAnchor="middle" className="font-mono fill-current text-[6.5px] tracking-widest" opacity="0.75">
                    TO DRAWING
                  </text>
                  <text x="80" y="135" textAnchor="middle" className="font-mono fill-current text-[6.5px] tracking-widest" opacity="0.5">
                    FIG. 11 — CUSTOM
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <RfqPopupModal
        isOpen={rfqModalOpen}
        onClose={() => setRfqModalOpen(false)}
        selectedProducts={rfqItems}
        onRemoveProduct={removeRfqByCode}
        onClearProducts={() => setRfqItems([])}
      />
    </div>
  );
}
