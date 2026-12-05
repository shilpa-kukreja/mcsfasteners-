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

function ZapIcon({ className = 'w-5 h-5' }) {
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

function TruckIcon({ className = 'w-5 h-5' }) {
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
      <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
      <path d="M15 18H9" />
      <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
      <circle cx="17" cy="18" r="2" />
      <circle cx="7" cy="18" r="2" />
    </svg>
  );
}

function CogIcon({ className = 'w-5 h-5' }) {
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
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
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
  'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=80';

/* ── Section 2 Data: 4 Core Industry Verticals ──────────────── */
const SECTORS = [
  {
    id: 'automotive',
    code: 'SEC 01 · OEM & TIER-1',
    name: 'Automotive & Mobility',
    icon: FactoryIcon,
    image:
      'https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Automotive assembly line and robotic manufacturing floor',
    headline: 'High-Volume Fasteners & Assemblies for Automotive Lines',
    summary:
      'Engineered for high-speed assembly consistency, repeatable clamp force, and strict batch traceability across passenger, commercial, and Tier-1 automotive suppliers.',
    rfqLabel: 'Automotive Flange Bolts & Assemblies',
    highlights: [
      'Precision cold-forged flange bolts & rolled threads for high fatigue resistance',
      'Controlled heat treatment & in-house lab hardness verification',
      'Full lot-level metallurgical traceability for OEM & Tier-1 audits',
    ],
    typicalParts: ['Flange Bolts', 'Gear Assemblies', 'Custom CAD Specials'],
  },
  {
    id: 'ev',
    code: 'SEC 02 · NEXT-GEN DRIVETRAIN',
    name: 'Electric Vehicles (EV)',
    icon: ZapIcon,
    image:
      'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Electric vehicle drivetrain and battery engineering architecture',
    headline: 'Precision Components for EV Subsystems & Enclosures',
    summary:
      'Supporting electric mobility platforms with tight dimensional tolerances, clean cold-formed profiles, and reliable batch-to-batch uniformity.',
    rfqLabel: 'EV Subsystem Fasteners & Custom Parts',
    highlights: [
      'Tight dimensional control on custom-drawn and cold-headed profiles',
      'Consistent thread engagement for automated assembly tooling',
      'Rapid sample & custom CAD special development from print',
    ],
    typicalParts: ['Custom CAD Specials', 'Precision Bolts', 'Threaded Fasteners'],
  },
  {
    id: 'heavy',
    code: 'SEC 03 · HEAVY & OFF-HIGHWAY',
    name: 'Heavy Vehicles & Off-Highway',
    icon: TruckIcon,
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Heavy duty industrial earthmoving and commercial vehicle machinery',
    headline: 'Rugged Fasteners & Gear Parts for High-Load Duty',
    summary:
      'Built to withstand vibration, shock loads, and demanding operating cycles in heavy commercial vehicles, construction, and off-highway equipment.',
    rfqLabel: 'Heavy-Duty Fasteners & Gear Assemblies',
    highlights: [
      'Continuous grain flow from multi-stage cold-forging & thread rolling',
      'In-house quality lab checks for strength, hardness & lot integrity',
      'High-volume supply backed by dual facilities in Haryana',
    ],
    typicalParts: ['Heavy Flange Bolts', 'Gear Assemblies', 'Structural Fasteners'],
  },
  {
    id: 'industrial',
    code: 'SEC 04 · INDUSTRIAL MACHINERY',
    name: 'Industrial Machinery & OEMs',
    icon: CogIcon,
    image:
      'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Precision steel gears, shafts, and industrial metal fasteners',
    headline: 'Custom Specials & Standard Lines for Capital Equipment',
    summary:
      'From capital machinery builders to industrial equipment OEMs, we deliver standard fastener lines and custom cold-forged specials made to exact drawings.',
    rfqLabel: 'Industrial Machinery Fasteners & Specials',
    highlights: [
      '10 core product categories plus custom parts built from customer CAD',
      'In-house inspection & batch traceability from raw wire to dispatch',
      'Flexible scaling from prototype/PPAP lots to recurring volume runs',
    ],
    typicalParts: ['10 Core Product Lines', 'Gear Assemblies', 'Custom Specials'],
  },
];

/* ── Section 3 Data: Specific Subsystem & Assembly Applications ── */
const SUBSYSTEM_APPLICATIONS = [
  {
    id: 'powertrain',
    category: 'Powertrain & Gears',
    code: 'SYS 01 · DRIVETRAIN & TRANSMISSION',
    title: 'Powertrain & Gear Assemblies',
    icon: CogIcon,
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Precision machined steel transmission gears and drivetrain components',
    description:
      'Precision gear assemblies, shafts, and high-tensile fasteners engineered for torque transfer, wear endurance, and tight concentricity inside transmissions and drivetrains.',
    rfqLabel: 'Powertrain & Gear Assemblies',
    specs: ['Cold-Forged & Machined', 'Heat-Treated Core', '100% Lot Traceable'],
  },
  {
    id: 'chassis',
    category: 'Chassis & Frame',
    code: 'SYS 02 · STRUCTURAL & SUSPENSION',
    title: 'Chassis, Frame & Structural Joints',
    icon: TruckIcon,
    image:
      'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Automotive chassis suspension and high-strength bolted joints',
    description:
      'High-clamp-load hexagon and flange bolts with rolled threads designed to resist dynamic road shock, shear loads, and continuous structural vibration.',
    rfqLabel: 'Chassis Flange Bolts & Structural Fasteners',
    specs: ['BIS IS 1367 Compliant', 'Rolled Thread Profile', 'IS 7887 Zinc Finish'],
  },
  {
    id: 'ev-battery',
    category: 'EV & Electronics',
    code: 'SYS 03 · BATTERY PACK & E-DRIVE',
    title: 'EV Battery Enclosures & E-Drive Mounts',
    icon: ZapIcon,
    image:
      'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Modern electric vehicle chassis and battery enclosure assembly',
    description:
      'Dimensionally repeatable cold-headed bolts, studs, and mounting hardware built for automated torque drivers in EV battery trays and electric motor housings.',
    rfqLabel: 'EV Battery Enclosure & E-Drive Fasteners',
    specs: ['Tight Tolerance Control', 'Automated Line Ready', 'PPAP Documentation'],
  },
  {
    id: 'custom-cad',
    category: 'Custom CAD Parts',
    code: 'SYS 04 · BUILT-TO-PRINT SPECIALS',
    title: 'Custom Cold-Forged CAD Specials',
    icon: LayersIcon,
    image:
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Engineering CAD blueprint inspection and precision metal parts',
    description:
      'Non-standard multi-diameter pins, stepped bolts, and application-specific fasteners developed directly from customer 2D/3D drawings with in-house tooling.',
    rfqLabel: 'Custom Built-to-Print CAD Fasteners',
    specs: ['2D / 3D Print Execution', 'In-House Lab Tested', 'Sample to Mass Run'],
  },
];

const SECTOR_MATRIX = [
  {
    sector: 'Automotive & Tier-1',
    criticalNeed: 'Repeatability, thread accuracy & lot traceability',
    processFocus: 'Cold-forging, thread rolling & heat treatment',
    labSupport: 'IATF 16949:2016 & full batch traceability',
  },
  {
    sector: 'Electric Vehicles (EV)',
    criticalNeed: 'Tight tolerances & custom drawing execution',
    processFocus: 'Custom CAD forming & precision threading',
    labSupport: 'Dimensional verification & sample/PPAP readiness',
  },
  {
    sector: 'Heavy & Off-Highway',
    criticalNeed: 'High-load endurance & vibration resistance',
    processFocus: 'Continuous grain-flow forging & heat treat',
    labSupport: 'Hardness & mechanical lot verification',
  },
  {
    sector: 'Industrial Machinery',
    criticalNeed: 'Versatile SKU range & custom specials',
    processFocus: '10 core lines + built-to-print specials',
    labSupport: 'End-to-end raw coil to dispatch lot tracking',
  },
];

export default function IndustriesPageView() {
  const [spotlightId, setSpotlightId] = useState('automotive');
  const [selectedSystemFilter, setSelectedSystemFilter] = useState('all');

  const spotlightSector =
    SECTORS.find((s) => s.id === spotlightId) || SECTORS[0];
  const SpotlightIcon = spotlightSector.icon;

  const visibleSystems = useMemo(() => {
    if (selectedSystemFilter === 'all') return SUBSYSTEM_APPLICATIONS;
    return SUBSYSTEM_APPLICATIONS.filter((s) => s.id === selectedSystemFilter);
  }, [selectedSystemFilter]);

  return (
    <div className="bg-steel-50 min-h-screen">
      {/* ── 1. ARCHITECTURAL DARK-NAVY HERO WITH UNSPLASH VISUAL ─── */}
      <section className="relative bg-navy-900 text-white border-b border-white/10 overflow-hidden">
        <img
          src={HERO_IMAGE}
          alt="Precision industrial manufacturing engineering floor"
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
            <span className="text-accent font-bold">Industries Served</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.08] border border-white/15 font-mono text-[10px] uppercase tracking-[0.2em] text-accent mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span>OEM &amp; Industrial Sectors · Cold-Forged Solutions</span>
              </div> */}

              <h1 className="font-heading font-bold text-3xl sm:text-5xl lg:text-[3.35rem] text-white tracking-tight leading-[1.04]">
                Precision Fasteners &amp; Assemblies Across Critical Industries
              </h1>

              <p className="mt-4 text-sm sm:text-base text-steel-200 max-w-2xl leading-relaxed">
                MCS Fasteners India Ltd supports automotive OEMs, EV innovators, heavy equipment builders, and industrial manufacturers with cold-forged fasteners, gear assemblies, custom CAD specials, and full metallurgical traceability.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Discuss Sector RFQ</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-btn bg-white/[0.08] hover:bg-white/[0.16] border border-white/15 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Explore Product Catalog</span>
                </Link>
              </div>
            </div>

            {/* Visual Preview Mosaic + Stats */}
            <div className="lg:col-span-5 space-y-3">
              <div className="grid grid-cols-4 gap-2">
                {SECTORS.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setSpotlightId(sec.id)}
                    className={`group relative h-20 rounded-xl overflow-hidden border transition-all cursor-pointer ${
                      spotlightId === sec.id
                        ? 'border-accent ring-2 ring-accent/50'
                        : 'border-white/15 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={sec.image}
                      alt={sec.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
                    <span className="absolute bottom-1.5 left-1.5 right-1.5 font-mono text-[8.5px] font-bold uppercase tracking-wider text-white truncate">
                      {sec.name.split(' ')[0]}
                    </span>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 font-mono">
                <div className="rounded-xl bg-navy-950/75 backdrop-blur-xs border border-white/10 p-3.5">
                  <span className="block text-[9px] uppercase tracking-widest text-steel-300/65">
                    CORE VERTICALS
                  </span>
                  <span className="mt-0.5 block text-lg font-bold text-accent">
                    04+ SECTORS
                  </span>
                </div>
                <div className="rounded-xl bg-navy-950/75 backdrop-blur-xs border border-white/10 p-3.5">
                  <span className="block text-[9px] uppercase tracking-widest text-steel-300/65">
                    PRODUCT SCOPE
                  </span>
                  <span className="mt-0.5 block text-lg font-bold text-white">
                    10 LINES + CAD
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 2. INTERACTIVE INDUSTRY VERTICAL EXPLORER ────────────── */}
      <section className="py-12 md:py-12">
        <Container>
          <div className="rounded-[24px] bg-white border border-steel-300/90 p-6 sm:p-10 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-steel-300/70">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                  01 · Industry Verticals
                </span>
                <h2 className="mt-1 font-heading font-bold text-2xl sm:text-3xl text-navy-900 tracking-tight">
                  Tailored Engineering for Every Operating Environment
                </h2>
              </div>
              {/* <p className="text-xs sm:text-sm text-steel-600 max-w-md">
                Select an industry sector below to explore how our cold-forged fasteners and assemblies support OEM production lines.
              </p> */}
            </div>

            <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
              {SECTORS.map((sec) => {
                const active = sec.id === spotlightSector.id;
                const SecIcon = sec.icon;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setSpotlightId(sec.id)}
                    className={`text-left rounded-xl p-4 border transition-all cursor-pointer ${
                      active
                        ? 'bg-navy-900 text-white border-accent shadow-md'
                        : 'bg-steel-50 text-navy-900 border-steel-300/80 hover:border-accent'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[9px] font-bold uppercase tracking-widest ${
                          active ? 'text-accent' : 'text-steel-500'
                        }`}
                      >
                        {sec.code}
                      </span>
                      <SecIcon
                        className={`w-4 h-4 ${
                          active ? 'text-accent' : 'text-navy-900/70'
                        }`}
                      />
                    </div>
                    <span className="mt-2 block font-heading font-bold text-sm sm:text-base">
                      {sec.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl bg-navy-900 text-white overflow-hidden border border-white/10 grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[320px]">
                <img
                  src={spotlightSector.image}
                  alt={spotlightSector.imageAlt}
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(11,31,51,0.92) 10%, rgba(11,31,51,0.25) 65%, transparent 100%)',
                  }}
                />
                {/* <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5">
                  {spotlightSector.typicalParts.map((part) => (
                    <span
                      key={part}
                      className="px-2.5 py-1 rounded-md bg-navy-950/85 backdrop-blur-xs border border-white/15 font-mono text-[10px] font-semibold text-white"
                    >
                      {part}
                    </span>
                  ))}
                </div> */}
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-accent text-white font-mono text-[9.5px] font-bold uppercase tracking-widest mb-3">
                    <SpotlightIcon className="w-3.5 h-3.5" />
                    <span>{spotlightSector.name}</span>
                  </div>
                  <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">
                    {spotlightSector.headline}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-steel-300/90 leading-relaxed">
                    {spotlightSector.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-xs sm:text-sm text-steel-200">
                    {spotlightSector.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded bg-accent text-white flex items-center justify-center shrink-0 mt-0.5">
                          <CheckIcon className="w-2.5 h-2.5" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/contact?items=${encodeURIComponent(
                      spotlightSector.rfqLabel
                    )}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-[10.5px] font-bold uppercase tracking-wider transition-colors"
                  >
                    <span>Request Quote for {spotlightSector.name}</span>
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/products"
                    className="font-mono text-[10px] font-bold uppercase tracking-wider text-steel-300 hover:text-white transition-colors"
                  >
                    Browse Catalog →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 3. SUBSYSTEM & ASSEMBLY APPLICATIONS (DISTINCT FROM SECTORS) ── */}
      <section className="pb-12 md:pb-12">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                02 · Where Our Components Go
              </span>
              <h2 className="mt-1 font-heading font-bold text-2xl sm:text-3xl text-navy-900 tracking-tight">
                Critical Vehicle &amp; Machine Subsystems
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedSystemFilter('all')}
                className={`px-3.5 py-2 rounded-btn font-mono text-[10px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                  selectedSystemFilter === 'all'
                    ? 'bg-navy-900 text-white border-navy-900'
                    : 'bg-white text-navy-900 border-steel-300 hover:border-accent'
                }`}
              >
                All Subsystems ({SUBSYSTEM_APPLICATIONS.length})
              </button>
              {SUBSYSTEM_APPLICATIONS.map((sys) => (
                <button
                  key={sys.id}
                  type="button"
                  onClick={() => setSelectedSystemFilter(sys.id)}
                  className={`px-3.5 py-2 rounded-btn font-mono text-[10px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                    selectedSystemFilter === sys.id
                      ? 'bg-navy-900 text-white border-navy-900'
                      : 'bg-white text-navy-900 border-steel-300 hover:border-accent'
                  }`}
                >
                  {sys.category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleSystems.map((sys) => {
              const Icon = sys.icon;
              return (
                <article
                  key={sys.id}
                  className="group rounded-[20px] bg-white border border-steel-300/90 hover:border-accent overflow-hidden flex flex-col justify-between transition-all shadow-xs hover:shadow-lg"
                >
                  <div>
                    <div className="relative h-52 sm:h-60 overflow-hidden bg-navy-900">
                      <img
                        src={sys.image}
                        alt={sys.imageAlt}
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
                          {sys.code}
                        </span>
                        <span className="w-9 h-9 rounded-lg bg-navy-900/90 border border-white/15 text-accent flex items-center justify-center">
                          <Icon className="w-4 h-4" />
                        </span>
                      </div> */}

                      <h3 className="absolute bottom-3.5 left-4 right-4 font-heading font-bold text-xl sm:text-2xl text-white">
                        {sys.title}
                      </h3>
                    </div>

                    <div className="p-6">
                      <p className="text-xs sm:text-sm text-steel-600 leading-relaxed">
                        {sys.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {sys.specs.map((spec) => (
                          <span
                            key={spec}
                            className="px-2.5 py-1 rounded bg-steel-50 border border-steel-300/80 font-mono text-[10px] font-medium text-navy-900"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-steel-50/70 border-t border-steel-200 flex items-center justify-between gap-3">
                    <Link
                      href={`/contact?items=${encodeURIComponent(sys.rfqLabel)}`}
                      className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-navy-900 hover:text-accent transition-colors"
                    >
                      <span>Quote Subsystem Parts</span>
                      <ArrowIcon className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/products"
                      className="font-mono text-[10px] font-bold uppercase tracking-wider text-steel-500 hover:text-accent transition-colors"
                    >
                      View SKUs →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── 4. SECTOR-TO-CAPABILITY MATRIX ───────────────────────── */}
      <section className="pb-12 md:pb-12">
        <Container>
          <div className="rounded-[24px] bg-white border border-steel-300/90 p-6 sm:p-10 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-steel-300/70">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                  03 · Engineering Matrix
                </span>
                <h2 className="mt-1 font-heading font-bold text-2xl sm:text-3xl text-navy-900 tracking-tight">
                  How Our Processes Match Each Sector
                </h2>
              </div>
              <Link
                href="/quality"
                className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-accent hover:underline"
              >
                <span>Explore Quality &amp; Lab</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-steel-300 font-mono text-[9.5px] uppercase tracking-widest text-steel-500">
                    <th className="py-2.5 pr-3">Industry Sector</th>
                    <th className="py-2.5 px-3">Primary Requirement</th>
                    <th className="py-2.5 px-3">Manufacturing Focus</th>
                    <th className="py-2.5 pl-3">Verification &amp; Traceability</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-steel-200 text-xs sm:text-sm">
                  {SECTOR_MATRIX.map((row) => (
                    <tr key={row.sector} className="align-top">
                      <td className="py-3.5 pr-3 font-heading font-bold text-navy-900 whitespace-nowrap">
                        {row.sector}
                      </td>
                      <td className="py-3.5 px-3 text-steel-600">
                        {row.criticalNeed}
                      </td>
                      <td className="py-3.5 px-3 text-navy-900 font-medium">
                        {row.processFocus}
                      </td>
                      <td className="py-3.5 pl-3 text-steel-700">
                        {row.labSupport}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}