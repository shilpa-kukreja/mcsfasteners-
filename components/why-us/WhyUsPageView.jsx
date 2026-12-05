'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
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

function ShieldIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

function LayersIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  );
}

function FactoryIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
      <path d="M17 18h1" />
      <path d="M12 18h1" />
      <path d="M7 18h1" />
    </svg>
  );
}

function BoltIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}

function MicroscopeIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 18h8" />
      <path d="M3 22h18" />
      <path d="M14 22a7 7 0 1 0 0-14h-1" />
      <path d="M9 14h2" />
      <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z" />
      <path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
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

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1600&q=80';

/* ── Section 2 Data: Strategic OEM Advantages ───────────────── */
const PILLARS = [
  {
    id: 'forging',
    code: 'ADV 01 · METALLURGY & FORMING',
    title: 'Multi-Stage Cold-Forging & Grain Flow',
    shortLabel: 'Cold-Forging',
    icon: LayersIcon,
    image:
      'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Precision cold-forged steel fasteners, gears, and machined components',
    headline: 'Continuous Grain Flow for Superior Fatigue & Clamp Strength',
    description:
      'Cold-forming shapes wire at room temperature while preserving uninterrupted metal grain flow along heads, flanges, and shanks—delivering higher tensile/fatigue resilience and lower material waste than cut-from-bar parts.',
    bullets: [
      'Unbroken grain contours following fastener head & flange geometry',
      'Precision thread rolling for smooth engagement and high shear resistance',
      'Consistent repeatability across high-volume OEM production runs',
    ],
    badge: '10 Core Lines + Custom CAD',
  },
  {
    id: 'plants',
    code: 'ADV 02 · NCR MANUFACTURING FOOTPRINT',
    title: 'Dual-Plant Resilience in Haryana (NCR)',
    shortLabel: 'Dual Plants',
    icon: FactoryIcon,
    image:
      'https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Industrial manufacturing facility and automated production line',
    headline: 'Two Strategic Facilities for Reliable OEM Supply Continuity',
    description:
      'Operating across IMT Manesar and MET Badli (Jhajjar) gives OEMs dedicated capacity, supply redundancy, and streamlined logistics across North India’s automotive and industrial belt.',
    bullets: [
      'IMT Manesar & MET Badli industrial hubs in Haryana',
      'Capacity planning for both prototype/PPAP batches and recurring volume',
      'Responsive engineering coordination from sample to full-scale dispatch',
    ],
    badge: 'IMT Manesar & MET Badli',
  },
  {
    id: 'quality',
    code: 'ADV 03 · LAB & TRACEABILITY',
    title: 'In-House Lab & Full Lot Traceability',
    shortLabel: 'Quality & Lab',
    icon: ShieldIcon,
    image:
      'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Precision engineering inspection and quality control testing',
    headline: 'Verified Quality From Raw Wire Lot to Final Dispatch',
    description:
      'Every batch moves through structured inspection gates and in-house quality control checks, keeping raw material heat/lot identity traceable through forging, heat treatment, and shipment.',
    bullets: [
      'Incoming raw material verification & lot segregation',
      'In-process dimensional, thread & hardness checks',
      'Traceable batch records aligned with IATF 16949 & BIS standards',
    ],
    badge: 'IATF 16949 & BIS Certified',
  },
  {
    id: 'custom',
    code: 'ADV 04 · BUILT-TO-PRINT SPEED',
    title: 'Custom CAD Specials & Agile Execution',
    shortLabel: 'Custom CAD',
    icon: BoltIcon,
    image:
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Engineering technical drawing review and custom part tooling',
    headline: 'From Your 2D/3D Drawing to Production-Ready Parts',
    description:
      'Need a non-standard shoulder bolt, stepped pin, or specialized assembly? We work directly from customer drawings and technical specifications to engineer practical, repeatable tooling.',
    bullets: [
      'Direct collaboration on custom CAD prints and non-standard profiles',
      'Practical manufacturability & cost-conscious forming design',
      'Smooth transition from sample approval to recurring blanket orders',
    ],
    badge: '2D / 3D Print to Production',
  },
];

