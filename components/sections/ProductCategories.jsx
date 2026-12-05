'use client';

import { useState } from 'react';
import Link from 'next/link';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';

function ArrowIcon({ className = 'w-4 h-4' }) {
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
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

const FILTERS = [
  { id: 'all', label: 'All 10 Lines' },
  { id: 'bolts', label: 'Standard Bolts' },
  { id: 'hardware', label: 'Nuts, Studs & Locks' },
  { id: 'custom', label: 'Specials & OEM' },
];

const PRODUCTS = [
  {
    num: '01',
    group: 'bolts',
    badge: 'DIN 6921',
    slug: 'flange-bolt',
    name: 'Flange Bolt',
    image: '/categories/FLANGEHEXBOLT1.jpg',
    specLine: 'M6–M24 · Gr 8.8 / 10.9',
    dimTop: 'M12 × 1.75',
    dimRight: 'AF 17 mm',
    dimBottom: 'L 20–150',
    material: 'Alloy & Carbon Steel · Trivalent Zinc',
    summary:
      'Integrated serrated or smooth bearing flange distributes clamping load evenly across automotive chassis and engine brackets.',
  },
  {
    num: '02',
    group: 'custom',
    badge: 'OEM SPEC',
    slug: 'gear-assembly',
    name: 'Gear Assembly',
    image: '/categories/GEARASSEMBLY1.jpg',
    specLine: 'OD 20–120 · Z 12–40',
    dimTop: 'OD 40 mm',
    dimRight: 'Z 20 Teeth',
    dimBottom: 't 8.0 mm',
    material: 'Case-Hardened Alloy Steel · Ground Finish',
    summary:
      'Precision cold-formed and CNC-finished gear sub-assemblies engineered for automotive transmission and actuator mechanisms.',
  },
  {
    num: '03',
    group: 'bolts',
    badge: 'ISO 4014',
    slug: 'hex-bolt',
    name: 'Hex Bolt',
    image: '/categories/HexBoltM6.jpg',
    specLine: 'M5–M30 · Gr 8.8 / 10.9',
    dimTop: 'M10 × 1.5',
    dimRight: 'AF 17 mm',
    dimBottom: 'L 16–200',
    material: 'EN8D / SAE 10B21 · Zinc / HDG / Black',
    summary:
      'Full and half-thread high-tensile hexagon head bolts built to IS 1367 & ISO 898-1 for structural and heavy-duty OEM joints.',
  },
  {
    num: '04',
    group: 'hardware',
    badge: 'IS 1367',
    slug: 'insert-nut-washer',
    name: 'Insert, Nut, Washer',
    image: '/categories/Insert.jpg',
    specLine: 'M4–M24 · Zn / HDG',
    dimTop: 'M8 × 1.25',
    dimRight: 'ID 8.4 mm',
    dimBottom: 'OD 20 mm',
    material: 'Low & Medium Carbon Steel · RoHS Zinc',
    summary:
      'Precision-tapped hex nuts, flange nuts, brass/steel inserts, and hardened flat washers matched to exact bolt proof loads.',
  },
  {
    num: '05',
    group: 'bolts',
    badge: 'DIN 912',
    slug: 'knurling-head-bolt-allen-bolt',
    name: 'Knurling Head & Allen Bolt',
    image: '/categories/AllenBolt.jpg',
    specLine: 'M4–M12 · Gr 10.9 / 12.9',
    dimTop: 'M6 × 1.0',
    dimRight: 'AF 5 Hex',
    dimBottom: 'L 10–100',
    material: 'SCM435 Alloy & Stainless Steel · Black Oxide',
    summary:
      'Deep-broached hexagonal socket cap screws with precision diamond or straight knurling for high-torque confined assemblies.',
  },
  {
    num: '06',
    group: 'hardware',
    badge: 'SPRING',
    slug: 'lock',
    name: 'Lock',
    image: '/categories/lock.jpg',
    specLine: 'M6–M16 · Spring Steel',
    dimTop: 'M10 Nom',
    dimRight: 'ID 10.5',
    dimBottom: 't 1.5 mm',
    material: 'EN42J Spring Steel · Tempered & Plated',
    summary:
      'Vibration-resistant spring lock washers and retaining clips engineered to prevent loosening under dynamic road loads.',
  },
  {
    num: '07',
    group: 'custom',
    badge: '2D SPEC',
    slug: 'special-bolt',
    name: 'Special Bolt',
    image: '/categories/special-bolt.jpg',
    specLine: 'To Drawing · Gr 8.8+',
    dimTop: 'M14 Spec',
    dimRight: 'Gr 10.9',
    dimBottom: 'TOL ±0.02',
    material: 'Custom Alloy Grades · Heat Treated',
    summary:
      'Multi-diameter shoulder bolts, collar bolts, and eccentric fasteners cold-headed and machined directly from OEM blueprints.',
  },
  {
    num: '08',
    group: 'custom',
    badge: 'CUSTOM',
    slug: 'special-bolt-rivet',
    name: 'Special Bolt & Rivet',
    image: '/categories/special-bolt-rivet.jpg',
    specLine: 'To Drawing · SS / MS',
    dimTop: 'M6 / Ø 10',
    dimRight: 'Solid / Semi',
    dimBottom: 'L 12–90',
    material: 'Mild Steel, Alloy & Aluminum · Plated',
    summary:
      'Custom solid, semi-tubular, and step-shank rivets paired with specialty fasteners for permanent high-shear joints.',
  },
  {
    num: '09',
    group: 'hardware',
    badge: 'ASTM B7',
    slug: 'stud',
    name: 'Stud',
    image: '/categories/stud.jpg',
    specLine: 'M6–M20 · B7 / Gr 8.8',
    dimTop: 'M12 × 1.75',
    dimRight: 'L 40–250',
    dimBottom: 'Double End',
    material: '4140 Cr-Mo / EN19 · Rolled Threads',
    summary:
      'Double-ended, tap-end, and full-thread studs with cold-rolled threads for manifold, flange, and high-pressure housings.',
  },
  {
    num: '10',
    group: 'bolts',
    badge: 'DIN 34817',
    slug: 'weld-bolt',
    name: 'Weld Bolt',
    image: '/categories/weld-bolt.jpg',
    specLine: 'M6–M16 · CD / Projection',
    dimTop: 'M8 × 1.25',
    dimRight: 'OD 22 mm',
    dimBottom: '3-Nib Weld',
    material: 'Low-Carbon Weldable Steel · Copper / Plain',
    summary:
      'Precision projection-weld nibs ensure rapid, spatter-free robotic welding onto automotive body-in-white sheet metal.',
  },
];

/* Session-level memory so a broken image path never retries or flickers */
const brokenImageSet = new Set();

function FullBleedProductImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(() => brokenImageSet.has(src));

  if (failed) {
    return (
      <div
        aria-hidden="true"
        className={`w-full h-full flex items-center justify-center bg-gradient-to-br from-navy-900 via-[#102942] to-[#163657] ${className}`}
      >
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12 text-accent/70">
          <polygon
            points="32,10 51,21 51,43 32,54 13,43 13,21"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="32"
            cy="32"
            r="9"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="1.6"
          />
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
        brokenImageSet.add(src);
        setFailed(true);
      }}
      className={className}
    />
  );
}

