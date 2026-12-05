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

const STEP_DURATION_MS = 4500; // Waits ~4.5 seconds on each opened year before moving next

const ERAS = [
  {
    year: '1993',
    angle: -90,
    code: 'CHAPTER 01 // GENESIS',
    date: '12 SEPTEMBER 1993',
    title: 'Founded by R.S. Chaudhary with One Clear Standard',
    summary:
      'MCS Fasteners India Ltd began operations on 12 September 1993 with an unwavering commitment to metallurgical accuracy, clean thread geometry, and dependable industrial supply.',
    statLabel: 'Foundation Milestone',
    statValue: '12 Sept 1993 · Haryana',
    tag: 'FOUNDER-LED ROOTS',
  },
  {
    year: '2004',
    angle: 0,
    code: 'CHAPTER 02 // OEM SCALE',
    date: 'AUTOMOTIVE EXPANSION',
    title: 'Multi-Station Cold Forging for Tier-1 Automotive Lines',
    summary:
      'Commissioned high-speed progressive cold-heading and CNC thread-rolling lines engineered to IS 1367 & ISO 898-1 for chassis, powertrain, and heavy commercial assemblies.',
    statLabel: 'Engineering Leap',
    statValue: 'Gr 8.8 & 10.9 High-Tensile',
    tag: 'TIER-1 OEM TRUST',
  },
  {
    year: '2016',
    angle: 90,
    code: 'CHAPTER 03 // DUAL-PLANT',
    date: 'HARYANA CORRIDOR',
    title: 'Two Synchronized Plants: Jhajjar & IMT Manesar',
    summary:
      'Expanded into a dual-plant manufacturing powerhouse across MET Badli (Jhajjar) and Sector 2A (IMT Manesar)—eliminating single-site bottlenecks and accelerating JIT delivery.',
    statLabel: 'Manufacturing Footprint',
    statValue: '02 Integrated NCR Facilities',
    tag: 'SUPPLY CONTINUITY',
  },
  {
    year: '2026',
    angle: 180,
    code: 'CHAPTER 04 // TODAY',
    date: '33+ YEARS OF PRECISION',
    title: 'Ten Core Categories & Custom CAD Manufacturing',
    summary:
      'Today MCS Fasteners manufactures 10 specialized fastener product lines alongside bespoke custom-to-drawing components with complete in-house heat treatment and QC.',
    statLabel: 'Current Portfolio',
    statValue: '10 Categories + Custom OEM',
    tag: 'BUILT FOR THE FUTURE',
  },
];

