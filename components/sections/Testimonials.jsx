'use client';

import { useState } from 'react';
import Link from 'next/link';
import Container from '@/components/ui/Container';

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

const TESTIMONIALS = [
  {
    id: 'chassis-oem',
    num: '01',
    role: 'Head of Vendor Quality · Tier-1 Chassis Supplier',
    company: 'North India Automotive Systems',
    corridor: 'IMT Manesar & NCR Corridor',
    fastenerLine: 'Flange Bolts & Weld Bolts · Gr 10.9',
    auditMetric: 'ZERO LINE STOPPAGES',
    quote:
      'Consistent thread pitch, clean projection-weld nibs, and complete Mill Test Certificates on every lot. MCS Fasteners rarely needs a second look at incoming inspection—their batches drop straight onto our assembly line.',
  },
  {
    id: 'ev-drive',
    num: '02',
    role: 'Lead Sourcing Manager · Electric Powertrain Division',
    company: 'Apex Mobility Components',
    corridor: 'Haryana & Pune EV Supply Chain',
    fastenerLine: 'Knurling Head Allen Bolts & Special Bolts',
    auditMetric: 'ON-TIME JIT DISPATCH',
    quote:
      'When we shifted battery pack and motor-mount tolerances tighter for our electric platform, MCS developed custom shoulder and socket fasteners from our 3D drawings without missing a single prototype milestone.',
  },
  {
    id: 'heavy-offhighway',
    num: '03',
    role: 'Senior Procurement Lead · Off-Highway & Tractors',
    company: 'Bharat Heavy Earth & Agri Equipments',
    corridor: 'Jhajjar & Northern Industrial Belt',
    fastenerLine: 'Hex Bolts, Studs & Hardened Hardware',
    auditMetric: '100% LOT TRACEABILITY',
    quote:
      'Dual-plant strength across Jhajjar and Manesar gives us real supply security. Even during peak seasonal demand, heat-treatment hardness and tensile proof loads stay locked to specification.',
  },
  {
    id: 'fluid-gearbox',
    num: '04',
    role: 'Engineering QA Manager · Industrial Gearboxes & Pumps',
    company: 'Kaveri Fluid & Transmission Works',
    corridor: 'Delhi NCR & Industrial Hubs',
    fastenerLine: 'Studs, Gear Assemblies & Custom Specials',
    auditMetric: 'REPEAT OEM PARTNER',
    quote:
      'What sets MCS apart is practical metallurgical discipline. From raw wire chemistry checks to thread ring gauging, their team communicates clearly and delivers parts that hold torque under continuous load.',
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      aria-labelledby="testimonials-heading"
      style={{ contain: 'layout paint' }}
      className="relative py-16 md:py-24 bg-white border-t border-steel-300/80 overflow-hidden"
    >
      {/* Subtle Top Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
      />

      <Container className="relative z-10">
        {/* ── 1. EDITORIAL HEADER ────────────────────────────────────── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-6 h-px bg-accent" />
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                Partner Endorsements · OEM &amp; Industrial Feedback
              </p>
            </div>
            <h2
              id="testimonials-heading"
              className="font-heading font-bold text-3xl sm:text-5xl lg:text-[3.35rem] text-navy-900 tracking-tight leading-[1.04]"
            >
              Proven on demanding{' '}
              <span className="text-accent">production lines.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-steel-500 max-w-md leading-relaxed">
            Perspectives from quality, sourcing, and engineering teams relying
            on MCS Fasteners India Ltd for high-integrity fastening.
          </p>
        </div>

        {/* ── 2. FEATURED PARTNER ENDORSEMENT STAGE ──────────────────── */}
        <div
          style={{ contain: 'layout paint' }}
          className="relative rounded-card bg-navy-900 text-white border border-navy-900 overflow-hidden"
        >
          {/* Corner Crop Marks */}
          <span className="absolute top-3 left-3 w-3 h-3 border-l border-t border-accent pointer-events-none z-20" />
          <span className="absolute top-3 right-3 w-3 h-3 border-r border-t border-accent pointer-events-none z-20" />
          <span className="absolute bottom-3 left-3 w-3 h-3 border-l border-b border-accent pointer-events-none z-20" />
          <span className="absolute bottom-3 right-3 w-3 h-3 border-r border-b border-accent pointer-events-none z-20" />

          {/* Subtle Radial Accent Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 55% 65% at 92% 18%, rgba(242,107,33,0.16), transparent 70%)',
            }}
          />

          <div className="relative z-10 grid lg:grid-cols-12 items-stretch">
            {/* Left 8 Cols: Pull-Quote & Attribution */}
            <div className="lg:col-span-8 p-6 sm:p-8 lg:p-11 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-accent">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    ENDORSEMENT {current.num} / 0{TESTIMONIALS.length}
                  </span>

                  <span className="px-2.5 py-1 rounded bg-white/[0.06] border border-white/15 font-mono text-[9.5px] font-semibold uppercase tracking-widest text-white">
                    {current.auditMetric}
                  </span>
                </div>

                {/* Large Architectural Quotation Mark */}
                <span
                  aria-hidden="true"
                  className="block font-heading font-black text-4xl sm:text-5xl leading-none text-accent/45 select-none mb-2"
                >
                  &ldquo;
                </span>

                <blockquote className="font-heading font-semibold text-xl sm:text-2xl lg:text-[1.7rem] text-white tracking-tight leading-snug">
                  {current.quote}
                </blockquote>
              </div>

              {/* Author + Prev/Next Controls */}
              <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="font-heading font-bold text-base sm:text-lg text-white">
                    {current.role}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-accent mt-0.5">
                    {current.company}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous endorsement"
                    className="px-3.5 py-2 rounded-btn bg-white/[0.06] hover:bg-accent border border-white/15 hover:border-accent font-mono text-xs text-white transition-colors duration-200 cursor-pointer"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next endorsement"
                    className="px-3.5 py-2 rounded-btn bg-white/[0.06] hover:bg-accent border border-white/15 hover:border-accent font-mono text-xs text-white transition-colors duration-200 cursor-pointer"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>

            {/* Right 4 Cols: Verified Supply Dossier Card */}
            <div className="lg:col-span-4 p-6 sm:p-8 lg:p-9 border-t lg:border-t-0 lg:border-l border-white/10 bg-[#071524]/75 flex flex-col justify-between gap-6">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-steel-300/65 mb-4">
                  Supplier Audit Dossier
                </span>

                <div className="space-y-3.5 font-mono">
                  <div className="rounded-lg bg-white/[0.03] border border-white/10 p-3.5">
                    <span className="block text-[9px] uppercase tracking-widest text-steel-300/60">
                      Supplied Fastener Scope
                    </span>
                    <span className="mt-1 block text-xs sm:text-sm font-semibold text-white">
                      {current.fastenerLine}
                    </span>
                  </div>

                  <div className="rounded-lg bg-white/[0.03] border border-white/10 p-3.5">
                    <span className="block text-[9px] uppercase tracking-widest text-steel-300/60">
                      Manufacturing Corridor
                    </span>
                    <span className="mt-1 block text-xs sm:text-sm font-semibold text-accent">
                      {current.corridor}
                    </span>
                  </div>

                  <div className="rounded-lg bg-white/[0.03] border border-white/10 p-3.5">
                    <span className="block text-[9px] uppercase tracking-widest text-steel-300/60">
                      Verification Status
                    </span>
                    <span className="mt-1 block text-xs font-semibold text-emerald-300">
                      ACTIVE OEM SUPPLY RELATIONSHIP
                    </span>
                  </div>
                </div>
              </div>

              <Link
                href="/contact"
                className="group inline-flex items-center justify-between w-full px-4 py-3 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-xs uppercase tracking-wider font-semibold transition-colors duration-200"
              >
                <span>Start a Supply Dialogue</span>
                <ArrowIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* ── 3. FOUR-PARTNER QUICK SELECTOR BAR ─────────────────────── */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {TESTIMONIALS.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`group relative rounded-card p-4 text-left border transition-colors duration-200 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-steel-50 border-accent text-navy-900'
                    : 'bg-white border-steel-300/90 text-navy-900 hover:border-accent hover:bg-steel-50/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`font-mono text-[10px] font-bold tracking-widest ${
                        isSelected ? 'text-accent' : 'text-steel-500'
                      }`}
                    >
                      /{item.num}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-steel-500 truncate">
                      {item.auditMetric}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-sm text-navy-900 group-hover:text-accent transition-colors duration-200 leading-snug">
                    {item.company}
                  </h3>

                  <p className="font-mono text-[10px] text-steel-500 mt-1 truncate">
                    {item.fastenerLine}
                  </p>
                </div>

                <span
                  className={`mt-3 block h-0.5 w-full rounded-full transition-colors duration-200 ${
                    isSelected ? 'bg-accent' : 'bg-steel-300/60 group-hover:bg-accent/50'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}