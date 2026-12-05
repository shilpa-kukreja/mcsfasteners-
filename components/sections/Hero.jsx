'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';

const SPECS = [
  {
    id: 'hex',
    label: 'Hex Bolt',
    code: 'ISO 4014',
    topDim: 'AF 17 mm',
    sideDim: 'M12×1.75',
    tol: '±0.05 mm',
    grade: 'Grade 8.8 · Zinc Plated',
    sides: 6,
    innerR: 38,
  },
  {
    id: 'flange',
    label: 'Flange',
    code: 'DIN 6921',
    topDim: 'Ø 26.6 mm',
    sideDim: 'M14×2.0',
    tol: '±0.04 mm',
    grade: 'Grade 10.9 · Phosphate',
    sides: 6,
    innerR: 50,
  },
  {
    id: 'custom',
    label: 'Custom OEM',
    code: '2D/3D SPEC',
    topDim: '±0.02 mm',
    sideDim: 'M6–M36',
    tol: '±0.02 mm',
    grade: 'Alloy Steel · Heat Treated',
    sides: 12,
    innerR: 32,
  },
];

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

function getPolygonPoints(cx, cy, r, sides) {
  return Array.from({ length: sides }, (_, i) => {
    const angle = (Math.PI * 2 * i) / sides - Math.PI / 2;
    const x = (cx + r * Math.cos(angle)).toFixed(1);
    const y = (cy + r * Math.sin(angle)).toFixed(1);
    return `${x},${y}`;
  }).join(' ');
}

function getRadialTicks(cx, cy, innerR, outerR, count = 24) {
  return Array.from({ length: count }, (_, i) => {
    const angle = (Math.PI * 2 * i) / count;
    const isMajor = i % 6 === 0;
    const r1 = isMajor ? innerR - 4 : innerR;
    return {
      key: i,
      isMajor,
      x1: (cx + r1 * Math.cos(angle)).toFixed(1),
      y1: (cy + r1 * Math.sin(angle)).toFixed(1),
      x2: (cx + outerR * Math.cos(angle)).toFixed(1),
      y2: (cy + outerR * Math.sin(angle)).toFixed(1),
    };
  });
}

function AnimatedStat({ target, suffix = '', label, duration = 1300 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frameId;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.round(eased * target);

      setCount(currentValue);

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [target, duration]);

  const formatted =
    target < 10 && count < 10 ? String(count).padStart(2, '0') : String(count);

  return (
    <div>
      <div className="font-mono text-2xl sm:text-3xl font-semibold text-white leading-none tabular-nums">
        {formatted}
        {suffix && <span className="text-accent">{suffix}</span>}
      </div>
      <div className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-steel-300/70">
        {label}
      </div>
    </div>
  );
}

