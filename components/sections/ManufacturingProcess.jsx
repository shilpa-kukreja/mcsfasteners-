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
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

const STAGES = [
  {
    num: '01',
    code: 'COLD FORGE',
    title: 'Multi-Station Cold Heading',
    metric: 'AF ±0.05 mm',
    grade: '5-Die Carbide Headers',
    summary:
      'High-speed progressive dies upset heads, flanges, and collars while preserving continuous, unbroken grain flow.',
  },
  {
    num: '02',
    code: 'THREADING',
    title: 'CNC Thread Rolling',
    metric: 'ISO 6g / 6H',
    grade: 'IS 1367 · ISO 898-1',
    summary:
      'Flat-die rolling cold-compresses thread roots for superior fatigue life and smooth metric pitch accuracy.',
  },
  {
    num: '03',
    code: 'PRESS & MACHINING',
    title: 'Press & Machining',
    metric: '±0.02 mm',
    grade: 'CNC Turning · VMC',
    summary:
      'Secondary press forming, trimming, flats, slots, and precision CNC machining bring each part to final drawing geometry.',
  },
  {
    num: '04',
    code: 'THERMAL',
    title: 'Quench & Temper Line',
    metric: 'HRC 22 – 44',
    grade: 'Property Gr 8.8 – 12.9',
    summary:
      'Atmosphere-controlled mesh-belt furnaces harden and temper fasteners with zero surface decarburization.',
  },
  {
    num: '05',
    code: 'FINISHING',
    title: 'Trivalent Zinc & HDG',
    metric: '5 – 55 µm',
    grade: '720+ Hrs Salt Spray',
    summary:
      'Automated barrel plating, phosphate, and hot-dip galvanizing deliver controlled torque-tension friction.',
  },
  {
    num: '06',
    code: 'QC AUDIT',
    title: '100% Inspection & Dispatch',
    metric: 'MTC / PPAP',
    grade: 'Jhajjar · Manesar',
    summary:
      'In-house proof-load testing, profile projection, and barcode-tagged lot dispatch across our Haryana plants.',
  },
];