function LiveChronoWatchDial({ activeIndex, onSelect, cycleProgress }) {
  const active = ERAS[activeIndex];
  const secondHandRef = useRef(null);
  const secTextRef = useRef(null);

  useEffect(() => {
    let rafId;
    let lastSec = -1;

    const tick = () => {
      const now = new Date();
      const ms = now.getMilliseconds();
      const sec = now.getSeconds();
      const exactSeconds = sec + ms / 1000;
      const deg = exactSeconds * 6;

      if (secondHandRef.current) {
        secondHandRef.current.style.transform = `rotate3d(0, 0, 1, ${deg}deg)`;
      }
      if (sec !== lastSec && secTextRef.current) {
        lastSec = sec;
        secTextRef.current.textContent = String(sec).padStart(2, '0');
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="relative flex items-center justify-center py-4 select-none">
      <div className="relative w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] flex items-center justify-center">
        {/* Outer Watch Bezel & 60 Second Ticks */}
        <svg
          viewBox="0 0 320 320"
          fill="none"
          className="absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          <circle
            cx="160"
            cy="160"
            r="152"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1.2"
          />
          <circle
            cx="160"
            cy="160"
            r="134"
            stroke="rgba(242,107,33,0.32)"
            strokeWidth="1"
            strokeDasharray="2 4"
          />
          <circle
            cx="160"
            cy="160"
            r="96"
            fill="#071524"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1.5"
          />

          {/* 60 Second Calibration Ticks around Watch Rim */}
          {Array.from({ length: 60 }, (_, i) => {
            const deg = i * 6;
            const isHour = i % 5 === 0;
            return (
              <line
                key={deg}
                x1="160"
                y1={isHour ? '12' : '16'}
                x2="160"
                y2={isHour ? '25' : '21'}
                stroke={isHour ? '#F26B21' : 'rgba(255,255,255,0.22)'}
                strokeWidth={isHour ? '2' : '1'}
                transform={`rotate(${deg} 160 160)`}
              />
            );
          })}
        </svg>

        {/* Era Pointer Ring (Opens & points smoothly at active year) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 transition-transform duration-500 ease-out will-change-transform"
          style={{ transform: `rotate(${active.angle}deg)` }}
        >
          <svg viewBox="0 0 320 320" fill="none" className="w-full h-full">
            <polygon points="160,30 153,42 167,42" fill="#FFFFFF" fillOpacity="0.9" />
          </svg>
        </div>

        {/* LIVE AUTOMATIC SECOND HAND */}
        <div
          ref={secondHandRef}
          aria-hidden="true"
          className="absolute inset-0 will-change-transform pointer-events-none"
          style={{ transform: 'rotate3d(0, 0, 1, 0deg)' }}
        >
          <svg viewBox="0 0 320 320" fill="none" className="w-full h-full">
            <line
              x1="160"
              y1="184"
              x2="160"
              y2="160"
              stroke="#F26B21"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <line
              x1="160"
              y1="160"
              x2="160"
              y2="24"
              stroke="#F26B21"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx="160" cy="24" r="3.5" fill="#F26B21" />
          </svg>
        </div>

        {/* Center Watch Cap + Opened Year + Hold Progress Bar */}
        <div className="relative z-10 text-center px-4 w-44">
          <div className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.22em] text-accent">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
            <span>
              AUTO · <span ref={secTextRef}>00</span>S
            </span>
          </div>
          <div className="font-heading font-black text-4xl sm:text-5xl text-white tracking-tight mt-0.5">
            {active.year}
          </div>
          <span className="mt-1 inline-block px-2 py-0.5 rounded bg-accent/15 border border-accent/35 font-mono text-[8.5px] uppercase tracking-widest text-accent">
            {active.tag}
          </span>

          {/* Hold-to-Next Progress Bar */}
          <div className="mt-2.5 mx-auto w-24 h-1 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-accent transition-[width] duration-75 ease-linear"
              style={{ width: `${Math.min(100, Math.max(0, cycleProgress * 100))}%` }}
            />
          </div>
        </div>

        {/* 4 Interactive Era Nodes on Watch Compass */}
        {[
          { idx: 0, pos: '-top-2 left-1/2 -translate-x-1/2' },
          { idx: 1, pos: 'top-1/2 -right-3.5 -translate-y-1/2' },
          { idx: 2, pos: '-bottom-2 left-1/2 -translate-x-1/2' },
          { idx: 3, pos: 'top-1/2 -left-3.5 -translate-y-1/2' },
        ].map(({ idx, pos }) => {
          const item = ERAS[idx];
          const isSelected = idx === activeIndex;
          return (
            <button
              key={item.year}
              type="button"
              onClick={() => onSelect(idx)}
              className={`absolute ${pos} z-20 px-2.5 py-1 rounded-full font-mono text-[11px] font-bold tracking-wider border transition-colors duration-200 cursor-pointer ${
                isSelected
                  ? 'bg-accent border-accent text-white'
                  : 'bg-navy-900 border-white/25 text-steel-300 hover:border-accent hover:text-white'
              }`}
            >
              {item.year}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function LegacyTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [cycleProgress, setCycleProgress] = useState(0);
  const stepStartRef = useRef(0);

  const openYear = (idx) => {
    setActiveIndex(idx);
    stepStartRef.current = performance.now();
    setCycleProgress(0);
  };

  useEffect(() => {
    if (!autoPlay) {
      setCycleProgress(0);
      return;
    }

    stepStartRef.current = performance.now();
    let rafId;

    const updateCycle = (now) => {
      const elapsed = now - stepStartRef.current;
      const ratio = elapsed / STEP_DURATION_MS;

      if (ratio >= 1) {
        stepStartRef.current = now;
        setCycleProgress(0);
        setActiveIndex((prev) => (prev + 1) % ERAS.length);
      } else {
        setCycleProgress(ratio);
      }

      rafId = requestAnimationFrame(updateCycle);
    };

    rafId = requestAnimationFrame(updateCycle);
    return () => cancelAnimationFrame(rafId);
  }, [autoPlay]);

  const current = ERAS[activeIndex];

  return (
    <section
      aria-labelledby="legacy-chrono-heading"
      style={{ contain: 'layout paint' }}
      className="relative py-10 md:py-12 bg-navy-900 text-white border-t border-white/10 overflow-hidden"
    >
      {/* Subtle Ambient Orange Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 22% 52%, rgba(242,107,33,0.16), transparent 55%)',
        }}
      />

      {/* Giant Architectural Ghost Year */}
      {/* <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-8 right-6 font-heading font-black text-[7rem] sm:text-[11rem] lg:text-[14rem] leading-none tracking-tighter text-white/[0.03]"
      >
        {current.year}
      </div> */}

      <Container className="relative z-10">
        {/* Top Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-6 h-px bg-accent" />
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                Our Legacy · 33+ Years of Engineering
              </p>
            </div>
            <h2
              id="legacy-chrono-heading"
              className="font-heading font-bold text-3xl sm:text-5xl lg:text-[3.35rem] text-white tracking-tight leading-[1.04]"
            >
              Forged in <span className="text-accent">1993.</span> Built for
              generations.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {/* <button
              type="button"
              onClick={() => setAutoPlay((prev) => !prev)}
              className="px-3.5 py-2 rounded-btn bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 font-mono text-[10px] uppercase tracking-widest text-white transition-colors cursor-pointer"
            >
              {autoPlay ? '⏸ Auto-Cycle On' : '▶ Auto-Cycle Off'}
            </button> */}

            <div className="flex items-center gap-3 rounded-card bg-white/[0.04] border border-white/15 px-4 py-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-accent" />
              <div className="font-mono">
                <span className="block text-[9px] uppercase tracking-widest text-steel-300/70">
                  Founded 12 Sept 1993
                </span>
                <span className="text-xs sm:text-sm font-semibold text-white">
                  R.S. Chaudhary · Founder
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Architectural Chronicle Console */}
        <div className="relative rounded-card bg-white/[0.03] border border-white/15 overflow-hidden">
          {/* Corner Crop Marks */}
          {/* <span className="absolute top-3 left-3 w-3 h-3 border-l border-t border-accent pointer-events-none z-20" />
          <span className="absolute top-3 right-3 w-3 h-3 border-r border-t border-accent pointer-events-none z-20" />
          <span className="absolute bottom-3 left-3 w-3 h-3 border-l border-b border-accent pointer-events-none z-20" />
          <span className="absolute bottom-3 right-3 w-3 h-3 border-r border-b border-accent pointer-events-none z-20" /> */}

          <div className="grid lg:grid-cols-12 items-center">
            {/* Left 5 Cols: Live Automatic Watch + Timed Year Switcher */}
            <div className="lg:col-span-5 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#081726]/60 flex flex-col items-center justify-center">
              <LiveChronoWatchDial
                activeIndex={activeIndex}
                onSelect={openYear}
                cycleProgress={autoPlay ? cycleProgress : 0}
              />
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-steel-300/60">
                Opens Each Year · Waits ~4.5s · Advances
              </p>
            </div>

            {/* Right 7 Cols: Opened Era Story + Chapter Strip */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  {/* <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                    {current.code}
                  </span> */}
                  <span className="font-mono text-[10px] uppercase tracking-widest text-steel-300/70">
                    {current.date}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-2xl sm:text-3xl lg:text-[2.1rem] text-white tracking-tight leading-snug">
                  {current.title}
                </h3>

                <p className="mt-3.5 text-sm sm:text-base text-steel-300/90 leading-relaxed max-w-2xl">
                  {current.summary}
                </p>

                {/* Highlight Telemetry Box */}
                <div className="mt-6 rounded-lg bg-[#081726] border border-white/10 px-4 py-3.5 flex flex-wrap items-center justify-between gap-4 font-mono">
                  <div>
                    <span className="block text-[9px] uppercase tracking-widest text-steel-300/60">
                      {current.statLabel}
                    </span>
                    <span className="mt-0.5 block text-xs sm:text-sm font-bold text-accent">
                      {current.statValue}
                    </span>
                  </div>

                  <Link
                    href="/about"
                    className="group inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-white hover:text-accent transition-colors duration-200"
                  >
                    Read Full Heritage
                    <ArrowIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              {/* Bottom 4-Chapter Scrub Strip */}
              <div className="mt-7 pt-5 border-t border-white/10 grid grid-cols-4 gap-2.5">
                {ERAS.map((era, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={era.year}
                      type="button"
                      onClick={() => openYear(idx)}
                      className={`relative text-left rounded-lg p-2.5 sm:p-3 border overflow-hidden transition-colors duration-200 cursor-pointer ${
                        isSelected
                          ? 'bg-accent/15 border-accent text-white'
                          : 'bg-white/[0.02] border-white/10 text-steel-300/75 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      <span
                        className={`block font-mono text-xs sm:text-sm font-bold ${
                          isSelected ? 'text-accent' : 'text-white'
                        }`}
                      >
                        {era.year}
                      </span>
                      <span className="block font-mono text-[9px] uppercase tracking-wider truncate mt-0.5 opacity-80">
                        {era.tag}
                      </span>
                      {isSelected && autoPlay && (
                        <span
                          className="absolute bottom-0 left-0 h-0.5 bg-accent transition-[width] duration-75 ease-linear"
                          style={{ width: `${Math.min(100, cycleProgress * 100)}%` }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}