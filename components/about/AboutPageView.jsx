'use client';

import { useState } from 'react';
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

function PinIcon({ className = 'w-4 h-4' }) {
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
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function CheckIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

const MILESTONES = [
  {
    year: '1993',
    tag: 'FOUNDATION',
    title: 'Founded by R.S. Chaudhary on September 12, 1993',
    detail:
      'Established with a clear engineering mandate: build dependable, high-integrity fasteners backed by disciplined shop-floor craftsmanship and long-term OEM partnerships.',
  },
  {
    year: 'FORGING & ROLLING',
    tag: 'PROCESS CORE',
    title: 'Multi-Stage Cold-Forging, Thread-Rolling & Heat Treatment',
    detail:
      'Engineered continuous grain-flow cold-forming, precision thread rolling, and controlled heat-treatment workflows for high-tensile and critical industrial applications.',
  },
  {
    year: 'DUAL-PLANT NCR',
    tag: 'SCALED CAPACITY',
    title: 'Synchronized Operations in IMT Manesar & MET Badli (Jhajjar)',
    detail:
      'Expanded across two strategic Haryana industrial hubs—Plot 17, Sec 2A, IMT Manesar and Plot 16, Sec 7B, St 7, Model Economic Township, Badli, Jhajjar—for high-volume continuity.',
  },
  {
    year: '10 LINES & CUSTOM CAD',
    tag: 'OEM TODAY',
    title: 'Full Metallurgical Traceability Across 10 Core Product Lines',
    detail:
      'Delivering high-volume flange bolts, gear assemblies, and custom specials built to customer CAD drawings with in-house quality control labs.',
  },
];

const PILLARS = [
  {
    num: '01',
    icon: CogIcon,
    title: 'Cold-Forging & Thread Precision',
    desc: 'High-speed multi-station cold headers and precision thread rolling preserve continuous material grain flow for superior fatigue and tensile performance.',
  },
  {
    num: '02',
    icon: LayersIcon,
    title: '10 Core Lines + Custom CAD Specials',
    desc: 'From flange bolts and gear assemblies to custom cold-forged specials manufactured directly to your 2D/3D engineering drawings.',
  },
  {
    num: '03',
    icon: ShieldIcon,
    title: 'In-House Lab & Traceability',
    desc: 'Every production batch is supported by in-house quality control laboratories and full metallurgical traceability from raw wire to final dispatch.',
  },
];

const ENGINEERING_MATRIX = [
  {
    stage: 'Cold Forging',
    objective: 'Near-net-shape forming & continuous grain flow',
    verification: 'Die tooling inspection, dimensional & flow checks',
  },
  {
    stage: 'Thread Rolling',
    objective: 'High-strength rolled threads & pitch accuracy',
    verification: 'Go / No-Go thread gauges & profile verification',
  },
  {
    stage: 'Press & Machining',
    objective: 'Secondary press forming, trimming & precision CNC machining',
    verification: 'Dimensional inspection, CMM & drawing conformance',
  },
  {
    stage: 'Heat Treatment',
    objective: 'Controlled core hardness & mechanical strength',
    verification: 'Hardness testing & metallurgical lot validation',
  },
  {
    stage: 'Plating',
    objective: 'Corrosion-resistant zinc / HDG surface finish',
    verification: 'Coating thickness, salt-spray & adhesion tests',
  },
  {
    stage: 'Lab & Dispatch',
    objective: 'Zero-defect OEM release & full batch traceability',
    verification: 'In-house QC lab reports & heat-lot documentation',
  },
];

const OEM_COMMITMENTS = [
  'Founded September 12, 1993 by R.S. Chaudhary with 30+ years of domain focus',
  'Dual-plant resilience across IMT Manesar and Model Economic Township (MET), Jhajjar',
  '10 core product categories including flange bolts, gear assemblies & custom specials',
  'Built-to-print / custom CAD manufacturing tailored to OEM assembly lines',
  'In-house quality control labs with complete metallurgical traceability',
  'High-volume production discipline built for automotive & industrial OEMs',
];

const PLANTS = [
  {
    code: 'UNIT 01',
    name: 'IMT Manesar Facility',
    address: 'Plot 17, Sec 2A, IMT Manesar, HR 122005',
    focus: 'High-volume OEM fastener manufacturing, precision threading & rapid NCR OEM supply.',
  },
  {
    code: 'UNIT 02',
    name: 'MET Badli (Jhajjar) Facility',
    address: 'Plot 16, Sec 7B, St 7, Model Economic Township, Badli, Jhajjar, HR 124103',
    focus: 'Cold-forging, heat treatment & industrial scale-up in Haryana’s Model Economic Township.',
  },
];

export default function AboutPageView() {
  const [activeMilestone, setActiveMilestone] = useState(0);
  const current = MILESTONES[activeMilestone] || MILESTONES[0];

  return (
    <div style={{ contain: 'layout paint' }} className="bg-steel-50 min-h-screen">
      {/* ── 1. ARCHITECTURAL DARK-NAVY HERO ───────────────────────── */}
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
              'radial-gradient(ellipse 60% 85% at 88% 25%, rgba(242,107,33,0.24), transparent 70%)',
          }}
        />

        <Container className="relative z-10 py-12 md:py-14">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-steel-300/75 mb-4"
          >
            <Link href="/" className="hover:text-accent transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-accent font-bold">About Us</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 font-mono text-[10px] uppercase tracking-[0.2em] text-accent mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span>Founded Sept 12, 1993 by R.S. Chaudhary</span>
              </div> */}

              <h1 className="font-heading font-bold text-3xl sm:text-5xl lg:text-[3.35rem] text-white tracking-tight leading-[1.04]">
                Three Decades of Precision Cold-Forging &amp; OEM Trust
              </h1>

              <p className="mt-4 text-sm sm:text-base text-steel-300/90 max-w-2xl leading-relaxed">
                MCS Fasteners India Ltd engineers high-volume fasteners, flange bolts, gear assemblies, and custom CAD specials across two synchronized Haryana facilities—backed by in-house quality labs and complete metallurgical traceability.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Explore Product Catalog</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-btn bg-white/[0.07] hover:bg-white/[0.14] border border-white/15 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Request OEM Quote</span>
                </Link>
              </div>
            </div>

            {/* Key Heritage & Capacity Metrics */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-3 font-mono">
              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                <span className="block text-[9px] uppercase tracking-widest text-steel-300/65">
                  ESTABLISHED
                </span>
                <span className="mt-1 block text-xl font-bold text-accent">
                  1993
                </span>
                <span className="block text-[10px] text-steel-300/70 mt-0.5">
                  30+ Yrs Heritage
                </span>
              </div>

              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                <span className="block text-[9px] uppercase tracking-widest text-steel-300/65">
                  PLANTS
                </span>
                <span className="mt-1 block text-xl font-bold text-white">
                  02 UNITS
                </span>
                <span className="block text-[10px] text-emerald-300 mt-0.5">
                  Manesar &amp; MET Badli
                </span>
              </div>

              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                <span className="block text-[9px] uppercase tracking-widest text-steel-300/65">
                  PRODUCT LINES
                </span>
                <span className="mt-1 block text-xl font-bold text-white">
                  10 LINES
                </span>
                <span className="block text-[10px] text-steel-300/70 mt-0.5">
                  + Custom CAD Prints
                </span>
              </div>

              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                <span className="block text-[9px] uppercase tracking-widest text-steel-300/65">
                  VERIFICATION
                </span>
                <span className="mt-1 block text-sm sm:text-base font-bold text-accent">
                  IN-HOUSE LAB
                </span>
                <span className="block text-[10px] text-steel-300/70 mt-0.5">
                  Full Lot Traceability
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 2. INTERACTIVE HERITAGE & EVOLUTION TIMELINE ─────────── */}
      <section className="py-14 md:py-18">
        <Container>
          <div className="rounded-[24px] bg-white border border-steel-300/90 p-6 sm:p-10 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-steel-300/70">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                  Our Engineering Journey
                </span>
                <h2 className="mt-1 font-heading font-bold text-2xl sm:text-3xl text-navy-900 tracking-tight">
                  Built on Discipline, Cold-Forging &amp; Reliability
                </h2>
              </div>
              {/* <p className="text-xs sm:text-sm text-steel-600 max-w-md">
                Select a stage below to inspect how MCS Fasteners India Ltd scaled from its September 12, 1993 founding into a dual-plant OEM fastener partner.
              </p> */}
            </div>

            <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
              {MILESTONES.map((item, idx) => {
                const isSelected = idx === activeMilestone;
                return (
                  <button
                    key={item.year}
                    type="button"
                    onClick={() => setActiveMilestone(idx)}
                    className={`text-left rounded-xl p-4 border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-navy-900 text-white border-accent shadow-md'
                        : 'bg-steel-50 text-navy-900 border-steel-300/80 hover:border-accent'
                    }`}
                  >
                    <span
                      className={`block font-mono text-[9.5px] font-bold uppercase tracking-widest ${
                        isSelected ? 'text-accent' : 'text-steel-500'
                      }`}
                    >
                      {item.tag}
                    </span>
                    <span className="mt-1 block font-heading font-bold text-base sm:text-lg">
                      {item.year}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl bg-navy-900 text-white p-6 sm:p-8 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 55% 85% at 95% 20%, rgba(242,107,33,0.22), transparent 70%)',
                }}
              />
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-2xl">
                  <span className="inline-block px-2.5 py-0.5 rounded bg-accent text-white font-mono text-[9.5px] font-bold uppercase tracking-widest mb-2.5">
                    {current.tag} · {current.year}
                  </span>
                  <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">
                    {current.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-steel-300/90 leading-relaxed">
                    {current.detail}
                  </p>
                </div>

                <div className="shrink-0 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveMilestone((prev) =>
                        prev === 0 ? MILESTONES.length - 1 : prev - 1
                      )
                    }
                    className="px-3.5 py-2 rounded-btn bg-white/10 hover:bg-white/20 font-mono text-[10px] font-bold uppercase tracking-wider cursor-pointer"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveMilestone((prev) => (prev + 1) % MILESTONES.length)
                    }
                    className="px-3.5 py-2 rounded-btn bg-accent hover:bg-accent-hover font-mono text-[10px] font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 3. CORE MANUFACTURING PILLARS ────────────────────────── */}
      <section className="pb-14 md:pb-18">
        <Container>
          <div className="mb-6">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
              How We Manufacture
            </span>
            <h2 className="mt-1 font-heading font-bold text-2xl sm:text-3xl text-navy-900 tracking-tight">
              Precision Engineering From Wire to Final Dispatch
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.num}
                  className="rounded-[20px] bg-white border border-steel-300/90 hover:border-accent p-6 sm:p-7 flex flex-col justify-between transition-colors shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="w-11 h-11 rounded-xl bg-navy-900 text-accent flex items-center justify-center">
                        <Icon />
                      </span>
                      {/* <span className="font-mono text-xs font-bold text-steel-400">
                        {pillar.num}
                      </span> */}
                    </div>

                    <h3 className="font-heading font-bold text-lg text-navy-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-steel-600 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-steel-300/70">
                    <Link
                      href="/products"
                      className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-navy-900 hover:text-accent transition-colors"
                    >
                      <span>View Specs &amp; SKUs</span>
                      <ArrowIcon className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── 4. PROCESS & QUALITY TRACEABILITY MATRIX + OEM ADVANTAGE ── */}
      <section className="pb-14 md:pb-18">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Left 7 Cols: Process & Verification Table */}
            <div className="lg:col-span-7 rounded-[24px] bg-white border border-steel-300/90 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                  Shop-Floor Control Architecture
                </span>
                <h2 className="mt-1 font-heading font-bold text-2xl text-navy-900 tracking-tight">
                  Process Flow &amp; In-House Verification
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-steel-600">
                  Every stage combines cold-forging, thread-rolling, press &amp; machining, heat-treatment, and plating control with in-house quality labs and metallurgical traceability.
                </p>

                <div className="mt-5 overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-steel-300 font-mono text-[9.5px] uppercase tracking-widest text-steel-500">
                        <th className="py-2.5 pr-3">Process Stage</th>
                        <th className="py-2.5 px-3">Engineering Role</th>
                        <th className="py-2.5 pl-3">Lab &amp; Lot Check</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-steel-200 text-xs sm:text-sm">
                      {ENGINEERING_MATRIX.map((row) => (
                        <tr key={row.stage} className="align-top">
                          <td className="py-3.5 pr-3 font-heading font-bold text-navy-900 whitespace-nowrap">
                            {row.stage}
                          </td>
                          <td className="py-3.5 px-3 text-steel-600">
                            {row.objective}
                          </td>
                          <td className="py-3.5 pl-3 text-navy-900 font-medium">
                            {row.verification}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-steel-300/70 flex items-center justify-between gap-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-steel-500">
                  Flange Bolts · Gear Assemblies · Custom CAD
                </span>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-accent hover:underline"
                >
                  <span>Discuss Custom Specs</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right 5 Cols: Why OEMs Choose MCS */}
            <div className="lg:col-span-5 rounded-[24px] bg-white border border-steel-300/90 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                  OEM Partnership Standard
                </span>
                <h2 className="mt-1 font-heading font-bold text-2xl text-navy-900 tracking-tight">
                  Why Automotive &amp; Industrial OEMs Partner With Us
                </h2>

                <ul className="mt-5 space-y-3">
                  {OEM_COMMITMENTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-steel-700 leading-relaxed"
                    >
                      <span className="w-5 h-5 rounded-md bg-navy-900 text-accent flex items-center justify-center shrink-0 mt-0.5">
                        <CheckIcon className="w-3 h-3" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-steel-300/70">
                <Link
                  href="/products"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-btn bg-navy-900 hover:bg-accent text-white font-mono text-[11px] font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Explore All 10 Product Lines</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 5. DUAL-PLANT INFRASTRUCTURE & CTA BANNER ────────────── */}
      <section className="pb-16 md:pb-20">
        <Container>
          <div className="rounded-[24px] bg-navy-900 text-white border border-white/10 p-6 sm:p-10 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 60% 80% at 90% 25%, rgba(242,107,33,0.22), transparent 70%)',
              }}
            />

            <div className="relative z-10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
                <div className="max-w-2xl">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                    Haryana Industrial Corridor
                  </span>
                  <h2 className="mt-1 font-heading font-bold text-2xl sm:text-3xl text-white tracking-tight">
                    Two Synchronized Facilities Built for OEM Continuity
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-steel-300/90 leading-relaxed">
                    Whether you require high-volume flange bolts, gear assemblies, or custom cold-forged specials built to your CAD print, our plants operate with full lot traceability and in-house lab testing.
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
                >
                  <span>Start an OEM Enquiry</span>
                  <ArrowIcon className="w-4 h-4" />
                </Link>
              </div>

              <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5">
                {PLANTS.map((plant) => (
                  <div
                    key={plant.code}
                    className="rounded-2xl bg-white/[0.05] border border-white/10 p-5 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <span className="font-mono text-[9.5px] font-bold uppercase tracking-widest text-accent">
                        {plant.code}
                      </span>
                      <h3 className="mt-1 font-heading font-bold text-lg text-white">
                        {plant.name}
                      </h3>
                      <p className="mt-1.5 flex items-start gap-2 text-xs text-steel-300">
                        <PinIcon className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span>{plant.address}</span>
                      </p>
                      <p className="mt-2.5 text-xs text-steel-300/85 leading-relaxed">
                        {plant.focus}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 pt-2 border-t border-white/10 font-mono text-[10px] uppercase tracking-wider">
                      <Link
                        href="/contact"
                        className="text-accent hover:text-white transition-colors"
                      >
                        Directions &amp; Map →
                      </Link>
                      <Link
                        href="/products"
                        className="text-steel-300 hover:text-white transition-colors"
                      >
                        Product Range →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}