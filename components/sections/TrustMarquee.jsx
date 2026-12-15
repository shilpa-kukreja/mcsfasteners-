'use client';

import { useState } from 'react';

const capabilities = [
  { num: '01', label: 'Automotive Grade' },
  { num: '02', label: 'In-House Manufacturing' },
  { num: '03', label: 'Custom-to-Drawing' },
  { num: '04', label: 'Precision Engineered' },
  { num: '05', label: 'Dual-Plant Capacity' },
  { num: '06', label: 'ISO Standards' },
  { num: '07', label: 'Three Decades of Excellence' },
];

const technicals = [
    {
    code: 'IATF 16949:2016',
    detail: 'Certified Automotive Quality Management System',
  },
  {
    code: 'MACE',
    detail: 'MACE Certified',
  },
  {
    code: 'IS 1367',
    detail: 'Indian Standard Technical Supply Conditions for Threaded Steel Fasteners',
  },
  {
    code: 'ISO 898-1',
    detail: 'Mechanical Properties of Fasteners Made of Carbon & Alloy Steel',
  },
  {
    code: 'DIN 933',
    detail: 'Full-Thread Hexagon Head Screws · Precision Metric Tolerances',
  },
  {
    code: 'M6 – M24',
    detail: 'Complete Cold-Forged & Machined Metric Diameter Range',
  },
  {
    code: 'Grade 8.8',
    detail: '800 N/mm² Nominal Tensile Strength · Quenched & Tempered',
  },
  {
    code: 'Zinc Plated',
    detail: 'Trivalent RoHS-Compliant Electro-Zinc Corrosion Protection',
  },
  {
    code: 'Hot-Dip Galvanized',
    detail: 'Heavy-Duty Thick Zinc Coating for Harsh Structural Environments',
  },
  {
    code: 'Jhajjar · Manesar',
    detail: 'Two High-Capacity Manufacturing Facilities in Haryana, India',
  },
];

function Diamond({ size = 'md' }) {
  const cls =
    size === 'sm' ? 'w-1.5 h-1.5 mx-4 md:mx-6' : 'w-2 h-2 mx-6 md:mx-10';
  return (
    <span
      className={`marquee-sep ${cls} bg-accent rotate-45 shrink-0 inline-block`}
      aria-hidden="true"
    />
  );
}

export default function TrustMarquee() {
  const [activeSpec, setActiveSpec] = useState(technicals[0]);

  return (
    <section
      aria-label="Company credentials"
      className="relative overflow-hidden border-y border-steel-300/80 bg-white select-none"
    >
      {/* ── ROW 1 · Capabilities · Light Architectural Ribbon ───────── */}
      <div className="group relative bg-white py-5 md:py-6 overflow-hidden">
        {/* Subtle engineered dot pattern */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-35"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(11,19,43,0.12) 1px, transparent 0)',
            backgroundSize: '20px 20px',
          }}
        />

        <div className="relative flex w-max items-center animate-marquee-left group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[...capabilities, ...capabilities].map((cap, i) => {
            const isAlt = i % 2 === 1;
            return (
              <div
                key={`cap-${i}`}
                className={`flex items-center shrink-0 transition-transform duration-300 hover:scale-[1.03] ${
                  i >= capabilities.length ? 'marquee-dup' : ''
                }`}
              >
                {/* <span className="font-mono text-[10px] font-semibold tracking-widest text-accent mr-2.5 -translate-y-1.5">
                  /{cap.num}
                </span> */}
                <span
                  className={`font-heading font-bold text-xl md:text-2xl lg:text-[1.7rem] uppercase tracking-tight transition-colors duration-200 ${
                    isAlt
                      ? 'text-navy-900/75 hover:text-navy-900'
                      : 'text-navy-900 hover:text-accent'
                  }`}
                >
                  {cap.label}
                </span>
                <Diamond />
              </div>
            );
          })}
        </div>

        {/* Edge Fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-36 bg-gradient-to-r from-white via-white/85 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-36 bg-gradient-to-l from-white via-white/85 to-transparent z-10" />
      </div>

      {/* ── CENTER DIVIDER · Live Interactive Spec Readout Bar ───────── */}
      {/* <div className="relative bg-navy-900 border-y border-white/10 px-4 py-2">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1.5 font-mono text-[10px] sm:text-[11px] tracking-wider">
          <div className="flex items-center gap-2 text-accent uppercase shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span className="font-semibold">SPEC INSPECTOR // {activeSpec.code}</span>
          </div>
          <p className="text-steel-300/85 text-center sm:text-right truncate max-w-full">
            {activeSpec.detail}
          </p>
        </div>
      </div> */}

      {/* ── ROW 2 · Interactive Technical Spec Pills · Navy Ribbon ────── */}
      <div className="group relative bg-navy-900 py-4 md:py-5 overflow-hidden">
        {/* Subtle horizontal glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 60% 100% at 50% 50%, rgba(242,107,33,0.09), transparent 70%)',
          }}
        />

        <div className="relative flex w-max items-center animate-marquee-right group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[...technicals, ...technicals].map((tech, i) => {
            const isSelected = activeSpec.code === tech.code;
            return (
              <div
                key={`tech-${i}`}
                className={`flex items-center shrink-0 ${
                  i >= technicals.length ? 'marquee-dup' : ''
                }`}
              >
                <button
                  type="button"
                  onMouseEnter={() => setActiveSpec(tech)}
                  onClick={() => setActiveSpec(tech)}
                  className={`px-3.5 py-1.5 rounded-full font-mono text-xs md:text-sm uppercase tracking-[0.18em] transition-all duration-200 cursor-pointer border ${
                    isSelected
                      ? 'bg-accent text-white border-accent shadow-md shadow-accent/30 font-semibold'
                      : 'bg-white/[0.04] text-steel-300/90 border-white/10 hover:border-accent/60 hover:text-white hover:bg-white/[0.08]'
                  }`}
                >
                  {tech.code}
                </button>
                <Diamond size="sm" />
              </div>
            );
          })}
        </div>

        {/* Edge Fades (Navy Variant) */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-36 bg-gradient-to-r from-navy-900 via-navy-900/85 to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-36 bg-gradient-to-l from-navy-900 via-navy-900/85 to-transparent z-10" />
      </div>
    </section>
  );
}