export default function ProductCategories() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedSlug, setSelectedSlug] = useState(PRODUCTS[0].slug);

  const filteredProducts =
    activeFilter === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.group === activeFilter);

  const activeProduct =
    PRODUCTS.find((p) => p.slug === selectedSlug) || filteredProducts[0] || PRODUCTS[0];

  return (
    <section
      aria-labelledby="product-catalog-heading"
      style={{ contain: 'layout paint' }}
      className="relative py-16 md:py-24 bg-steel-50 border-t border-steel-300/80"
    >
      <Container>
        {/* ── 1. HEADER & FILTER BAR ─────────────────────────────────── */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-6 h-px bg-accent" />
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                Product Catalog · 10 Core Categories
              </p>
            </div>
            <h2
              id="product-catalog-heading"
              className="font-heading font-bold text-3xl sm:text-5xl lg:text-[3.4rem] text-navy-900 tracking-tight leading-[1.03]"
            >
              Ten categories.{' '}
              <span className="text-steel-600">One standard of precision.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => {
                    setActiveFilter(filter.id);
                    const nextList =
                      filter.id === 'all'
                        ? PRODUCTS
                        : PRODUCTS.filter((p) => p.group === filter.id);
                    if (nextList.length && !nextList.some((p) => p.slug === selectedSlug)) {
                      setSelectedSlug(nextList[0].slug);
                    }
                  }}
                  className={`px-3.5 py-2 rounded-btn font-mono text-[11px] uppercase tracking-wider transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-navy-900 text-white'
                      : 'bg-white text-navy-900 border border-steel-300 hover:border-accent hover:text-accent'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── 2. LIVE SPOTLIGHT STAGE (PRE-MOUNTED IMAGES = ZERO RELOAD) ── */}
        <div
          style={{ contain: 'layout paint' }}
          className="relative mb-6 rounded-card bg-navy-900 text-white border border-white/10 overflow-hidden"
        >
          {/* Corner Crop Marks */}
          {/* <span className="absolute top-2.5 left-2.5 w-2.5 h-2.5 border-l border-t border-accent pointer-events-none z-20" />
          <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 border-r border-t border-accent pointer-events-none z-20" />
          <span className="absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-l border-b border-accent pointer-events-none z-20" />
          <span className="absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-r border-b border-accent pointer-events-none z-20" /> */}

          <div className="grid lg:grid-cols-12 items-center">
            {/* Left Image Frame: Pre-mounted layers toggled via GPU opacity */}
            <div className="lg:col-span-5 relative h-60 sm:h-68 bg-navy-900 border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden">
              {PRODUCTS.map((item) => {
                const isCurrent = item.slug === activeProduct.slug;
                return (
                  <div
                    key={item.slug}
                    aria-hidden={!isCurrent}
                    className={`absolute inset-0 transition-opacity duration-200 will-change-opacity ${
                      isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  >
                    <FullBleedProductImage
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                );
              })}

              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/20 to-navy-900/35 pointer-events-none z-10" />

              {/* Top & Bottom Live Dimension Badges */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] z-20">
                {/* <span className="px-2 py-0.5 rounded bg-navy-900/90 border border-white/15 text-white">
                  CAT № {activeProduct.num} / 10
                </span> */}
                <span className="px-2 py-0.5 rounded bg-accent text-white font-semibold">
                  {activeProduct.badge}
                </span>
              </div>

              <div className="absolute bottom-3 left-3 right-3 grid grid-cols-3 gap-2 font-mono text-[10px] z-20">
                <div className="rounded bg-navy-900/90 border border-accent/40 px-2 py-1 text-center">
                  <span className="block text-[8px] text-steel-300/70">THREAD / DIA</span>
                  <span className="text-accent font-semibold">{activeProduct.dimTop}</span>
                </div>
                <div className="rounded bg-navy-900/90 border border-accent/40 px-2 py-1 text-center">
                  <span className="block text-[8px] text-steel-300/70">PROFILE</span>
                  <span className="text-accent font-semibold">{activeProduct.dimRight}</span>
                </div>
                <div className="rounded bg-navy-900/90 border border-accent/40 px-2 py-1 text-center">
                  <span className="block text-[8px] text-steel-300/70">RANGE</span>
                  <span className="text-accent font-semibold">{activeProduct.dimBottom}</span>
                </div>
              </div>
            </div>

            {/* Right Technical Spec Readout */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                    Active Line Preview · {activeProduct.specLine}
                  </span>
                  {/* <span className="font-mono text-[10px] text-steel-300/60">
                    HOVER OR CLICK ANY CARD BELOW
                  </span> */}
                </div>

                <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white tracking-tight">
                  {activeProduct.name}
                </h3>

                <p className="mt-2.5 text-sm sm:text-base text-steel-300/90 leading-relaxed max-w-2xl">
                  {activeProduct.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-widest text-steel-300/60">
                    Material &amp; Finish
                  </span>
                  <span className="font-mono text-xs text-white font-medium">
                    {activeProduct.material}
                  </span>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <Link
                    href={`/products/${activeProduct.slug}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-xs uppercase tracking-wider font-semibold transition-colors duration-200"
                  >
                    View Specifications
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-btn bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white font-mono text-xs uppercase tracking-wider transition-colors duration-200"
                  >
                    All 10
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── 3. FULL-BLEED IMAGE CARDS MATRIX (5 × 2 AT XL) ────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5">
          {filteredProducts.map((product) => {
            const isSelected = product.slug === activeProduct.slug;
            return (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                onMouseEnter={() => setSelectedSlug(product.slug)}
                onFocus={() => setSelectedSlug(product.slug)}
                style={{ contain: 'layout paint' }}
                className={`group relative h-64 rounded-card overflow-hidden bg-navy-900 border transition-colors duration-200 flex flex-col justify-between ${
                  isSelected
                    ? 'border-accent ring-1 ring-accent'
                    : 'border-steel-300/90 hover:border-accent'
                }`}
              >
                {/* 100% Full-Bleed Background Product Photo */}
                <FullBleedProductImage
                  src={product.image}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04] will-change-transform"
                />

                {/* Smooth Gradient Scrim so White Content Reads Crisp Over Full Photo */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/55 to-navy-900/25 pointer-events-none"
                />

                {/* Corner Crop Marks */}
                {/* <span className="absolute top-2 left-2 w-2 h-2 border-l border-t border-white/35 group-hover:border-accent transition-colors duration-200 z-10 pointer-events-none" />
                <span className="absolute top-2 right-2 w-2 h-2 border-r border-t border-white/35 group-hover:border-accent transition-colors duration-200 z-10 pointer-events-none" /> */}

                {/* Top Overlay Row: Category Index & DIN/ISO Badge */}
                <div className="relative z-10 p-3.5 flex items-center justify-between gap-2">
                  {/* <span
                    className={`px-2 py-0.5 rounded bg-navy-900/85 border border-white/15 font-mono text-[10px] font-bold tracking-widest ${
                      isSelected ? 'text-accent' : 'text-white'
                    }`}
                  >
                    № {product.num}
                  </span> */}

                  {/* <span
                    className={`font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded border transition-colors duration-200 ${
                      isSelected
                        ? 'bg-accent text-white border-accent'
                        : 'bg-navy-900/85 text-white/90 border-white/15 group-hover:bg-accent group-hover:border-accent'
                    }`}
                  >
                    {product.badge}
                  </span> */}
                </div>

                {/* Bottom Overlay Content Inside Full-Image Box */}
                <div className="relative z-10 p-3.5">
                  {/* <span className="block font-mono text-[9.5px] uppercase tracking-wider text-accent mb-0.5">
                    {product.dimTop} · {product.dimRight}
                  </span> */}

                  <h3 className="font-heading font-bold text-base text-white group-hover:text-accent transition-colors duration-200 leading-snug">
                    {product.name}
                  </h3>

                  <p className="font-mono text-[10px] text-steel-300/90 mt-0.5 truncate">
                    {product.specLine}
                  </p>

                  <div className="mt-2.5 pt-2 border-t border-white/15 flex items-center justify-between">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-white/80 group-hover:text-accent transition-colors duration-200">
                      View Spec
                    </span>
                    <ArrowIcon className="w-3.5 h-3.5 text-white/75 group-hover:text-accent group-hover:translate-x-0.5 transition-transform duration-200" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* ── 4. SEPARATE CUSTOM FASTENERS CTA BANNER ────────────────── */}
        <div
          style={{ contain: 'layout paint' }}
          className="relative mt-10 overflow-hidden rounded-card bg-navy-900 border border-white/10"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 50% 85% at 95% 50%, rgba(242,107,33,0.18), transparent 70%)',
            }}
          />

          <div className="relative grid md:grid-cols-12 gap-6 p-7 md:p-10 items-center">
            <div className="md:col-span-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent mb-2.5">
                Custom Fasteners · Built to Drawing
              </p>
              <h3 className="font-heading font-bold text-2xl md:text-3xl text-white tracking-tight">
                Don&apos;t see your specification?
              </h3>
              <p className="mt-2.5 text-sm md:text-base text-steel-300/90 max-w-xl leading-relaxed">
                Send us your 2D/3D CAD drawing. We manufacture bespoke fasteners
                to automotive and industrial tolerances across our Jhajjar and
                Manesar plants.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button href="/contact" variant="primary" size="md" className="group">
                  Request Custom Fastener
                  <ArrowIcon className="ml-2 w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Button>
                <Link
                  href="/why-choose-us"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-btn text-sm font-medium text-white border border-white/20 hover:border-accent hover:text-accent transition-colors duration-200"
                >
                  Why Custom Works
                </Link>
              </div>
            </div>

            <div className="md:col-span-4 flex justify-center md:justify-end">
              <svg
                viewBox="0 0 200 170"
                fill="none"
                className="w-36 h-32 md:w-44 md:h-36 text-accent opacity-85 select-none"
              >
                <polygon
                  points="100,32 140,55 140,101 100,124 60,101 60,55"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                  strokeDasharray="4 3"
                />
                <circle cx="100" cy="78" r="18" stroke="currentColor" strokeWidth="1.6" />
                <line x1="70" y1="22" x2="130" y2="22" stroke="currentColor" strokeWidth="1" opacity="0.6" />
                <text
                  x="100"
                  y="16"
                  textAnchor="middle"
                  className="font-mono fill-current text-[7.5px] tracking-widest"
                >
                  TO DRAWING
                </text>
                <text
                  x="100"
                  y="152"
                  textAnchor="middle"
                  className="font-mono fill-current text-[7.5px] tracking-widest"
                  opacity="0.7"
                >
                  CUSTOM OEM SPEC
                </text>
              </svg>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}