/* ── Section 3 Data: Shop-Floor & Infrastructure Proof (Distinct!) ── */
const INFRASTRUCTURE_PROOF = [
  {
    id: 'forming-lines',
    tag: 'Forming Lines',
    code: 'INFRA 01 · COLD HEADING & THREADING',
    title: 'Multi-Station Cold-Header & Thread-Rolling Lines',
    icon: LayersIcon,
    image:
      'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Heavy precision metal forming machinery in industrial workshop',
    summary:
      'High-speed multi-blow cold-heading stations paired with precision thread rollers produce complex flange bolts, stepped pins, and gear blanks with tight dimensional repeatability.',
    metrics: ['High-Speed Cold Forming', 'Rolled Thread Accuracy', 'Low Scrap Yield'],
    ctaHref: '/products',
    ctaText: 'View Forged Products',
  },
  {
    id: 'heat-finish',
    tag: 'Heat & Coating',
    code: 'INFRA 02 · METALLURGICAL & SURFACE FINISH',
    title: 'Controlled Heat Treatment & IS 7887 Surface Finishing',
    icon: BoltIcon,
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Heat treated steel fasteners and precision gears',
    summary:
      'Uniform hardening and tempering deliver core strength across structural and powertrain grades, backed by BIS IS 7887 compliant electroplated zinc & protective finishes.',
    metrics: ['Uniform Core Hardness', 'BIS IS 7887 Coating', 'Corrosion Protection'],
    ctaHref: '/quality',
    ctaText: 'Inspect BIS Standards',
  },
  {
    id: 'metrology-lab',
    tag: 'Testing Lab',
    code: 'INFRA 03 · IN-HOUSE METROLOGY & QA LAB',
    title: 'Dedicated Hardness, Gauge & PPAP Verification Lab',
    icon: MicroscopeIcon,
    image:
      'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Engineer conducting precision measurement and quality inspection',
    summary:
      'Equipped with calibrated hardness testers, Go / No-Go thread gauges, and precision dimensional metrology so every lot is validated before dispatch—zero external lab delays.',
    metrics: ['IATF 16949:2016 QMS', 'BIS IS 1367 Licensed', 'Full Lot Traceability'],
    ctaHref: '/quality',
    ctaText: 'Preview Quality PDFs',
  },
  {
    id: 'ncr-logistics',
    tag: 'Dual Plants',
    code: 'INFRA 04 · MANESAR & MET BADLI OPERATIONS',
    title: 'Dual-Site Haryana Plants & Scheduled OEM Dispatch',
    icon: FactoryIcon,
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Industrial warehouse and organized OEM pallet dispatch logistics',
    summary:
      'Strategically positioned in IMT Manesar and MET Badli (Jhajjar) with lot-labeled packaging and scheduled delivery alignment for North India’s automotive & industrial OEMs.',
    metrics: ['IMT Manesar Hub', 'MET Badli (Jhajjar)', 'Lot-Tagged Packaging'],
    ctaHref: '/contact',
    ctaText: 'Schedule Plant / RFQ Call',
  },
];

const COMPARISON_ROWS = [
  {
    dimension: 'Component Forming',
    typical: 'Generic off-the-shelf or cut-from-bar trade items',
    mcs: 'Cold-forged fasteners, gear assemblies & built-to-print CAD specials',
  },
  {
    dimension: 'Quality & Traceability',
    typical: 'Fragmented supplier chain with limited batch visibility',
    mcs: 'In-house QC lab checks, IATF 16949 & BIS certifications, full lot traceability',
  },
  {
    dimension: 'Plant & Supply Footprint',
    typical: 'Single-point bottleneck risk during peak demand',
    mcs: 'Dual Haryana facilities (IMT Manesar & MET Badli) for OEM continuity',
  },
  {
    dimension: 'OEM Responsiveness',
    typical: 'Slow catalog-only ordering without drawing support',
    mcs: 'Direct RFQ support for standard SKUs, custom prints & PPAP/sample runs',
  },
];