function StageGraphic({ index }) {
  return (
    <svg viewBox="0 0 180 90" fill="none" className="w-40 h-20 select-none shrink-0">
      <rect
        x="2"
        y="2"
        width="176"
        height="86"
        rx="6"
        fill="rgba(255,255,255,0.03)"
        stroke="rgba(255,255,255,0.12)"
      />
      {index === 0 && (
        <g>
          <polygon
            points="42,23 70,23 78,45 70,67 42,67 34,45"
            fill="rgba(242,107,33,0.18)"
            stroke="#F26B21"
            strokeWidth="2"
          />
          <rect x="78" y="36" width="68" height="18" rx="2" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.5" />
        </g>
      )}
      {index === 1 && (
        <g>
          <rect x="26" y="34" width="128" height="22" rx="3" stroke="#F26B21" strokeWidth="1.8" />
          {[42, 56, 70, 84, 98, 112, 126, 140].map((x) => (
            <line key={x} x1={x} y1="30" x2={x - 5} y2="60" stroke="#F26B21" strokeWidth="1.6" />
          ))}
        </g>
      )}
      {index === 2 && (
        <g>
          <rect x="68" y="10" width="44" height="14" rx="2" fill="rgba(242,107,33,0.2)" stroke="#F26B21" strokeWidth="1.8" />
          <rect x="80" y="24" width="20" height="12" rx="1.5" stroke="#F26B21" strokeWidth="1.8" />
          <line x1="90" y1="38" x2="90" y2="48" stroke="#F26B21" strokeWidth="1.8" strokeDasharray="3 2.5" />
          <polygon points="86.5,48 90,55 93.5,48" fill="#F26B21" />
          <rect x="44" y="57" width="92" height="10" rx="2" fill="rgba(255,255,255,0.12)" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.4" />
          <rect x="30" y="69" width="120" height="11" rx="2.5" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="1.2" />
        </g>
      )}
      {index === 3 && (
        <g>
          <polyline
            points="22,66 56,24 104,24 128,58 158,36"
            stroke="#F26B21"
            strokeWidth="2.2"
            fill="none"
          />
          <circle cx="56" cy="24" r="3.5" fill="#F26B21" />
          <circle cx="104" cy="24" r="3.5" fill="#F26B21" />
        </g>
      )}
      {index === 4 && (
        <g>
          <rect x="26" y="48" width="128" height="18" rx="3" fill="rgba(255,255,255,0.1)" stroke="#FFFFFF" strokeOpacity="0.45" />
          <rect x="26" y="30" width="128" height="15" rx="3" fill="rgba(242,107,33,0.25)" stroke="#F26B21" strokeWidth="1.6" />
        </g>
      )}
      {index === 5 && (
        <g>
          <circle cx="90" cy="45" r="25" stroke="#F26B21" strokeWidth="1.8" strokeDasharray="4 3" />
          <polyline
            points="79,45 87,53 102,36"
            stroke="#F26B21"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
    </svg>
  );
}

export default function ManufacturingProcess() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      aria-labelledby="process-accordion-heading"
      className="relative py-14 md:py-20 bg-steel-50 border-t border-steel-300/80 overflow-hidden"
    >
      {/* Fine Architectural Dot Pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(11,31,51,0.06) 1px, transparent 0)',
          backgroundSize: '24px 24px',
        }}
      />

      <Container className="relative z-10">
        {/* Compact Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-2">
              <span className="w-5 h-px bg-accent" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                Shop-Floor Workflow · 06 Stages
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-navy-900 text-white font-mono text-[9px] font-bold uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                In-House Manufacturing
              </span>
            </div>
            <h2
              id="process-accordion-heading"
              className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-navy-900 tracking-tight leading-[1.05]"
            >
              Precision forged in{' '}
              <span className="text-accent">six controlled steps.</span>
            </h2>
          </div>

          <Link
            href="/quality"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-navy-900 hover:text-accent transition-colors pb-1 border-b border-navy-900 hover:border-accent self-start sm:self-end shrink-0"
          >
            Quality &amp; Testing
            <ArrowIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* ── EXPANDING HORIZONTAL ACCORDION STRIP (Desktop) + STACK (Mobile) ── */}
        <div className="flex flex-col lg:flex-row gap-3 lg:h-[310px]">
          {STAGES.map((stage, idx) => {
            const isOpen = idx === activeIndex;

            return (
              <div
                key={stage.num}
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                aria-expanded={isOpen}
                className={`group relative rounded-card border transition-all duration-500 ease-out overflow-hidden cursor-pointer flex flex-col justify-between ${
                  isOpen
                    ? 'lg:flex-[3.4] bg-navy-900 text-white border-navy-900 shadow-[0_22px_45px_-20px_rgba(11,31,51,0.35)] p-6 sm:p-7'
                    : 'lg:flex-[0.85] bg-white hover:bg-white text-navy-900 border-steel-300 hover:border-accent p-4 lg:py-6 lg:px-4'
                }`}
              >
                {/* Top Orange Progress Accent when Active */}
                <span
                  className={`absolute top-0 inset-x-0 h-1 bg-accent transition-opacity duration-300 ${
                    isOpen ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                {/* Corner Crop Marks on Active Panel */}
                {isOpen && (
                  <>
                    {/* <span className="absolute top-2.5 left-2.5 w-2.5 h-2.5 border-l border-t border-accent/80 pointer-events-none" />
                    <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 border-r border-t border-accent/80 pointer-events-none" />
                    <span className="absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-l border-b border-accent/80 pointer-events-none" />
                    <span className="absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-r border-b border-accent/80 pointer-events-none" /> */}
                  </>
                )}

                {isOpen ? (
                  /* ── EXPANDED ACTIVE PANEL ─────────────────────────── */
                  <div className="h-full flex flex-col justify-between gap-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2.5 mb-2">
                          <span className="px-2 py-0.5 rounded bg-accent text-white font-mono text-[10px] font-bold tracking-widest">
                            {stage.num}
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                            {stage.code}
                          </span>
                        </div>
                        <h3 className="font-heading font-bold text-xl sm:text-2xl text-white tracking-tight">
                          {stage.title}
                        </h3>
                      </div>

                      <div className="hidden sm:block">
                        <StageGraphic index={idx} />
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-steel-300/90 leading-relaxed max-w-xl">
                      {stage.summary}
                    </p>

                    <div className="pt-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 font-mono">
                      <div className="flex items-center gap-5">
                        <div>
                          <span className="block text-[9px] uppercase tracking-widest text-steel-300/60">
                            Tolerance
                          </span>
                          <span className="text-xs sm:text-sm font-bold text-accent">
                            {stage.metric}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[9px] uppercase tracking-widest text-steel-300/60">
                            Standard
                          </span>
                          <span className="text-xs sm:text-sm font-semibold text-white">
                            {stage.grade}
                          </span>
                        </div>
                      </div>

                      <Link
                        href="/contact"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-btn bg-white/[0.07] hover:bg-accent text-white text-[10px] uppercase tracking-widest transition-colors"
                      >
                        Request Spec
                        <ArrowIcon className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                ) : (
                  /* ── COLLAPSED VERTICAL RAIL SLICE ─────────────────── */
                  <div className="h-full flex lg:flex-col items-center justify-between gap-3">
                    <div className="flex lg:flex-col items-center gap-3">
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-steel-50 border border-steel-300 group-hover:border-accent group-hover:text-accent font-mono text-[11px] font-bold text-navy-900 transition-colors">
                        {stage.num}
                      </span>
                      <span className="lg:hidden font-heading font-semibold text-sm text-navy-900">
                        {stage.title}
                      </span>
                    </div>

                    {/* Vertical Rotated Label on Desktop */}
                    <div className="hidden lg:flex items-center justify-center flex-1">
                      <span
                        className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-navy-900 group-hover:text-accent transition-colors whitespace-nowrap"
                        style={{
                          writingMode: 'vertical-rl',
                          transform: 'rotate(180deg)',
                        }}
                      >
                        {stage.code}
                      </span>
                    </div>

                    <span className="font-mono text-[9px] uppercase tracking-wider text-steel-500 group-hover:text-accent transition-colors">
                      {stage.metric}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}