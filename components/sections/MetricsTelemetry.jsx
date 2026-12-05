'use client';

import { useEffect, useRef, useState } from 'react';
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

const METRICS = [
  {
    id: 'years',
    code: 'KPI // 01',
    target: 33,
    prefix: '',
    suffix: '+',
    unit: 'YEARS',
    label: 'Manufacturing Legacy',
    sub: 'Continuous engineering since 12 Sept 1993',
    vernierReadout: '33.00 YRS',
    jawPosition: 12,
    specTag: 'EST. 1993 · R.S. CHAUDHARY',
    detail:
      'Over three decades of cold-heading, thread-rolling, and metallurgical discipline trusted by India’s leading automotive and industrial OEMs.',
  },
  {
    id: 'plants',
    code: 'KPI // 02',
    target: 2,
    prefix: '0',
    suffix: '',
    unit: 'PLANTS',
    label: 'Haryana Facilities',
    sub: 'MET Badli (Jhajjar) & IMT Manesar',
    vernierReadout: '02.00 UNITS',
    jawPosition: 36,
    specTag: 'SYNCHRONIZED NCR HUBS',
    detail:
      'Dual-facility manufacturing redundancy ensures zero single-plant bottlenecks, parallel batch runs, and rapid JIT dispatch across North India.',
  },
  {
    id: 'categories',
    code: 'KPI // 03',
    target: 10,
    prefix: '',
    suffix: '+',
    unit: 'LINES',
    label: 'Fastener Categories',
    sub: 'Plus bespoke 2D/3D CAD custom specials',
    vernierReadout: '10.00 LINES',
    jawPosition: 62,
    specTag: 'DIN · ISO · IS · ASTM',
    detail:
      'From flange bolts, weld bolts, and studs to gear assemblies and custom rivets—engineered in property classes 8.8, 10.9, and 12.9.',
  },
  {
    id: 'tolerance',
    code: 'KPI // 04',
    target: 15,
    prefix: '±0.0',
    suffix: '',
    unit: 'MM',
    label: 'Dimensional Precision',
    sub: 'In-house optical, gauge & lab audit',
    vernierReadout: '±0.015 MM',
    jawPosition: 86,
    specTag: '100% MTC TRACEABLE',
    detail:
      'Every production lot undergoes spectrometer verification, core micro-hardness checks, and Go/No-Go thread ring gauge inspection.',
  },
];

function AnimatedCounter({ target, prefix = '', suffix = '', start }) {
  const spanRef = useRef(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    if (!start) {
      el.textContent = `${prefix}${target}${suffix}`;
      return;
    }

    const duration = 1200;
    const startTime = performance.now();
    let rafId;

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth easeOutQuart
      const eased = 1 - Math.pow(1 - progress, 4);
      const currentVal = Math.round(eased * target);
      el.textContent = `${prefix}${currentVal}${suffix}`;

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        el.textContent = `${prefix}${target}${suffix}`;
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, prefix, suffix, start]);

  return (
    <span ref={spanRef}>
      {prefix}
      {target}
      {suffix}
    </span>
  );
}

