'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Container from '@/components/ui/Container';
import { PRODUCT_CATEGORIES } from '@/data/productsCatalog';
import RfqPopupModal from '@/components/rfq/RfqPopupModal';

/* ── Inline Icons ───────────────────────────────────────────── */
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

function ArrowIcon({ className = 'w-3.5 h-3.5' }) {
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

function CheckIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function PlusIcon({ className = 'w-3.5 h-3.5' }) {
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
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function FilterIcon({ className = 'w-4 h-4' }) {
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
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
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

function ListIcon({ className = 'w-4 h-4' }) {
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
      <line x1="8" y1="6" x2="21" y2="6" />
      <line x1="8" y1="12" x2="21" y2="12" />
      <line x1="8" y1="18" x2="21" y2="18" />
      <line x1="3" y1="6" x2="3.01" y2="6" />
      <line x1="3" y1="12" x2="3.01" y2="12" />
      <line x1="3" y1="18" x2="3.01" y2="18" />
    </svg>
  );
}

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
          <polygon
            points="32,10 51,21 51,43 32,54 13,43 13,21"
            stroke="currentColor"
            strokeWidth="2"
          />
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

/* ── Flatten all variants with parent category metadata ─────── */
const ALL_PRODUCTS = PRODUCT_CATEGORIES.flatMap((category) =>
  category.variants.map((variant) => ({
    ...variant,
    categorySlug: category.slug,
    categoryName: category.name,
    categoryNum: category.num,
    categoryBadge: category.badge,
  }))
);

const ALL_FINISHES = ['ALL', ...new Set(ALL_PRODUCTS.map((p) => p.finish))];

const GRADE_FILTERS = [
  'ALL',
  'Class 8.8',
  'Class 10.9',
  'Class 12.9',
  'ASTM A193 Gr B7',
  'Case-Hardened',
  'Spring Tempered',
];

export default function AllProductsCatalogView() {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedFinish, setSelectedFinish] = useState('ALL');
  const [selectedGrade, setSelectedGrade] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [rfqItems, setRfqItems] = useState([]);
  const [rfqModalOpen, setRfqModalOpen] = useState(false);

  const activeCategoryObj = useMemo(
    () => PRODUCT_CATEGORIES.find((c) => c.slug === selectedCategory) || null,
    [selectedCategory]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return ALL_PRODUCTS.filter((item) => {
      if (selectedCategory !== 'ALL' && item.categorySlug !== selectedCategory) {
        return false;
      }
      if (selectedFinish !== 'ALL' && item.finish !== selectedFinish) {
        return false;
      }
      if (
        selectedGrade !== 'ALL' &&
        !item.grade.toLowerCase().includes(selectedGrade.toLowerCase())
      ) {
        return false;
      }
      if (q) {
        const haystack =
          `${item.code} ${item.name} ${item.standard} ${item.categoryName} ${item.grade} ${item.sizeRange} ${item.finish}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [selectedCategory, selectedFinish, selectedGrade, searchQuery]);

  const activeFilterCount =
    (selectedCategory !== 'ALL' ? 1 : 0) +
    (selectedFinish !== 'ALL' ? 1 : 0) +
    (selectedGrade !== 'ALL' ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const resetAllFilters = () => {
    setSelectedCategory('ALL');
    setSelectedFinish('ALL');
    setSelectedGrade('ALL');
    setSearchQuery('');
  };

  const toggleRfqItem = (product) => {
    setRfqItems((prev) => {
      const exists = prev.some((p) => p.code === product.code);
      if (exists) return prev.filter((p) => p.code !== product.code);
      return [
        ...prev,
        {
          code: product.code,
          name: product.name,
          categoryName: product.categoryName,
        },
      ];
    });
  };

  const removeRfqByCode = (code) => {
    setRfqItems((prev) => prev.filter((p) => p.code !== code));
  };

  const renderFilterControls = () => (
    <div className="space-y-5">
      {/* Live RFQ Quote Box inside Sticky Left Sidebar */}
      <div
        className={`rounded-xl border p-3.5 transition-colors ${
          rfqItems.length > 0
            ? 'bg-navy-900 text-white border-accent'
            : 'bg-steel-50 text-navy-900 border-steel-300/80'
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
            Click <strong>+ RFQ</strong> on any product card to add items to your quote list.
          </p>
        )}
      </div>

      {/* 1. Part Code / Standard Search */}
      <div>
        <label
          htmlFor="catalog-search"
          className="block font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-steel-500 mb-2"
        >
          Search Product / DIN / Spec
        </label>
        <div className="relative">
          <SearchIcon className="w-3.5 h-3.5 text-steel-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="catalog-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="e.g. Flange Bolt, DIN 6921..."
            className="w-full pl-9 pr-3 py-2 rounded-btn bg-steel-50 border border-steel-300/90 text-xs text-navy-900 placeholder:text-steel-400 focus:outline-none focus:border-accent transition-colors"
          />
        </div>
      </div>

      {/* 2. Categories List */}
      <div className="pt-4 border-t border-steel-300/70">
        <div className="flex items-center justify-between mb-2.5">
          <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-navy-900">
            Product Categories
          </span>
          {selectedCategory !== 'ALL' && (
            <button
              type="button"
              onClick={() => setSelectedCategory('ALL')}
              className="font-mono text-[9px] uppercase tracking-wider text-accent hover:underline cursor-pointer"
            >
              Show All
            </button>
          )}
        </div>

        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setSelectedCategory('ALL')}
            className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
              selectedCategory === 'ALL'
                ? 'bg-navy-900 text-white font-semibold'
                : 'text-navy-900 hover:bg-steel-50 hover:text-accent'
            }`}
          >
            <span>All Fastener Lines</span>
            <span
              className={`font-mono text-[9px] px-1.5 py-0.5 rounded ${
                selectedCategory === 'ALL'
                  ? 'bg-accent text-white font-bold'
                  : 'bg-steel-50 text-steel-500'
              }`}
            >
              {ALL_PRODUCTS.length}
            </span>
          </button>

          {PRODUCT_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`group w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-navy-900 text-white font-semibold'
                    : 'text-navy-900 hover:bg-steel-50 hover:text-accent'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span
                    className={`font-mono text-[9.5px] font-bold shrink-0 ${
                      isActive ? 'text-accent' : 'text-steel-400 group-hover:text-accent'
                    }`}
                  >
                    {cat.num}
                  </span>
                  <span className="truncate">{cat.name}</span>
                </span>

                <span
                  className={`font-mono text-[9px] px-1.5 py-0.5 rounded shrink-0 ${
                    isActive
                      ? 'bg-accent text-white font-bold'
                      : 'bg-steel-50 text-steel-500'
                  }`}
                >
                  {cat.variants.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Property Class / Grade Filter */}
      {/* <div className="pt-4 border-t border-steel-300/70">
        <span className="block font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-steel-500 mb-2.5">
          Property Class / Grade
        </span>
        <div className="flex flex-wrap gap-1.5">
          {GRADE_FILTERS.map((grade) => {
            const active = selectedGrade === grade;
            return (
              <button
                key={grade}
                type="button"
                onClick={() => setSelectedGrade(grade)}
                className={`px-2.5 py-1.5 rounded-btn font-mono text-[9.5px] uppercase tracking-wider transition-colors cursor-pointer ${
                  active
                    ? 'bg-navy-900 text-white font-bold'
                    : 'bg-steel-50 text-navy-900 border border-steel-300/80 hover:border-accent hover:text-accent'
                }`}
              >
                {grade === 'ALL' ? 'All Grades' : grade}
              </button>
            );
          })}
        </div>
      </div> */}

      {/* 4. Surface Finish Filter */}
      {/* <div className="pt-4 border-t border-steel-300/70">
        <span className="block font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-steel-500 mb-2.5">
          Surface Finish
        </span>
        <div className="flex flex-wrap gap-1.5">
          {ALL_FINISHES.map((fin) => {
            const active = selectedFinish === fin;
            return (
              <button
                key={fin}
                type="button"
                onClick={() => setSelectedFinish(fin)}
                className={`px-2.5 py-1.5 rounded-btn font-mono text-[9.5px] uppercase tracking-wider transition-colors cursor-pointer ${
                  active
                    ? 'bg-accent text-white font-bold'
                    : 'bg-steel-50 text-navy-900 border border-steel-300/80 hover:border-accent hover:text-accent'
                }`}
              >
                {fin === 'ALL' ? 'All Finishes' : fin}
              </button>
            );
          })}
        </div>
      </div> */}

      {/* Reset All Filters Button */}
      {activeFilterCount > 0 && (
        <div className="pt-3 border-t border-steel-300/70">
          <button
            type="button"
            onClick={resetAllFilters}
            className="w-full py-2 rounded-btn border border-accent text-accent hover:bg-accent hover:text-white font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            Reset Filters ({activeFilterCount})
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div style={{ contain: 'layout paint' }} className="bg-steel-50 min-h-screen">
      {/* ── 1. ARCHITECTURAL DARK-NAVY HERO BANNER ─────────────────── */}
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
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 55% 85% at 88% 30%, rgba(242,107,33,0.22), transparent 70%)',
          }}
        />

        <Container className="relative z-10 py-10 md:py-14">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-steel-300/75 mb-3"
          >
            <Link href="/" className="hover:text-accent transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-accent font-bold">Product Catalog</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              {/* <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-white/[0.06] border border-white/15 font-mono text-[10px] uppercase tracking-[0.2em] text-accent mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span>Cold-Forged &amp; Precision Machined Range</span>
              </div> */}

              <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.85rem] text-white tracking-tight leading-[1.06]">
                Precision Fasteners &amp; Engineered Assemblies
              </h1>

              <p className="mt-3 text-sm sm:text-base text-steel-300/90 leading-relaxed">
                Explore our complete OEM production catalog across 10 specialized fastener lines. Filter by category, property class, or surface coating—or submit a 2D drawing for custom cold-forged tooling.
              </p>
            </div>

            {/* Catalog Key Metrics */}
            <div className="grid grid-cols-3 gap-2.5 font-mono shrink-0">
              <div className="rounded-lg bg-white/[0.04] border border-white/10 px-4 py-3">
                <span className="block text-[8.5px] uppercase tracking-widest text-steel-300/65">
                  PRODUCT LINES
                </span>
                <span className="mt-0.5 block text-lg font-bold text-accent">
                  {PRODUCT_CATEGORIES.length}
                </span>
              </div>
              <div className="rounded-lg bg-white/[0.04] border border-white/10 px-4 py-3">
                <span className="block text-[8.5px] uppercase tracking-widest text-steel-300/65">
                  STANDARD SKUS
                </span>
                <span className="mt-0.5 block text-lg font-bold text-white">
                  {ALL_PRODUCTS.length}
                </span>
              </div>
              <div className="rounded-lg bg-white/[0.04] border border-white/10 px-4 py-3">
                <span className="block text-[8.5px] uppercase tracking-widest text-steel-300/65">
                  COMPLIANCE
                </span>
                <span className="mt-0.5 block text-xs sm:text-sm font-bold text-emerald-300">
                  IATF 16949
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 2. QUICK CATEGORY PILL STRIP (VISUAL JUMP BAR) ──────────── */}
      {/* <section className="bg-white border-b border-steel-300/80">
        <Container className="py-3.5">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setSelectedCategory('ALL')}
              className={`px-3 py-1.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider shrink-0 transition-colors cursor-pointer ${
                selectedCategory === 'ALL'
                  ? 'bg-accent text-white'
                  : 'bg-steel-50 text-navy-900 hover:bg-navy-900 hover:text-white'
              }`}
            >
              All ({ALL_PRODUCTS.length})
            </button>

            {PRODUCT_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`px-3 py-1.5 rounded-full font-mono text-[10px] uppercase tracking-wider shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-navy-900 text-white font-bold'
                      : 'bg-steel-50 text-steel-600 hover:text-navy-900 border border-steel-300/70'
                  }`}
                >
                  <span className="text-accent font-bold mr-1">{cat.num}</span>
                  {cat.name}
                </button>
              );
            })}
          </div>
        </Container>
      </section> */}

      {/* ── 3. MAIN WORKSPACE: LEFT FILTER SIDEBAR + PRODUCT GRID ──── */}
      <section className="py-10 md:py-14">
        <Container>
          {/* Mobile Filter Trigger Bar */}
          <div className="lg:hidden mb-5 flex items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-btn bg-navy-900 text-white font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              <FilterIcon className="w-3.5 h-3.5 text-accent" />
              <span>
                Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
                {rfqItems.length > 0 ? ` · RFQ (${rfqItems.length})` : ''}
              </span>
            </button>

            <span className="font-mono text-xs text-steel-600">
              {filteredProducts.length} of {ALL_PRODUCTS.length} items
            </span>
          </div>

          {mobileFiltersOpen && (
            <div className="lg:hidden mb-6 rounded-card bg-white border border-steel-300/90 p-5">
              {renderFilterControls()}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* LEFT STICKY SIDEBAR (DESKTOP LG+) — ONLY PLACE WITH RFQ LIST & REQUEST QUOTE */}
            <aside
              aria-label="Catalog filters and RFQ list"
              className="hidden lg:block lg:col-span-3 lg:sticky lg:top-24 rounded-card bg-white border border-steel-300/90 p-5"
            >
              {renderFilterControls()}
            </aside>

            {/* RIGHT PRODUCT RESULTS AREA */}
            <div className="lg:col-span-9">
              {/* Results Toolbar */}
              <div className="rounded-card bg-white border border-steel-300/90 px-4 py-3.5 mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
                      {activeCategoryObj
                        ? `CAT № ${activeCategoryObj.num} · ${activeCategoryObj.badge}`
                        : 'ALL 10 CATEGORIES'}
                    </span>
                    {activeCategoryObj && (
                      <Link
                        href={`/products/${activeCategoryObj.slug}`}
                        className="font-mono text-[10px] font-semibold text-navy-900 hover:text-accent underline"
                      >
                        Open Category Page →
                      </Link>
                    )}
                  </div>
                  <h2 className="font-heading font-bold text-lg sm:text-xl text-navy-900">
                    Showing {filteredProducts.length} engineered product
                    {filteredProducts.length === 1 ? '' : 's'}
                  </h2>
                </div>

                {/* View Mode Toggle + Custom Drawing Link */}
                <div className="flex items-center gap-3">
                  <Link
                    href="/contact"
                    className="hidden sm:inline-block font-mono text-[10.5px] font-semibold uppercase tracking-wider text-navy-900 hover:text-accent border-b border-accent pb-0.5 transition-colors"
                  >
                    Custom 2D Drawing?
                  </Link>

                  <div
                    role="group"
                    aria-label="View layout"
                    className="inline-flex rounded-btn bg-steel-50 border border-steel-300 p-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode('grid')}
                      aria-label="Grid view"
                      className={`p-1.5 rounded transition-colors cursor-pointer ${
                        viewMode === 'grid'
                          ? 'bg-navy-900 text-white'
                          : 'text-steel-500 hover:text-navy-900'
                      }`}
                    >
                      <GridIcon className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('list')}
                      aria-label="List view"
                      className={`p-1.5 rounded transition-colors cursor-pointer ${
                        viewMode === 'list'
                          ? 'bg-navy-900 text-white'
                          : 'text-steel-500 hover:text-navy-900'
                      }`}
                    >
                      <ListIcon className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Empty Filter State */}
              {filteredProducts.length === 0 ? (
                <div className="rounded-card bg-white border border-steel-300/90 p-10 text-center">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
                    No Matching Standard SKU
                  </span>
                  <h3 className="mt-1 font-heading font-bold text-xl text-navy-900">
                    No products match your current filter combination
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-steel-600 max-w-md mx-auto">
                    Try clearing one of your active filters, or send us your 2D/3D engineering drawing for custom cold-forged manufacturing.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={resetAllFilters}
                      className="px-4 py-2.5 rounded-btn bg-navy-900 hover:bg-navy-800 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Reset All Filters
                    </button>
                    <Link
                      href="/contact"
                      className="px-4 py-2.5 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      Submit Custom Drawing →
                    </Link>
                  </div>
                </div>
              ) : viewMode === 'grid' ? (
                /* ── GRID VIEW ─────────────────────────────────────── */
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filteredProducts.map((product) => {
                    const isInRfq = rfqItems.some((p) => p.code === product.code);
                    const detailHref = `/products/${product.categorySlug}/${product.variantSlug}`;

                    return (
                      <article
                        key={product.code}
                        style={{ contain: 'layout paint' }}
                        className={`group rounded-card bg-white border overflow-hidden flex flex-col justify-between transition-colors duration-200 ${
                          isInRfq
                            ? 'border-accent ring-1 ring-accent'
                            : 'border-steel-300/90 hover:border-accent'
                        }`}
                      >
                        <div>
                          {/* Full-Bleed Image Header */}
                          <Link
                            href={detailHref}
                            className="block relative h-48 bg-navy-900 overflow-hidden"
                          >
                            <SafeProductImage
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04] will-change-transform"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/30 to-transparent pointer-events-none" />

                            {/* <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 font-mono text-[9.5px]">
                              <span className="px-2 py-0.5 rounded bg-navy-900/90 border border-white/15 text-white font-bold">
                                {product.code}
                              </span>
                              <span className="px-2 py-0.5 rounded bg-accent text-white font-bold">
                                {product.grade}
                              </span>
                            </div> */}

                            <div className="absolute bottom-3 left-3.5 right-3.5">
                              {/* <span className="block font-mono text-[9px] uppercase tracking-wider text-accent">
                                {product.categoryName} · {product.standard}
                              </span> */}
                              <h3 className="font-heading font-bold text-base text-white leading-snug mt-0.5 group-hover:text-accent transition-colors">
                                {product.name}
                              </h3>
                            </div>
                          </Link>

                          {/* Concise Spec Summary */}
                          <div className="p-4">
                            <p className="text-xs text-steel-600 leading-relaxed line-clamp-2">
                              {product.highlight}
                            </p>

                            <div className="mt-3 pt-3 border-t border-steel-300/70 flex items-center justify-between gap-2 font-mono text-[10px]">
                              <span className="font-semibold text-navy-900 truncate">
                                {product.sizeRange}
                              </span>
                              <span className="text-steel-500 shrink-0">
                                {product.finish}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Card Footer Actions */}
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
                            onClick={() => toggleRfqItem(product)}
                            aria-label={
                              isInRfq
                                ? `Remove ${product.name} from RFQ`
                                : `Add ${product.name} to RFQ`
                            }
                            title={isInRfq ? 'Remove from RFQ' : 'Add to RFQ'}
                            className={`inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-btn font-mono text-[10px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                              isInRfq
                                ? 'bg-accent text-white border-accent'
                                : 'bg-steel-50 hover:border-accent text-navy-900 border-steel-300'
                            }`}
                          >
                            {isInRfq ? <CheckIcon /> : <PlusIcon />}
                            <span>{isInRfq ? 'Added' : 'RFQ'}</span>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                /* ── TECHNICAL LIST VIEW ───────────────────────────── */
                <div className="space-y-3">
                  {filteredProducts.map((product) => {
                    const isInRfq = rfqItems.some((p) => p.code === product.code);
                    const detailHref = `/products/${product.categorySlug}/${product.variantSlug}`;

                    return (
                      <article
                        key={product.code}
                        className={`rounded-card bg-white border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                          isInRfq
                            ? 'border-accent ring-1 ring-accent'
                            : 'border-steel-300/90 hover:border-accent'
                        }`}
                      >
                        <div className="flex items-start sm:items-center gap-4 min-w-0">
                          <Link
                            href={detailHref}
                            className="w-20 h-20 rounded-lg bg-navy-900 overflow-hidden shrink-0"
                          >
                            <SafeProductImage
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                          </Link>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2 font-mono text-[9.5px] mb-1">
                              <span className="px-2 py-0.5 rounded bg-navy-900 text-white font-bold">
                                {product.code}
                              </span>
                              <span className="px-2 py-0.5 rounded bg-accent/10 text-accent font-bold">
                                {product.grade}
                              </span>
                              <span className="text-steel-500">
                                {product.categoryName} · {product.standard}
                              </span>
                            </div>

                            <Link
                              href={detailHref}
                              className="font-heading font-bold text-base sm:text-lg text-navy-900 hover:text-accent transition-colors block truncate"
                            >
                              {product.name}
                            </Link>

                            <p className="font-mono text-[10.5px] text-steel-600 mt-1">
                              {product.sizeRange} · {product.finish}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <Link
                            href={detailHref}
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-btn bg-navy-900 hover:bg-accent text-white font-mono text-[10.5px] font-bold uppercase tracking-wider transition-colors"
                          >
                            <span>View Details</span>
                            <ArrowIcon />
                          </Link>

                          <button
                            type="button"
                            onClick={() => toggleRfqItem(product)}
                            className={`inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-btn font-mono text-[10px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                              isInRfq
                                ? 'bg-accent text-white border-accent'
                                : 'bg-steel-50 hover:border-accent text-navy-900 border-steel-300'
                            }`}
                          >
                            {isInRfq ? <CheckIcon /> : <PlusIcon />}
                            <span>{isInRfq ? 'Added' : 'RFQ'}</span>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* ── 4. BOTTOM CUSTOM TOOLING / OEM CTA BANNER ──────────────── */}
      <section className="pb-14">
        <Container>
          <div className="rounded-[20px] bg-navy-900 text-white border border-white/10 p-6 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                Custom Cold-Forging &amp; CNC Tooling
              </span>
              <h2 className="mt-1 font-heading font-bold text-2xl sm:text-3xl text-white tracking-tight">
                Need a Special Fastener Built to Your 2D / 3D Print?
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-steel-300/90 leading-relaxed">
                Send your CAD drawing or target specification. Our MET Badli &amp; IMT Manesar engineering teams deliver tooling feasibility, PPAP Level 3 samples, and volume pricing within 24 hours.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>Submit Drawing for RFQ</span>
                <ArrowIcon />
              </Link>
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