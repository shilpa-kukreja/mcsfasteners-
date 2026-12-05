'use client';

import Link from 'next/link';
import Container from '@/components/ui/Container';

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

export default function FinalConversionCta() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      style={{ contain: 'layout paint' }}
      className="relative py-10 md:py-14 bg-white border-t border-steel-300/80"
    >
      <Container>
        <div className="relative rounded-[18px] bg-navy-900 text-white border border-navy-900 overflow-hidden">
          {/* Subtle Blueprint Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.16) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />

          {/* Ambient Orange Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 48% 85% at 92% 50%, rgba(242,107,33,0.22), transparent 72%)',
            }}
          />

          {/* Corner Crop Marks */}
          {/* <span className="absolute top-2.5 left-2.5 w-3 h-3 border-l-2 border-t-2 border-accent pointer-events-none z-20" />
          <span className="absolute top-2.5 right-2.5 w-3 h-3 border-r-2 border-t-2 border-accent pointer-events-none z-20" />
          <span className="absolute bottom-2.5 left-2.5 w-3 h-3 border-l-2 border-b-2 border-accent pointer-events-none z-20" />
          <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-r-2 border-b-2 border-accent pointer-events-none z-20" /> */}

          <div className="relative z-10 grid lg:grid-cols-12 items-center gap-6 p-6 sm:p-8 lg:px-11 lg:py-9">
            {/* ── LEFT 7 COLS: COMPACT HEADLINE & ACTIONS ─────────────── */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent mb-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                OEM RFQ &amp; Engineering Desk
              </div>

              <h2
                id="final-cta-heading"
                className="font-heading font-bold text-2xl sm:text-3xl lg:text-[2.35rem] text-white tracking-tight leading-[1.08]"
              >
                Ready to lock in{' '}
                <span className="text-accent">zero-defect supply?</span>
              </h2>

              <p className="mt-2.5 text-xs sm:text-sm text-steel-300/90 max-w-xl leading-relaxed">
                Send your part numbers, annual volume, or 2D/3D CAD drawings for
                24-hour tooling feasibility, PPAP timelines, and OEM pricing.
              </p>

              {/* Inline Action Buttons */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-[11px] font-bold uppercase tracking-wider transition-colors duration-200"
                >
                  <span>Request a Quote / Send CAD</span>
                  <ArrowIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>

                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-btn bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 hover:border-accent text-white font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors duration-200"
                >
                  <span>All 10 Product Lines</span>
                </Link>
              </div>
            </div>

            {/* ── RIGHT 5 COLS: COMPACT BLUEPRINT + DUAL-PLANT BAR ────── */}
            <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-8 flex flex-col gap-3">
              {/* Sleek Blueprint Strip */}
              <div className="rounded-lg bg-[#071524]/85 border border-white/10 px-4 py-3 flex items-center justify-between gap-4">
                <svg
                  viewBox="0 0 210 64"
                  fill="none"
                  className="w-36 sm:w-40 h-12 shrink-0 select-none"
                  aria-hidden="true"
                >
                  <line
                    x1="6"
                    y1="32"
                    x2="204"
                    y2="32"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="1"
                    strokeDasharray="4 3"
                  />
                  <polygon
                    points="26,14 48,14 54,32 48,50 26,50 20,32"
                    fill="rgba(255,255,255,0.05)"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="54"
                    y="9"
                    width="9"
                    height="46"
                    rx="2"
                    fill="rgba(242,107,33,0.22)"
                    stroke="#F26B21"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="63"
                    y="21"
                    width="46"
                    height="22"
                    fill="rgba(255,255,255,0.04)"
                    stroke="#CBD5E1"
                    strokeWidth="1.4"
                  />
                  <rect
                    x="109"
                    y="21"
                    width="78"
                    height="22"
                    rx="1.5"
                    fill="rgba(242,107,33,0.12)"
                    stroke="#F26B21"
                    strokeWidth="1.5"
                  />
                  {[117, 127, 137, 147, 157, 167, 177].map((x) => (
                    <line
                      key={x}
                      x1={x}
                      y1="19"
                      x2={x - 4}
                      y2="45"
                      stroke="#F26B21"
                      strokeWidth="1.4"
                    />
                  ))}
                </svg>

                <div className="font-mono text-right">
                  <span className="block text-[9px] uppercase tracking-widest text-steel-300/70">
                    TOLERANCE
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-accent">
                    ±0.015 MM
                  </span>
                  <span className="block text-[9px] uppercase tracking-wider text-emerald-300 mt-0.5">
                    PPAP &amp; MTC READY
                  </span>
                </div>
              </div>

              {/* Dual-Plant Compact Pills */}
              <div className="grid grid-cols-2 gap-2.5 font-mono">
                <div className="rounded-lg bg-white/[0.04] border border-white/10 px-3 py-2">
                  <span className="flex items-center gap-1.5 text-[9px] uppercase tracking-widest text-accent font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    UNIT 01
                  </span>
                  <span className="mt-0.5 block text-[11px] font-semibold text-white truncate">
                    MET Badli, Jhajjar
                  </span>
                </div>

                <div className="rounded-lg bg-white/[0.04] border border-white/10 px-3 py-2">
                  <span className="flex items-center gap-1.5 text-[9px] uppercase tracking-widest text-accent font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    UNIT 02
                  </span>
                  <span className="mt-0.5 block text-[11px] font-semibold text-white truncate">
                    IMT Manesar, GGN
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}