export default function MetricsTelemetry() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasEntered, setHasEntered] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const current = METRICS[activeIndex];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="metrics-vernier-heading"
      style={{ contain: 'layout paint' }}
      className="relative py-16 md:py-24 bg-white border-t border-steel-300/80 overflow-hidden"
    >
      {/* Subtle Top Orange Accent Line */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/45 to-transparent"
      />

      <Container className="relative z-10">
        {/* ── 1. EDITORIAL HEADER ────────────────────────────────────── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-6 h-px bg-accent" />
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                By The Numbers · Verified Capacity &amp; Precision
              </p>
            </div>
            <h2
              id="metrics-vernier-heading"
              className="font-heading font-bold text-3xl sm:text-5xl lg:text-[3.35rem] text-navy-900 tracking-tight leading-[1.04]"
            >
              Measured in microns.{' '}
              <span className="text-accent">Proven at scale.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-steel-500 max-w-md leading-relaxed">
            Hover or select any benchmark below to slide the digital caliper
            jaw and inspect the engineering behind our numbers.
          </p>
        </div>

        {/* ── 2. INTERACTIVE DIGITAL VERNIER CALIPER BEAM ────────────── */}
        <div
          aria-hidden="true"
          className="relative mb-6 rounded-card bg-navy-900 border border-navy-900 px-5 sm:px-8 py-5 overflow-hidden select-none"
        >
          {/* Top Vernier Metadata */}
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-steel-300/70 mb-3">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              DIGITAL VERNIER SCALE · MCS-QC-08
            </span>
            <span className="text-accent font-semibold">
              {current.specTag}
            </span>
          </div>

          {/* Precision Ruler Ticks */}
          <div className="relative h-12 flex items-end border-b border-white/15">
            <div className="w-full flex justify-between items-end">
              {Array.from({ length: 49 }, (_, i) => {
                const isMajor = i % 6 === 0;
                const isMid = i % 3 === 0 && !isMajor;
                return (
                  <span
                    key={i}
                    className={`block w-px ${
                      isMajor
                        ? 'h-6 bg-accent'
                        : isMid
                        ? 'h-4 bg-white/40'
                        : 'h-2.5 bg-white/20'
                    }`}
                  />
                );
              })}
            </div>

            {/* Sliding GPU-Accelerated Vernier Jaw Readout */}
            <div
              className="absolute top-0 bottom-0 transition-transform duration-500 ease-out will-change-transform flex items-center"
              style={{
                left: '0%',
                width: '100%',
                transform: `translate3d(${current.jawPosition}%, 0, 0)`,
              }}
            >
              <div className="-translate-x-1/2 flex flex-col items-center">
                <div className="px-3 py-1 rounded bg-accent text-white font-mono text-[11px] font-bold tracking-widest shadow-md whitespace-nowrap">
                  {current.vernierReadout}
                </div>
                <span className="w-0.5 h-4 bg-accent" />
              </div>
            </div>
          </div>
        </div>

        {/* ── 3. FOUR INTERACTIVE PRECISION KPI BLADES ───────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {METRICS.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                className={`group relative rounded-card p-6 text-left border transition-colors duration-200 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-navy-900 text-white border-navy-900'
                    : 'bg-steel-50 text-navy-900 border-steel-300/90 hover:border-accent hover:bg-white'
                }`}
              >
                {/* Top Active Orange Strip */}
                <span
                  className={`absolute top-0 inset-x-0 h-1 rounded-t-card bg-accent transition-opacity duration-200 ${
                    isSelected ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                {/* Corner Crop Marks */}
                <span
                  className={`absolute top-2.5 left-2.5 w-2 h-2 border-l border-t transition-colors duration-200 ${
                    isSelected ? 'border-accent' : 'border-steel-300 group-hover:border-accent'
                  }`}
                />
                <span
                  className={`absolute top-2.5 right-2.5 w-2 h-2 border-r border-t transition-colors duration-200 ${
                    isSelected ? 'border-accent' : 'border-steel-300 group-hover:border-accent'
                  }`}
                />

                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span
                      className={`font-mono text-[10px] font-bold tracking-widest ${
                        isSelected ? 'text-accent' : 'text-steel-500'
                      }`}
                    >
                      {item.code}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded font-mono text-[9px] uppercase tracking-wider border ${
                        isSelected
                          ? 'bg-white/[0.06] border-white/15 text-steel-300'
                          : 'bg-white border-steel-300/80 text-steel-500'
                      }`}
                    >
                      {item.unit}
                    </span>
                  </div>

                  {/* Monumental Animated Number */}
                  <div
                    className={`font-heading font-black text-4xl sm:text-5xl tracking-tight leading-none ${
                      isSelected ? 'text-white' : 'text-navy-900'
                    }`}
                  >
                    <AnimatedCounter
                      target={item.target}
                      prefix={item.prefix}
                      suffix={item.suffix}
                      start={hasEntered}
                    />
                  </div>

                  <h3
                    className={`mt-3 font-heading font-bold text-base sm:text-lg leading-snug ${
                      isSelected ? 'text-accent' : 'text-navy-900 group-hover:text-accent'
                    } transition-colors duration-200`}
                  >
                    {item.label}
                  </h3>

                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      isSelected ? 'text-steel-300/90' : 'text-steel-500'
                    }`}
                  >
                    {item.sub}
                  </p>
                </div>

                {/* Bottom Indicator */}
                <div
                  className={`mt-5 pt-3 border-t flex items-center justify-between font-mono text-[9.5px] uppercase tracking-widest ${
                    isSelected
                      ? 'border-white/10 text-accent'
                      : 'border-steel-300/70 text-steel-500 group-hover:text-accent'
                  }`}
                >
                  <span>{isSelected ? 'Active Telemetry' : 'Inspect Metric'}</span>
                  <span>0{idx + 1} / 04</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* ── 4. LIVE BENCHMARK READOUT & DUAL-PLANT FOOTER STRIP ────── */}
        <div className="mt-5 rounded-card bg-steel-50 border border-steel-300/90 p-5 sm:p-6 grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2 py-0.5 rounded bg-accent/15 border border-accent/30 font-mono text-[9.5px] font-bold uppercase tracking-widest text-accent">
                {current.code} · {current.label}
              </span>
              <span className="font-mono text-[10px] text-steel-500">
                {current.specTag}
              </span>
            </div>
            <p className="text-sm sm:text-base text-navy-900/90 leading-relaxed">
              {current.detail}
            </p>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-steel-300/80 lg:pl-6 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center lg:items-start xl:items-center justify-between gap-4">
            <div className="font-mono">
              <span className="block text-[9px] uppercase tracking-widest text-steel-500">
                Haryana Manufacturing Hubs
              </span>
              <span className="text-xs font-bold text-navy-900">
                MET Badli (Jhajjar) · IMT Manesar
              </span>
            </div>

            <Link
              href="/about"
              className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-btn bg-navy-900 hover:bg-accent text-white font-mono text-[11px] uppercase tracking-wider font-semibold transition-colors duration-200 shrink-0"
            >
              Plant Infrastructure
              <ArrowIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}