function BlueprintCard({ spec, active, setActive }) {
  const polyPoints = getPolygonPoints(170, 152, 74, spec.sides);
  const ticks = getRadialTicks(170, 152, 102, 108, 24);

  return (
    <div className="relative rounded-xl bg-gradient-to-b from-white/[0.06] to-white/[0.02] backdrop-blur-md border border-white/15 overflow-hidden shadow-2xl shadow-black/40">
      {/* Subtle corner glow inside card */}
      <div
        aria-hidden="true"
        className="absolute -top-20 -right-20 w-48 h-48 rounded-full pointer-events-none blur-2xl"
        style={{
          background:
            'radial-gradient(circle, rgba(242,107,33,0.22), transparent 70%)',
        }}
      />

      {/* Top Switcher Bar */}
      <div className="relative z-10 flex items-center justify-between px-3 py-2.5 border-b border-white/10 bg-navy-900/50">
        <div className="flex gap-1">
          {SPECS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(idx)}
              className={`px-2.5 py-1 rounded font-mono text-[10px] uppercase tracking-wider transition-all cursor-pointer ${
                active === idx
                  ? 'bg-accent text-white font-semibold shadow-sm shadow-accent/40'
                  : 'text-steel-300 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-steel-300/80 tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
          {spec.code}
        </span>
      </div>

      {/* SVG Blueprint Stage */}
      <div className="relative z-10 px-4 pt-3 pb-1 flex justify-center">
        <svg
          key={spec.id}
          viewBox="0 0 350 282"
          className="w-full max-w-[285px] h-auto select-none"
          fill="none"
        >
          <defs>
            <marker
              id="bp-arrow-start"
              viewBox="0 0 10 10"
              refX="0"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
            </marker>
            <marker
              id="bp-arrow-end"
              viewBox="0 0 10 10"
              refX="10"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto"
            >
              <path d="M 10 0 L 0 5 L 10 10 z" fill="currentColor" />
            </marker>
          </defs>

          {/* Outer Vernier Ring */}
          <circle
            cx="170"
            cy="152"
            r="112"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="2 5"
            className="text-white/10"
          />

          {/* Radial Degree Ticks */}
          <g className="text-white/25">
            {ticks.map((t) => (
              <line
                key={t.key}
                x1={t.x1}
                y1={t.y1}
                x2={t.x2}
                y2={t.y2}
                stroke="currentColor"
                strokeWidth={t.isMajor ? '1.5' : '1'}
                className={t.isMajor ? 'text-accent/70' : 'text-white/20'}
              />
            ))}
          </g>

          {/* Animated Accent Arc */}
          <circle
            cx="170"
            cy="152"
            r="96"
            stroke="#F26B21"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeDasharray="70 530"
            opacity="0.65"
            style={{
              transformOrigin: '170px 152px',
              animation: 'spin 12s linear infinite',
            }}
          />

          {/* Fastener Head Polygon */}
          <polygon
            points={polyPoints}
            stroke="#F26B21"
            strokeWidth="2.5"
            strokeLinejoin="round"
            fill="rgba(242,107,33,0.05)"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset="1"
            style={{
              animation: 'drawLine 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards',
            }}
          />

          {/* Inner Bore Circle */}
          <circle
            cx="170"
            cy="152"
            r={spec.innerR}
            stroke="#F26B21"
            strokeWidth="2"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset="1"
            style={{
              animation: 'drawLine 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.12s forwards',
            }}
          />

          {/* Thread Pitch Ring */}
          <circle
            cx="170"
            cy="152"
            r={spec.innerR + 8}
            stroke="#F26B21"
            strokeWidth="1"
            strokeDasharray="2 3"
            opacity="0.5"
          />

          {/* Crosshair */}
          <g className="text-white/35" stroke="currentColor" strokeWidth="1">
            <line x1="154" y1="152" x2="186" y2="152" />
            <line x1="170" y1="136" x2="170" y2="168" />
          </g>

          {/* Top Dimension Callout */}
          <g className="text-white/75" style={{ animation: 'fadeIn 0.45s ease-out 0.2s both' }}>
            <line
              x1="96"
              y1="42"
              x2="244"
              y2="42"
              stroke="currentColor"
              strokeWidth="1"
              markerStart="url(#bp-arrow-start)"
              markerEnd="url(#bp-arrow-end)"
            />
            <line x1="96" y1="34" x2="96" y2="112" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" opacity="0.28" />
            <line x1="244" y1="34" x2="244" y2="112" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" opacity="0.28" />
            <rect x="136" y="21" width="68" height="16" rx="3" fill="#0B132B" stroke="rgba(255,255,255,0.12)" />
            <text x="170" y="32" textAnchor="middle" className="font-mono fill-current text-[10px] tracking-wider">
              {spec.topDim}
            </text>
          </g>

          {/* Side Dimension Callout */}
          <g className="text-white/75" style={{ animation: 'fadeIn 0.45s ease-out 0.3s both' }}>
            <line
              x1="286"
              y1="116"
              x2="286"
              y2="188"
              stroke="currentColor"
              strokeWidth="1"
              markerStart="url(#bp-arrow-start)"
              markerEnd="url(#bp-arrow-end)"
            />
            <text
              x="296"
              y="156"
              className="font-mono fill-current text-[10px] tracking-tight"
            >
              {spec.sideDim}
            </text>
          </g>
        </svg>
      </div>

      {/* Bottom Spec Bar */}
      <div className="relative z-10 px-4 py-2.5 border-t border-white/10 bg-navy-900/65 flex items-center justify-between font-mono text-[10px] tracking-wider">
        <span className="text-white/80 truncate">{spec.grade}</span>
        <span className="shrink-0 ml-2 px-1.5 py-0.5 rounded bg-accent/15 text-accent border border-accent/25">
          TOL {spec.tol}
        </span>
      </div>
    </div>
  );
}

export default function Hero() {
  const [active, setActive] = useState(0);
  const spec = SPECS[active];

  const stats = [
    { target: 30, suffix: '+', label: 'Years', duration: 1400 },
    { target: 2, suffix: '', label: 'Plants', duration: 900 },
    { target: 11, suffix: '', label: 'Categories', duration: 1150 },
    { target: 1993, suffix: '', label: 'Est. India', duration: 1650 },
  ];

  return (
    <section className="relative overflow-hidden bg-navy-900 text-white border-b border-white/10">
      {/* Subtle Dot Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-15"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Focused Accent Glow Behind Blueprint Card */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 75% 48%, rgba(242,107,33,0.16), transparent 50%)',
        }}
      />

      <Container className="relative z-10 py-12 md:py-16">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Compact High-Impact Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                Manufactured in India · Since 1993
              </span>
            </div>

            <h1 className="font-heading font-bold tracking-tight text-4xl sm:text-5xl lg:text-[3.65rem] leading-[1.06]">
              Precision fasteners,{' '}
              <span className="block">
                engineered since <span className="text-accent">1993.</span>
              </span>
            </h1>

            <p className="mt-4 text-sm sm:text-base lg:text-lg text-steel-300/90 max-w-xl leading-relaxed">
              Automotive-grade standard and custom-to-drawing components from
              two dedicated plants in Haryana — trusted by OEMs for over three
              decades.
            </p>

            {/* Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button
                href="/contact"
                variant="primary"
                size="md"
                className="group shadow-lg shadow-accent/20"
              >
                Request a Quote
                <ArrowIcon className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Button>

              <Link
                href="/products"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-btn text-sm sm:text-base font-medium text-white bg-white/[0.05] border border-white/15 hover:border-accent hover:text-accent transition-all"
              >
                Explore Products
                <ArrowIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* Compact Single-Row Metrics Strip with Count-Up Animation */}
            <div className="mt-8 pt-5 border-t border-white/10 grid grid-cols-4 gap-3 sm:gap-6 max-w-lg">
              {stats.map((s) => (
                <AnimatedStat
                  key={s.label}
                  target={s.target}
                  suffix={s.suffix}
                  label={s.label}
                  duration={s.duration}
                />
              ))}
            </div>
          </div>

          {/* Right: Compact Interactive Blueprint Card */}
          <div className="lg:col-span-5">
            <BlueprintCard spec={spec} active={active} setActive={setActive} />
          </div>
        </div>
      </Container>
    </section>
  );
}