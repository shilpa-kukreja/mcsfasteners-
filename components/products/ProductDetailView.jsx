'use client';

import { useState } from 'react';
import Link from 'next/link';
import Container from '@/components/ui/Container';
import { siteConfig } from '@/lib/site-config';
import { PRODUCT_CATEGORIES } from '@/data/productsCatalog';

/* ── Icons ──────────────────────────────── */
function ArrowIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}
function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}
function CopyIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}
function PrintIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="6 9 6 2 18 2 18 9" />
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <rect x="6" y="14" width="12" height="8" />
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
function ShieldCheckIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}
function LayersIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 2 22 8 12 14 2 8 12 2" />
      <polyline points="2 16 12 22 22 16" />
      <polyline points="2 12 12 18 22 12" />
    </svg>
  );
}
function BeakerIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 3h15" />
      <path d="M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3" />
      <path d="M6 14h12" />
    </svg>
  );
}
function DocIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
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
        <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12 text-accent/75">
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

/* ═══════════════════════════════════════════
   CAD DRAWING — upgraded with blueprint detail
   ═══════════════════════════════════════════ */
function TechnicalCadDrawing({ category, variant }) {
  return (
    <div className="w-full h-full min-h-[420px] bg-[#071524] flex flex-col relative overflow-hidden select-none">
      {/* Fine grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />
      {/* Major grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.16) 1px, transparent 1px)',
          backgroundSize: '100px 100px',
        }}
      />

      {/* Grid coordinate labels */}
      <div className="absolute inset-x-0 top-0 h-3 flex justify-between px-12 pointer-events-none">
        {['1', '2', '3', '4', '5'].map((n) => (
          <span key={n} className="font-mono text-[7px] text-white/20 tracking-widest">{n}</span>
        ))}
      </div>
      <div className="absolute inset-y-0 left-0 w-3 flex flex-col justify-between py-14 pointer-events-none">
        {['A', 'B', 'C', 'D'].map((n) => (
          <span key={n} className="font-mono text-[7px] text-white/20 pl-1">{n}</span>
        ))}
      </div>

      {/* Top HUD */}
      <div className="relative z-10 flex items-center justify-between px-5 pt-4 font-mono text-[9px] text-steel-300/80">
        <div className="flex items-center gap-3">
          <span className="px-1.5 py-0.5 bg-accent text-white font-bold rounded-sm">CAD</span>
          <span>DWG NO: <span className="text-white font-bold">{variant.code}-REV03</span></span>
        </div>
        <span className="text-accent font-bold tracking-wider">SCALE 2:1 · UNIT: MM</span>
      </div>

      {/* Main drawing */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-8 py-4">
        <svg viewBox="0 0 380 200" fill="none" className="w-full max-w-md">
          {/* Center axis (long dash) */}
          <line x1="10" y1="100" x2="370" y2="100" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" strokeDasharray="12 3 2 3" />

          {/* TOP DIMENSION LINE — Length */}
          <line x1="94" y1="30" x2="314" y2="30" stroke="#F26B21" strokeWidth="1" />
          <line x1="94" y1="24" x2="94" y2="60" stroke="rgba(242,107,33,0.5)" strokeWidth="0.8" strokeDasharray="2 2" />
          <line x1="314" y1="24" x2="314" y2="72" stroke="rgba(242,107,33,0.5)" strokeWidth="0.8" strokeDasharray="2 2" />
          {/* Arrowheads on dimension line */}
          <polygon points="94,30 100,27 100,33" fill="#F26B21" />
          <polygon points="314,30 308,27 308,33" fill="#F26B21" />
          <text x="204" y="22" fill="#F26B21" fontSize="9" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
            {category.dimBottom}
          </text>

          {/* Hex head */}
          <polygon
            points="44,60 80,60 90,100 80,140 44,140 34,100"
            fill="rgba(255,255,255,0.06)"
            stroke="#FFFFFF"
            strokeWidth="1.6"
          />
          {/* Chamfer lines */}
          <line x1="44" y1="66" x2="50" y2="60" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8" />
          <line x1="80" y1="66" x2="74" y2="60" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8" />
          <line x1="44" y1="134" x2="50" y2="140" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8" />
          <line x1="80" y1="134" x2="74" y2="140" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8" />
          {/* Hex center lines */}
          <line x1="44" y1="80" x2="84" y2="80" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
          <line x1="44" y1="120" x2="84" y2="120" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
          {/* AF across flats label (left) */}
          <line x1="22" y1="60" x2="22" y2="140" stroke="#F26B21" strokeWidth="0.9" />
          <line x1="16" y1="60" x2="28" y2="60" stroke="#F26B21" strokeWidth="0.9" />
          <line x1="16" y1="140" x2="28" y2="140" stroke="#F26B21" strokeWidth="0.9" />
          <text x="18" y="104" fill="#F26B21" fontSize="7.5" fontFamily="monospace" textAnchor="middle" transform="rotate(-90, 18, 104)">
            {category.dimRight}
          </text>

          {/* Flange / collar */}
          <rect
            x="90"
            y="52"
            width="12"
            height="96"
            rx="1.5"
            fill="rgba(242,107,33,0.22)"
            stroke="#F26B21"
            strokeWidth="1.6"
          />

          {/* Unthreaded shank */}
          <rect
            x="102"
            y="78"
            width="82"
            height="44"
            fill="rgba(255,255,255,0.04)"
            stroke="#CBD5E1"
            strokeWidth="1.4"
          />

          {/* Threaded zone */}
          <rect
            x="184"
            y="78"
            width="130"
            height="44"
            rx="1.5"
            fill="rgba(242,107,33,0.12)"
            stroke="#F26B21"
            strokeWidth="1.6"
          />
          {[196, 212, 228, 244, 260, 276, 292, 306].map((x) => (
            <line key={x} x1={x} y1="76" x2={x - 6} y2="124" stroke="#F26B21" strokeWidth="1.3" />
          ))}

          {/* Thread callout with leader */}
          <line x1="249" y1="146" x2="249" y2="124" stroke="rgba(242,107,33,0.7)" strokeWidth="0.8" strokeDasharray="2 2" />
          <text x="249" y="158" fill="#FFFFFF" fontSize="8.5" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
            {category.dimTop} × P1.75
          </text>
          <text x="249" y="169" fill="#94A3B8" fontSize="7.5" fontFamily="monospace" textAnchor="middle">
            ISO 6g · CLASS 8.8
          </text>

          {/* Surface finish symbol */}
          <g transform="translate(330, 90)">
            <path d="M 0 0 L 6 -6 L 12 0" stroke="#F26B21" strokeWidth="1" fill="none" />
            <line x1="6" y1="-6" x2="6" y2="-14" stroke="#F26B21" strokeWidth="1" />
            <text x="10" y="-6" fill="#F26B21" fontSize="6.5" fontFamily="monospace">Ra 3.2</text>
          </g>

          {/* Material callout */}
          <text x="102" y="66" fill="#94A3B8" fontSize="7" fontFamily="monospace">
            MAT: {category.materials?.[0] || 'MS'}
          </text>

          {/* SECTION A-A label */}
          <g transform="translate(10, 170)">
            <line x1="0" y1="0" x2="30" y2="0" stroke="#FFFFFF" strokeWidth="0.5" opacity="0.4" />
            <line x1="0" y1="-2" x2="0" y2="2" stroke="#FFFFFF" strokeWidth="1" opacity="0.6" />
            <line x1="30" y1="-2" x2="30" y2="2" stroke="#FFFFFF" strokeWidth="1" opacity="0.6" />
            <text x="15" y="-5" fill="#FFFFFF" fontSize="6.5" fontFamily="monospace" textAnchor="middle" opacity="0.7">
              SECTION A-A
            </text>
          </g>

          {/* View marker (bottom right) */}
          <text x="370" y="195" fill="#F26B21" fontSize="7" fontFamily="monospace" textAnchor="end" fontWeight="bold">
            VIEW B
          </text>
        </svg>
      </div>

      {/* Tolerance table + title block */}
      <div className="relative z-10 grid grid-cols-3 gap-px mx-4 mb-3 font-mono text-[8px] text-steel-300/90">
        <div className="border border-white/15 bg-navy-900/90 px-2 py-1.5">
          <span className="block text-white/40 text-[7px] uppercase">Gen Tolerance</span>
          <span className="block text-white font-bold">±0.015 mm</span>
        </div>
        <div className="border border-white/15 bg-navy-900/90 px-2 py-1.5">
          <span className="block text-white/40 text-[7px] uppercase">Roughness</span>
          <span className="block text-white font-bold">Ra 3.2</span>
        </div>
        <div className="border border-white/15 bg-navy-900/90 px-2 py-1.5">
          <span className="block text-white/40 text-[7px] uppercase">Cert</span>
          <span className="block text-emerald-300 font-bold">IATF 16949</span>
        </div>
      </div>

      {/* Bottom bar: scale + revision */}
      <div className="relative z-10 flex items-center justify-between px-5 pb-4 font-mono text-[8px] text-steel-300/60">
        <div className="flex items-center gap-2">
          <div className="flex">
            {[...Array(10)].map((_, i) => (
              <div key={i} className={`w-3 h-1 ${i % 2 === 0 ? 'bg-white/50' : 'bg-transparent border border-white/30'}`} />
            ))}
          </div>
          <span className="text-white/40">0 — 30 mm</span>
        </div>
        <span>THIRD ANGLE PROJ · REV 03 · {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()}</span>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   MAIN
   ═══════════════════════════════════════════ */
export default function ProductDetailView({ category, variant }) {
  const [visualMode, setVisualMode] = useState('photo');
  const [selectedGrade, setSelectedGrade] = useState(variant.grade);
  const [selectedBatch, setSelectedBatch] = useState('25,000 – 50,000 pcs');
  const [activeTab, setActiveTab] = useState('specs');
  const [copied, setCopied] = useState(false);

  const batchOptions = [
    'Sample / PPAP Lot',
    '10,000 – 25,000 pcs',
    '25,000 – 50,000 pcs',
    '100,000+ pcs / Annual',
  ];

  const handleCopyCode = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(variant.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const whatsappNumber = siteConfig?.contact?.whatsapp || '919810000000';
  const whatsappMessage = encodeURIComponent(
    `Hello MCS Fasteners Team,\n\nI would like an OEM quotation for:\n• Product: ${variant.name}\n• Part Code: ${variant.code}\n• Standard: ${variant.standard}\n• Grade: ${selectedGrade}\n• Size Range: ${variant.sizeRange}\n• Finish: ${variant.finish}\n• Est. Requirement: ${selectedBatch}\n\nPlease share pricing, MOQ, and delivery schedule.`
  );
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const quoteHref = `/contact?product=${encodeURIComponent(
    `${variant.name} (${variant.code}) | Grade: ${selectedGrade} | Qty: ${selectedBatch}`
  )}`;

  const siblingVariants = category.variants.filter(
    (item) => item.variantSlug !== variant.variantSlug
  );

  const relatedCategories = PRODUCT_CATEGORIES.filter(
    (cat) => cat.slug !== category.slug
  ).slice(0, 3);

  const tabs = [
    { id: 'specs', label: 'Technical Datasheet', icon: DocIcon },
    { id: 'materials', label: 'Materials & Coatings', icon: LayersIcon },
    { id: 'quality', label: 'QA & Testing', icon: BeakerIcon },
  ];

  return (
    <div style={{ contain: 'layout paint' }} className="bg-steel-50 min-h-screen">
      {/* ═════════════════════════════════════════
          1. DARK NAVY HEADER BAR
          ═════════════════════════════════════════ */}
      <section className="relative bg-navy-900 text-white border-b border-white/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.16) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 50% 80% at 88% 30%, rgba(242,107,33,0.2), transparent 70%)',
          }}
        />

        {/* Corner crop marks */}
        {/* <span aria-hidden="true" className="absolute top-3 left-3 w-3 h-3 border-l border-t border-white/25" />
        <span aria-hidden="true" className="absolute top-3 right-3 w-3 h-3 border-r border-t border-white/25" /> */}

        <Container className="relative z-10 py-6 md:py-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-steel-300/80"
            >
              <Link href="/" className="hover:text-accent transition-colors">Home</Link>
              <span className="text-white/30">/</span>
              <Link href="/products" className="hover:text-accent transition-colors">Products</Link>
              <span className="text-white/30">/</span>
              <Link href={`/products/${category.slug}`} className="hover:text-accent transition-colors">
                {category.name}
              </Link>
              <span className="text-white/30">/</span>
              <span className="text-accent font-bold">{variant.code}</span>
            </nav>

            <div className="flex items-center gap-2 font-mono text-[10px]">
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-btn bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-steel-200 transition-colors cursor-pointer"
              >
                <CopyIcon className="w-3 h-3 text-accent" />
                <span>{copied ? 'Copied!' : `Copy ${variant.code}`}</span>
              </button>

              <button
                type="button"
                onClick={() => typeof window !== 'undefined' && window.print()}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-btn bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-steel-200 transition-colors cursor-pointer"
              >
                <PrintIcon className="w-3 h-3 text-accent" />
                <span>Print Datasheet</span>
              </button>
            </div>
          </div>

          {/* Live metric chips */}
          {/* <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[9.5px] uppercase tracking-wider">
            <span className="inline-flex items-center gap-1.5 text-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              IATF 16949
            </span>
            <span className="inline-flex items-center gap-1.5 text-steel-300/80">
              <ShieldCheckIcon className="w-3 h-3 text-accent" />
              PPAP Level 3
            </span>
            <span className="inline-flex items-center gap-1.5 text-steel-300/80">
              <DocIcon className="w-3 h-3 text-accent" />
              EN 10204 3.1 MTC
            </span>
            <span className="inline-flex items-center gap-1.5 text-steel-300/80">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              Heat-Number Traceable
            </span>
          </div> */}
        </Container>
      </section>

      {/* ═════════════════════════════════════════
          2. SHOWCASE + CONFIGURATOR
          ═════════════════════════════════════════ */}
      <Container className=" relative z-20 pb-14 md:pb-20">
        <div className="rounded-[8px] bg-white border border-steel-300/90 shadow-sm overflow-hidden grid lg:grid-cols-12">

          {/* ── LEFT: visual stage ──────────── */}
          <div className="lg:col-span-5 relative bg-navy-900 flex flex-col justify-between min-h-[420px] sm:min-h-[500px]">
            {/* Corner crop marks */}
            {/* <span className="absolute top-3 left-3 w-3 h-3 border-l-2 border-t-2 border-accent z-20 pointer-events-none" />
            <span className="absolute top-3 right-3 w-3 h-3 border-r-2 border-t-2 border-accent z-20 pointer-events-none" />
            <span className="absolute bottom-3 left-3 w-3 h-3 border-l-2 border-b-2 border-accent z-20 pointer-events-none" />
            <span className="absolute bottom-3 right-3 w-3 h-3 border-r-2 border-b-2 border-accent z-20 pointer-events-none" /> */}

            {/* Top bar: code + mode switcher */}
            <div className="relative z-20 p-4 flex items-center justify-between gap-2">
              {/* <span className="px-2.5 py-1 rounded bg-navy-900/90 border border-white/15 font-mono text-[10px] text-white font-bold">
                {variant.code}
              </span> */}

              {/* Sliding toggle */}
              <div className="relative inline-flex rounded-btn bg-navy-900/90 border border-white/15 p-0.5 font-mono text-[9.5px]">
                <span
                  aria-hidden="true"
                  className={`absolute top-0.5 bottom-0.5 w-[calc(50%-2px)] rounded bg-accent transition-transform duration-300 ease-out ${
                    visualMode === 'cad' ? 'translate-x-[calc(100%+2px)]' : 'translate-x-0'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setVisualMode('photo')}
                  className={`relative z-10 px-2.5 py-1 uppercase tracking-wider transition-colors cursor-pointer ${
                    visualMode === 'photo' ? 'text-white font-bold' : 'text-steel-300 hover:text-white'
                  }`}
                >
                  Photo
                </button>
                <button
                  type="button"
                  onClick={() => setVisualMode('cad')}
                  className={`relative z-10 px-2.5 py-1 uppercase tracking-wider transition-colors cursor-pointer ${
                    visualMode === 'cad' ? 'text-white font-bold' : 'text-steel-300 hover:text-white'
                  }`}
                >
                  2D CAD
                </button>
              </div>
            </div>

            {/* Content */}
            {visualMode === 'photo' ? (
              <div className="relative flex-1 flex flex-col justify-end overflow-hidden -mt-14">
                <SafeProductImage
                  src={variant.image}
                  alt={variant.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/20 to-navy-900/50 pointer-events-none" />

                {/* Top-left technical info */}
                {/* <div className="absolute top-16 left-4 z-10 font-mono text-[8.5px] text-white/60 space-y-0.5">
                  <div>DWG: {variant.code}-REV03</div>
                  <div className="text-accent">PHOTO REF · SCALE 1:1</div>
                </div> */}

                {/* Dimension envelope */}
                {/* <div className="relative z-10 m-4 grid grid-cols-3 gap-2 font-mono text-[10px]">
                  <div className="rounded bg-navy-900/90 border border-accent/40 px-2.5 py-2 text-center">
                    <span className="block text-[8px] text-steel-300/70">THREAD / DIA</span>
                    <span className="text-accent font-semibold">{category.dimTop}</span>
                  </div>
                  <div className="rounded bg-navy-900/90 border border-accent/40 px-2.5 py-2 text-center">
                    <span className="block text-[8px] text-steel-300/70">PROFILE</span>
                    <span className="text-accent font-semibold">{category.dimRight}</span>
                  </div>
                  <div className="rounded bg-navy-900/90 border border-accent/40 px-2.5 py-2 text-center">
                    <span className="block text-[8px] text-steel-300/70">LENGTH</span>
                    <span className="text-accent font-semibold">{category.dimBottom}</span>
                  </div>
                </div> */}
              </div>
            ) : (
              <TechnicalCadDrawing category={category} variant={variant} />
            )}
          </div>

          {/* ── RIGHT: spec + RFQ ───────────── */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              {/* Eyebrow + cert pill */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.22em] text-accent">
                  CAT № {category.num} · {category.name} · {variant.standard}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  IATF 16949 · PPAP Ready
                </span>
              </div>

              <h1 className="font-heading font-bold text-2xl sm:text-4xl text-navy-900 tracking-tight leading-[1.08]">
                {variant.name}
              </h1>

              <p className="mt-3 text-sm sm:text-[15px] text-steel-600 leading-relaxed">
                {variant.highlight} {category.summary}
              </p>

              {/* RFQ CONFIGURATOR */}
              <div className="mt-6 rounded-xl bg-gradient-to-br from-steel-50 to-white border border-steel-300/80 overflow-hidden">
                {/* Live summary */}
                <div className="px-4 py-2.5 bg-navy-900 flex items-center gap-2 font-mono text-[10px]">
                  <span className="text-steel-300/70 uppercase tracking-wider">Selected:</span>
                  <span className="px-1.5 py-0.5 rounded bg-accent text-white font-bold">{selectedGrade}</span>
                  <span className="text-steel-300/50">·</span>
                  <span className="text-white font-semibold">{selectedBatch}</span>
                </div>

                <div className="p-4 space-y-4">
                  <div>
                    <span className="block font-mono text-[9.5px] font-bold uppercase tracking-widest text-steel-500 mb-2">
                      1. Property Class / Grade
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {category.grades.map((g) => {
                        const active = selectedGrade === g;
                        return (
                          <button
                            key={g}
                            type="button"
                            onClick={() => setSelectedGrade(g)}
                            className={`relative px-3 py-1.5 rounded-btn font-mono text-[10.5px] font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                              active
                                ? 'bg-navy-900 text-white shadow-md shadow-navy-900/20'
                                : 'bg-white text-navy-900 border border-steel-300 hover:border-accent hover:text-accent'
                            }`}
                          >
                            {active && <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-accent ring-2 ring-white" />}
                            {g}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="block font-mono text-[9.5px] font-bold uppercase tracking-widest text-steel-500 mb-2">
                      2. Estimated Requirement Volume
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {batchOptions.map((qty) => {
                        const active = selectedBatch === qty;
                        return (
                          <button
                            key={qty}
                            type="button"
                            onClick={() => setSelectedBatch(qty)}
                            className={`relative px-3 py-1.5 rounded-btn font-mono text-[10px] uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                              active
                                ? 'bg-accent text-white font-bold shadow-md shadow-accent/30'
                                : 'bg-white text-navy-900 border border-steel-300 hover:border-accent hover:text-accent'
                            }`}
                          >
                            {active && <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-navy-900 ring-2 ring-white" />}
                            {qty}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* TABS — editorial underline style */}
              <div className="mt-7">
                <div className="flex flex-wrap gap-0 border-b border-steel-300">
                  {tabs.map((tab) => {
                    const isCurrent = activeTab === tab.id;
                    const TabIcon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative flex items-center gap-1.5 px-3 py-2.5 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                          isCurrent ? 'text-navy-900' : 'text-steel-500 hover:text-navy-900'
                        }`}
                      >
                        <TabIcon className={`w-3.5 h-3.5 ${isCurrent ? 'text-accent' : ''}`} />
                        {tab.label}
                        {isCurrent && (
                          <span className="absolute left-0 right-0 bottom-0 h-0.5 bg-accent" />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-4">
                  {activeTab === 'specs' && (
                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 font-mono text-xs">
                      <div className="flex items-center justify-between py-1.5 border-b border-steel-300/60">
                        <dt className="text-steel-500">SIZE RANGE</dt>
                        <dd className="font-bold text-navy-900">{variant.sizeRange}</dd>
                      </div>
                      <div className="flex items-center justify-between py-1.5 border-b border-steel-300/60">
                        <dt className="text-steel-500">FINISH</dt>
                        <dd className="font-bold text-navy-900">{variant.finish}</dd>
                      </div>
                      <div className="flex items-center justify-between py-1.5 border-b border-steel-300/60">
                        <dt className="text-steel-500">STANDARDS</dt>
                        <dd className="font-bold text-navy-900">{category.standards.slice(0, 2).join(' / ')}</dd>
                      </div>
                      <div className="flex items-center justify-between py-1.5 border-b border-steel-300/60">
                        <dt className="text-steel-500">TOLERANCE</dt>
                        <dd className="font-bold text-accent">ISO 6g · ±0.015 mm</dd>
                      </div>
                    </dl>
                  )}

                  {activeTab === 'materials' && (
                    <div className="grid sm:grid-cols-2 gap-4 text-xs">
                      <div className="rounded-lg bg-steel-50 border border-steel-300/70 p-3.5">
                        <span className="block font-mono text-[9.5px] font-bold uppercase text-accent mb-1">
                          Alloy &amp; Carbon Steel Grades
                        </span>
                        <p className="font-medium text-navy-900 leading-relaxed">
                          {category.materials.join(' · ')}
                        </p>
                      </div>
                      <div className="rounded-lg bg-steel-50 border border-steel-300/70 p-3.5">
                        <span className="block font-mono text-[9.5px] font-bold uppercase text-accent mb-1">
                          Available Surface Treatments
                        </span>
                        <p className="font-medium text-navy-900 leading-relaxed">
                          {category.finishes.join(' · ')}
                        </p>
                      </div>
                    </div>
                  )}

                  {activeTab === 'quality' && (
                    <div className="rounded-lg bg-steel-50 border border-steel-300/70 p-4 flex items-start gap-3 text-xs text-navy-900">
                      <ShieldCheckIcon className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <p className="leading-relaxed">
                        Supplied with <strong>100% Heat-Number Lot Traceability</strong>,{' '}
                        <strong>EN 10204 3.1 Mill Test Certificate (MTC)</strong>, salt-spray
                        validation, and <strong>PPAP Level 3</strong> documentation from our MET
                        Badli &amp; IMT Manesar QC labs.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* PRIMARY CONVERSION BAR */}
            <div className="mt-7 pt-6 border-t border-steel-300/80 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href={quoteHref}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>Request Official Quote</span>
                <ArrowIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-btn bg-[#25D366] hover:bg-[#1ebe5d] text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Enquire on WhatsApp</span>
              </a>

              <Link
                href={`/products/${category.slug}`}
                className="inline-flex items-center justify-center px-4 py-3.5 rounded-btn bg-navy-900 hover:bg-navy-700 text-white font-mono text-xs font-semibold uppercase tracking-wider transition-colors sm:ml-auto"
              >
                ← {category.name}
              </Link>
            </div>
          </div>
        </div>

        {/* ── 3. RELATED PRODUCTS ───────────── */}
        {siblingVariants.length > 0 && (
          <section aria-labelledby="related-variants-heading" className="mt-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                {/* <div className="flex items-center gap-2.5 mb-1.5">
                  <span className="w-5 h-px bg-accent" />
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                    Same Product Family · {category.name}
                  </span>
                </div> */}
                <h2
                  id="related-variants-heading"
                  className="font-heading font-bold text-2xl sm:text-3xl text-navy-900 tracking-tight"
                >
                  Related {category.name} Configurations
                </h2>
              </div>

              <Link
                href={`/products/${category.slug}`}
                className="font-mono text-xs font-semibold uppercase tracking-wider text-navy-900 hover:text-accent border-b border-accent pb-0.5 transition-colors self-start sm:self-auto"
              >
                View All {category.variants.length} Variants →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {siblingVariants.map((item) => (
                <article
                  key={item.code}
                  style={{ contain: 'layout paint' }}
                  className="group rounded-card bg-white border border-steel-300/90 hover:border-accent overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-navy-900/5"
                >
                  <div>
                    <Link
                      href={`/products/${category.slug}/${item.variantSlug}`}
                      className="block relative h-48 bg-navy-900 overflow-hidden"
                    >
                      <SafeProductImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06] will-change-transform"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/30 to-transparent pointer-events-none" />

                      {/* Dimension overlay on hover */}
                      {/* <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                        <div className="absolute top-14 left-1/2 -translate-x-1/2 font-mono text-[8px] text-accent tracking-wider bg-navy-900/80 px-1.5 py-0.5 rounded">
                          {item.sizeRange}
                        </div>
                      </div> */}

                      {/* <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 font-mono text-[9.5px]">
                        <span className="px-2 py-0.5 rounded bg-navy-900/90 border border-white/15 text-white font-bold">
                          {item.code}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-accent text-white font-bold">
                          {item.grade}
                        </span>
                      </div> */}

                      <div className="absolute bottom-3 left-3.5 right-3.5">
                        {/* <span className="block font-mono text-[9px] uppercase tracking-wider text-accent">
                          {item.standard}
                        </span> */}
                        <h3 className="font-heading font-bold text-base text-white leading-snug mt-0.5 group-hover:text-accent transition-colors">
                          {item.name}
                        </h3>
                      </div>
                    </Link>

                    <div className="p-4">
                      <p className="text-xs text-steel-600 leading-relaxed line-clamp-2">
                        {item.highlight}
                      </p>
                      <div className="mt-3 pt-2.5 border-t border-steel-300/70 flex items-center justify-between font-mono text-[10px]">
                        <span className="font-semibold text-navy-900">{item.sizeRange}</span>
                        <span className="text-steel-500">{item.finish}</span>
                      </div>
                    </div>
                  </div>

                  <div className="px-4 pb-4">
                    <Link
                      href={`/products/${category.slug}/${item.variantSlug}`}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-btn bg-navy-900 group-hover:bg-accent text-white font-mono text-[10.5px] font-bold uppercase tracking-wider transition-colors"
                    >
                      <span>View Product Details</span>
                      <ArrowIcon className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ── 4. COMPLEMENTARY LINES ────────── */}
        <section
          aria-labelledby="complementary-lines-heading"
          className="mt-14 pt-10 border-t border-steel-300/80"
        >
          <div className="flex items-center justify-between gap-3 mb-5">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                Explore Other Lines
              </span>
              <h2
                id="complementary-lines-heading"
                className="mt-0.5 font-heading font-bold text-xl sm:text-2xl text-navy-900 tracking-tight"
              >
                Complementary Fastener Categories
              </h2>
            </div>
            <Link
              href="/products"
              className="font-mono text-xs font-semibold uppercase tracking-wider text-accent hover:underline"
            >
              All 10 Categories →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products/${cat.slug}`}
                className="group relative h-36 rounded-card overflow-hidden bg-navy-900 border border-steel-300/90 hover:border-accent p-4 flex flex-col justify-between transition-all duration-300 hover:-translate-y-0.5"
              >
                <SafeProductImage
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105 will-change-transform"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/20 to-navy-900/10 pointer-events-none" />

                {/* <div className="relative z-10 flex items-center justify-between font-mono text-[9.5px]">
                  <span className="text-accent font-bold">№ {cat.num}</span>
                  <span className="px-2 py-0.5 rounded bg-navy-900/85 border border-white/15 text-white">
                    {cat.badge}
                  </span>
                </div> */}

                <div className="relative z-10">
                  <h3 className="font-heading font-bold text-base text-white group-hover:text-accent transition-colors">
                    {cat.name}
                  </h3>
                  <p className="font-mono text-[10px] text-steel-300 mt-0.5">{cat.specLine}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ── 5. CUSTOM SPEC CTA ─────────────── */}
        <section className="mt-12">
          <div className="relative overflow-hidden rounded-card bg-navy-900">
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse 60% 80% at 100% 50%, rgba(242,107,33,0.18), transparent 70%)',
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

            <div className="relative grid md:grid-cols-12 gap-6 p-6 md:p-9 items-center">
              <div className="md:col-span-8">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-accent mb-3">
                  Not exactly what you need?
                </p>
                <h3 className="font-heading font-bold text-2xl md:text-3xl text-white tracking-tight leading-tight">
                  Every dimension is adjustable.
                </h3>
                <p className="mt-2.5 text-sm text-steel-300/90 max-w-lg leading-relaxed">
                  Different length, thread, grade, or coating — send us your drawing and we&apos;ll manufacture to your exact spec. PPAP Level 3 available.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-[10.5px] font-bold uppercase tracking-wider transition-colors"
                  >
                    Send Drawing
                    <ArrowIcon />
                  </Link>
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-btn bg-white/[0.06] border border-white/20 hover:border-accent hover:text-accent text-white font-mono text-[10.5px] font-bold uppercase tracking-wider transition-colors"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    WhatsApp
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
                    FIG. CUSTOM
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </section>
      </Container>

      {/* ═════════════════════════════════════════
          6. STICKY MOBILE ACTION BAR
          ═════════════════════════════════════════ */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-steel-300 shadow-2xl shadow-navy-900/20">
        <div className="px-3 py-2.5 flex items-center gap-2">
          <div className="min-w-0 flex-1">
            <div className="font-mono text-[9px] uppercase tracking-wider text-steel-500 truncate">
              {variant.code} · {selectedGrade}
            </div>
            <div className="font-heading font-semibold text-xs text-navy-900 truncate">
              {variant.name}
            </div>
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enquire on WhatsApp"
            className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-md shadow-[#25D366]/40 active:scale-95 transition-transform"
          >
            <WhatsAppIcon className="w-4 h-4" />
          </a>
          <Link
            href={quoteHref}
            className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-[10.5px] font-bold uppercase tracking-wider shrink-0"
          >
            Quote
            <ArrowIcon className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Spacer for mobile sticky bar */}
      <div className="lg:hidden h-16" aria-hidden="true" />
    </div>
  );
}