const JOURNEY_STEPS = [
  {
    num: '01',
    title: 'Share Specs or CAD',
    desc: 'Send part numbers, thread/grade specs, or custom 2D/3D drawings via RFQ.',
  },
  {
    num: '02',
    title: 'Engineering & Tooling',
    desc: 'We review forming feasibility, tolerances, finish, and batch requirements.',
  },
  {
    num: '03',
    title: 'Sample & Lab Check',
    desc: 'Prototype/sample parts undergo dimensional and quality lab verification.',
  },
  {
    num: '04',
    title: 'Traceable OEM Dispatch',
    desc: 'Recurring production runs ship with lot-linked quality accountability.',
  },
];

export default function WhyUsPageView() {
  const [activeId, setActiveId] = useState('forging');
  const [infraFilter, setInfraFilter] = useState('all');

  const activePillar = PILLARS.find((p) => p.id === activeId) || PILLARS[0];
  const ActiveIcon = activePillar.icon;

  const visibleInfra = useMemo(() => {
    if (infraFilter === 'all') return INFRASTRUCTURE_PROOF;
    return INFRASTRUCTURE_PROOF.filter((item) => item.id === infraFilter);
  }, [infraFilter]);

  return (
    <div className="bg-steel-50 min-h-screen">
      {/* ── 1. HERO WITH UNSPLASH VISUAL & ADVANTAGE STRIP ──────── */}
      <section className="relative bg-navy-900 text-white border-b border-white/10 overflow-hidden">
        <img
          src={HERO_IMAGE}
          alt="Precision industrial engineering and manufacturing floor"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(11,31,51,0.96) 35%, rgba(11,31,51,0.78) 70%, rgba(242,107,33,0.28) 100%)',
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
            <span className="text-accent font-bold">Why MCS Fasteners</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.08] border border-white/15 font-mono text-[10px] uppercase tracking-[0.2em] text-accent mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span>Engineering Heritage Since 1993 · OEM Supply Partner</span>
              </div> */}

              <h1 className="font-heading font-bold text-3xl sm:text-5xl lg:text-[3.35rem] text-white tracking-tight leading-[1.04]">
                Why Leading OEMs Choose MCS Fasteners India Ltd
              </h1>

              <p className="mt-4 text-sm sm:text-base text-steel-200 max-w-2xl leading-relaxed">
                Three-plus decades of manufacturing discipline, cold-forged grain integrity, in-house quality control, and dual-plant NCR operations built for demanding automotive and industrial supply chains.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Request a Quote (RFQ)</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/quality"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-btn bg-white/[0.08] hover:bg-white/[0.16] border border-white/15 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Inspect Quality &amp; Certificates</span>
                </Link>
              </div>
            </div>

            {/* Visual Photo Strip + Key Highlights */}
            <div className="lg:col-span-5 space-y-3">
              <div className="grid grid-cols-4 gap-2">
                {PILLARS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveId(p.id)}
                    className={`group relative h-20 rounded-xl overflow-hidden border transition-all cursor-pointer ${
                      activeId === p.id
                        ? 'border-accent ring-2 ring-accent/50'
                        : 'border-white/15 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
                    <span className="absolute bottom-1.5 left-1.5 right-1.5 font-mono text-[8.5px] font-bold uppercase tracking-wider text-white truncate">
                      {p.shortLabel}
                    </span>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 font-mono">
                <div className="rounded-xl bg-navy-950/75 backdrop-blur-xs border border-white/10 p-3.5">
                  <span className="block text-[9px] uppercase tracking-widest text-steel-300/65">
                    ESTABLISHED
                  </span>
                  <span className="mt-0.5 block text-lg font-bold text-accent">
                    SEPT 1993
                  </span>
                </div>
                <div className="rounded-xl bg-navy-950/75 backdrop-blur-xs border border-white/10 p-3.5">
                  <span className="block text-[9px] uppercase tracking-widest text-steel-300/65">
                    NCR PLANTS
                  </span>
                  <span className="mt-0.5 block text-lg font-bold text-white">
                    02 FACILITIES
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 2. INTERACTIVE CORE ADVANTAGE SPOTLIGHT (STRATEGIC WHY) ── */}
      <section className="py-12 md:py-12">
        <Container>
          <div className="rounded-[24px] bg-white border border-steel-300/90 p-6 sm:p-10 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-steel-300/70">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                  01 · Strategic Advantage
                </span>
                <h2 className="mt-1 font-heading font-bold text-2xl sm:text-3xl text-navy-900 tracking-tight">
                  Why Partner With MCS Over Commodity Vendors
                </h2>
              </div>
              {/* <p className="text-xs sm:text-sm text-steel-600 max-w-md">
                Click any pillar below to see the core engineering and supply-chain benefits your procurement team gains.
              </p> */}
            </div>

            <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
              {PILLARS.map((p) => {
                const selected = p.id === activePillar.id;
                const Icon = p.icon;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveId(p.id)}
                    className={`text-left rounded-xl p-4 border transition-all cursor-pointer ${
                      selected
                        ? 'bg-navy-900 text-white border-accent shadow-md'
                        : 'bg-steel-50 text-navy-900 border-steel-300/80 hover:border-accent'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[9px] font-bold uppercase tracking-widest ${
                          selected ? 'text-accent' : 'text-steel-500'
                        }`}
                      >
                        {p.code}
                      </span>
                      <Icon
                        className={`w-4 h-4 ${
                          selected ? 'text-accent' : 'text-navy-900/70'
                        }`}
                      />
                    </div>
                    <span className="mt-2 block font-heading font-bold text-sm sm:text-base">
                      {p.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl bg-navy-900 text-white overflow-hidden border border-white/10 grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[320px]">
                <img
                  src={activePillar.image}
                  alt={activePillar.imageAlt}
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(11,31,51,0.92) 10%, rgba(11,31,51,0.22) 65%, transparent 100%)',
                  }}
                />
                {/* <span className="absolute bottom-4 left-4 px-3 py-1 rounded-md bg-navy-950/85 backdrop-blur-xs border border-white/15 font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
                  {activePillar.badge}
                </span> */}
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-accent text-white font-mono text-[9.5px] font-bold uppercase tracking-widest mb-3">
                    <ActiveIcon className="w-3.5 h-3.5" />
                    <span>{activePillar.shortLabel}</span>
                  </div>
                  <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">
                    {activePillar.headline}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-steel-300/90 leading-relaxed">
                    {activePillar.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-xs sm:text-sm text-steel-200">
                    {activePillar.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded bg-accent text-white flex items-center justify-center shrink-0 mt-0.5">
                          <CheckIcon className="w-2.5 h-2.5" />
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-[10.5px] font-bold uppercase tracking-wider transition-colors"
                  >
                    <span>Start an RFQ</span>
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/products"
                    className="font-mono text-[10px] font-bold uppercase tracking-wider text-steel-300 hover:text-white transition-colors"
                  >
                    Explore Products →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 3. SHOP-FLOOR & INFRASTRUCTURE PROOF (DISTINCT FROM ADVANTAGES) ── */}
      <section className="pb-12 md:pb-12">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                02 · Shop-Floor &amp; Facility Proof
              </span>
              <h2 className="mt-1 font-heading font-bold text-2xl sm:text-3xl text-navy-900 tracking-tight">
                Inside Our Production &amp; Testing Infrastructure
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setInfraFilter('all')}
                className={`px-3.5 py-2 rounded-btn font-mono text-[10px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                  infraFilter === 'all'
                    ? 'bg-navy-900 text-white border-navy-900'
                    : 'bg-white text-navy-900 border-steel-300 hover:border-accent'
                }`}
              >
                All Facilities ({INFRASTRUCTURE_PROOF.length})
              </button>
              {INFRASTRUCTURE_PROOF.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setInfraFilter(item.id)}
                  className={`px-3.5 py-2 rounded-btn font-mono text-[10px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                    infraFilter === item.id
                      ? 'bg-navy-900 text-white border-navy-900'
                      : 'bg-white text-navy-900 border-steel-300 hover:border-accent'
                  }`}
                >
                  {item.tag}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleInfra.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.id}
                  className="group rounded-[20px] bg-white border border-steel-300/90 hover:border-accent overflow-hidden flex flex-col justify-between transition-all shadow-xs hover:shadow-lg"
                >
                  <div>
                    <div className="relative h-52 sm:h-56 overflow-hidden bg-navy-900">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(to top, rgba(11,31,51,0.9) 8%, rgba(11,31,51,0.22) 60%, transparent 100%)',
                        }}
                      />
                      {/* <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded bg-navy-950/85 backdrop-blur-xs border border-white/15 font-mono text-[9.5px] font-bold uppercase tracking-widest text-accent">
                          {item.code}
                        </span>
                        <span className="w-9 h-9 rounded-lg bg-navy-900/90 border border-white/15 text-accent flex items-center justify-center">
                          <Icon className="w-4 h-4" />
                        </span>
                      </div> */}
                      <h3 className="absolute bottom-3.5 left-4 right-4 font-heading font-bold text-xl text-white">
                        {item.title}
                      </h3>
                    </div>

                    <div className="p-6">
                      <p className="text-xs sm:text-sm text-steel-600 leading-relaxed">
                        {item.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.metrics.map((metric) => (
                          <span
                            key={metric}
                            className="px-2.5 py-1 rounded bg-steel-50 border border-steel-300/80 font-mono text-[10px] font-medium text-navy-900"
                          >
                            {metric}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-steel-50/70 border-t border-steel-200 flex items-center justify-between">
                    <Link
                      href={item.ctaHref}
                      className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-navy-900 hover:text-accent transition-colors"
                    >
                      <span>{item.ctaText}</span>
                      <ArrowIcon className="w-3.5 h-3.5" />
                    </Link>
                    <span className="font-mono text-[9.5px] uppercase tracking-wider text-steel-400">
                      MCS Standard
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── 4. OEM COMPARISON TABLE & 4-STEP PARTNERSHIP FLOW ──── */}
      <section className="pb-12 ">
        <Container className="space-y-8">
          <div className="rounded-[24px] bg-white border border-steel-300/90 p-6 sm:p-10 shadow-sm">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
              03 · Direct Comparison
            </span>
            <h2 className="mt-1 font-heading font-bold text-2xl sm:text-3xl text-navy-900 tracking-tight">
              Why OEMs Partner With MCS Fasteners
            </h2>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-steel-300 font-mono text-[9.5px] uppercase tracking-widest text-steel-500">
                    <th className="py-2.5 pr-3">Factor</th>
                    <th className="py-2.5 px-3">Conventional / Ad-Hoc Sourcing</th>
                    <th className="py-2.5 pl-3 text-accent">MCS Fasteners India Ltd</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-steel-200 text-xs sm:text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.dimension} className="align-top">
                      <td className="py-3.5 pr-3 font-heading font-bold text-navy-900 whitespace-nowrap">
                        {row.dimension}
                      </td>
                      <td className="py-3.5 px-3 text-steel-500">{row.typical}</td>
                      <td className="py-3.5 pl-3 text-navy-900 font-semibold">
                        {row.mcs}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-[24px] bg-navy-900 text-white p-6 sm:p-10 border border-white/10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/10">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                  04 · How We Work Together
                </span>
                <h2 className="mt-1 font-heading font-bold text-2xl sm:text-3xl text-white tracking-tight">
                  Simple Four-Step OEM Onboarding
                </h2>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>Submit Your RFQ Now</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {JOURNEY_STEPS.map((st) => (
                <div
                  key={st.num}
                  className="rounded-xl bg-white/[0.05] border border-white/10 p-5"
                >
                  <span className="font-mono text-xs font-bold text-accent">
                    STEP {st.num}
                  </span>
                  <h3 className="mt-1.5 font-heading font-bold text-base text-white">
                    {st.title}
                  </h3>
                  <p className="mt-2 text-xs text-steel-300/90 leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}