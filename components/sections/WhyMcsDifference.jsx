'use client';

import { useState } from 'react';
import Link from 'next/link';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';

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

const PILLARS = [
    {
        id: 'inhouse',
        num: '01',
        tab: 'In-House Mfg',
        tag: 'ZERO OUTSOURCED CORE OPS',
        title: 'In-House Manufacturing from Wire Rod to Finished Fastener',
        description:
            'Cold heading, precision thread rolling, controlled heat treatment, and surface plating run inside our own shop floor for full batch traceability.',
        metrics: [
            { label: 'Core Stages', value: '04 Integrated' },
            { label: 'Standards', value: 'IS 1367 · ISO 898-1' },
            { label: 'Grade Range', value: 'Gr 4.6 – 12.9' },
        ],
    },
    {
        id: 'custom',
        num: '02',
        tab: 'Custom-to-Spec',
        tag: '2D / 3D CAD TO PRODUCTION',
        title: 'Custom-to-Drawing Precision Tooling & Specials',
        description:
            'Beyond our 10 standard categories, our in-house die shop develops non-standard heads, collars, knurls, and special alloys directly from customer blueprints.',
        metrics: [
            { label: 'Tolerance', value: '±0.02 mm' },
            { label: 'Product Lines', value: '10 + Bespoke' },
            { label: 'Die Shop', value: 'In-House CNC' },
        ],
    },
    {
        id: 'dualplant',
        num: '03',
        tab: 'Dual-Plant',
        tag: 'HARYANA INDUSTRIAL CORRIDOR',
        title: 'Dual-Plant Capacity Across Jhajjar & IMT Manesar',
        description:
            'Two synchronized facilities in Haryana eliminate single-site bottlenecks, scale high-volume OEM schedules, and enable rapid JIT dispatch.',
        metrics: [
            { label: 'Unit 01', value: 'MET Badli, Jhajjar' },
            { label: 'Unit 02', value: 'Sec 2A, IMT Manesar' },
            { label: 'Supply Model', value: 'JIT & Scheduled' },
        ],
    },
    {
        id: 'legacy',
        num: '04',
        tab: '30+ Years',
        tag: 'FOUNDED 12 SEPT 1993',
        title: 'Three Decades of Founder-Led Engineering Discipline',
        description:
            'Established on 12 September 1993 by R.S. Chaudhary, MCS Fasteners combines 30+ years of metallurgical expertise with high-speed automated production.',
        metrics: [
            { label: 'Founded', value: '12 Sept 1993' },
            { label: 'Founder', value: 'R.S. Chaudhary' },
            { label: 'Track Record', value: '30+ Years' },
        ],
    },
];

function CompactSchematic({ id }) {
    if (id === 'inhouse') {
        const steps = ['WIRE', 'FORGE', 'THREAD', 'HEAT'];
        return (
            <svg viewBox="0 0 360 150" fill="none" className="w-full h-auto select-none">
                <line
                    x1="45"
                    y1="75"
                    x2="315"
                    y2="75"
                    stroke="#F26B21"
                    strokeWidth="2"
                    strokeDasharray="5 4"
                />
                {steps.map((label, idx) => {
                    const cx = 48 + idx * 88;
                    return (
                        <g key={label}>
                            <circle
                                cx={cx}
                                cy="75"
                                r="28"
                                fill="#0B1F33"
                                stroke="#F26B21"
                                strokeWidth="2"
                            />
                            <text
                                x={cx}
                                y="71"
                                textAnchor="middle"
                                className="font-mono fill-accent text-[8.5px] font-bold tracking-widest"
                            >
                                0{idx + 1}
                            </text>
                            <text
                                x={cx}
                                y="84"
                                textAnchor="middle"
                                className="font-mono fill-white text-[8.5px] tracking-wider"
                            >
                                {label}
                            </text>
                        </g>
                    );
                })}
                <text
                    x="180"
                    y="134"
                    textAnchor="middle"
                    className="font-mono fill-steel-300/75 text-[9px] tracking-[0.2em]"
                >
                    CLOSED-LOOP IN-HOUSE PRODUCTION
                </text>
            </svg>
        );
    }

    if (id === 'custom') {
        return (
            <svg viewBox="0 0 360 150" fill="none" className="w-full h-auto select-none">
                <rect
                    x="52"
                    y="18"
                    width="256"
                    height="114"
                    rx="6"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                />
                <polygon
                    points="124,48 162,48 172,68 162,88 124,88 114,68"
                    stroke="#F26B21"
                    strokeWidth="2.2"
                    fill="rgba(242,107,33,0.12)"
                />
                <rect x="172" y="56" width="34" height="24" stroke="#FFFFFF" strokeWidth="1.5" />
                <rect x="206" y="61" width="52" height="14" stroke="#F26B21" strokeWidth="1.8" />
                <line x1="114" y1="34" x2="258" y2="34" stroke="#F26B21" strokeWidth="1" />
                <text
                    x="186"
                    y="29"
                    textAnchor="middle"
                    className="font-mono fill-accent text-[9px] tracking-widest"
                >
                    TOL ±0.02 MM · CAD SPEC
                </text>
                <text
                    x="180"
                    y="118"
                    textAnchor="middle"
                    className="font-mono fill-steel-300/75 text-[9px] tracking-[0.18em]"
                >
                    2D BLUEPRINT &amp; 3D STEP TO DIE
                </text>
            </svg>
        );
    }

    if (id === 'dualplant') {
        return (
            <svg viewBox="0 0 360 150" fill="none" className="w-full h-auto select-none">
                <path
                    d="M 102 72 C 150 42, 210 42, 258 72"
                    stroke="#F26B21"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                />
                <path
                    d="M 102 72 C 150 102, 210 102, 258 72"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="1.2"
                />
                <circle cx="102" cy="72" r="34" fill="#0B1F33" stroke="#F26B21" strokeWidth="2" />
                <text x="102" y="68" textAnchor="middle" className="font-mono fill-accent text-[8px] font-bold tracking-widest">
                    UNIT 01
                </text>
                <text x="102" y="81" textAnchor="middle" className="font-mono fill-white text-[10px] font-semibold">
                    JHAJJAR
                </text>
                <circle cx="258" cy="72" r="34" fill="#0B1F33" stroke="#F26B21" strokeWidth="2" />
                <text x="258" y="68" textAnchor="middle" className="font-mono fill-accent text-[8px] font-bold tracking-widest">
                    UNIT 02
                </text>
                <text x="258" y="81" textAnchor="middle" className="font-mono fill-white text-[10px] font-semibold">
                    MANESAR
                </text>
                <text
                    x="180"
                    y="134"
                    textAnchor="middle"
                    className="font-mono fill-steel-300/75 text-[9px] tracking-[0.18em]"
                >
                    SYNCHRONIZED HARYANA NCR BELT
                </text>
            </svg>
        );
    }

    return (
        <svg viewBox="0 0 360 150" fill="none" className="w-full h-auto select-none">
            <line x1="44" y1="74" x2="316" y2="74" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
            <line x1="44" y1="74" x2="296" y2="74" stroke="#F26B21" strokeWidth="2.5" />
            {[
                { x: 58, year: '1993', tag: 'FOUNDED' },
                { x: 140, year: '2005', tag: 'AUTO OEM' },
                { x: 222, year: '2018', tag: '2ND PLANT' },
                { x: 300, year: '30+ YRS', tag: '10 LINES' },
            ].map((node, i) => (
                <g key={node.year}>
                    <circle
                        cx={node.x}
                        cy="74"
                        r={i === 3 ? '9' : '6.5'}
                        fill="#0B1F33"
                        stroke="#F26B21"
                        strokeWidth="2.2"
                    />
                    <text
                        x={node.x}
                        y="53"
                        textAnchor="middle"
                        className="font-mono fill-white text-[10px] font-bold"
                    >
                        {node.year}
                    </text>
                    <text
                        x={node.x}
                        y="99"
                        textAnchor="middle"
                        className="font-mono fill-accent text-[8px] tracking-widest"
                    >
                        {node.tag}
                    </text>
                </g>
            ))}
            <text
                x="180"
                y="134"
                textAnchor="middle"
                className="font-mono fill-steel-300/75 text-[9px] tracking-[0.18em]"
            >
                EST. 12 SEPT 1993 · R.S. CHAUDHARY
            </text>
        </svg>
    );
}

export default function WhyMcsDifference() {
    const [activeIndex, setActiveIndex] = useState(0);
    const current = PILLARS[activeIndex];

    return (
        <section
            aria-labelledby="mcs-difference-heading"
            className="relative py-12 md:py-16 bg-navy-900 text-white overflow-hidden border-t border-white/10"
        >
            {/* Dot Matrix + Subtle Orange Ambient Glow */}
            <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none opacity-20"
                style={{
                    backgroundImage:
                        'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.35) 1px, transparent 0)',
                    backgroundSize: '26px 26px',
                }}
            />
            <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        'radial-gradient(ellipse 50% 65% at 78% 55%, rgba(242,107,33,0.16), transparent 70%)',
                }}
            />

            <Container className="relative z-10">
                {/* Compact Header Row */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                    <div>
                        <div className="flex items-center gap-2.5 mb-2.5">
                            <span className="w-5 h-px bg-accent" />
                            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                                The MCS Difference · 04 Pillars
                            </p>
                        </div>
                        <h2
                            id="mcs-difference-heading"
                            className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.06]"
                        >
                            Why Tier-1 OEMs <span className="text-accent">build with MCS.</span>
                        </h2>
                    </div>

                    <Link
                        href="/why-choose-us"
                        className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-steel-300 hover:text-accent transition-colors pb-1 border-b border-white/20 hover:border-accent shrink-0 self-start md:self-end"
                    >
                        Full Capabilities
                        <ArrowIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                </div>

                {/* Compact Interactive Console */}
                <div className="relative rounded-card bg-white/[0.03] backdrop-blur-md border border-white/15 shadow-2xl overflow-hidden">
                    {/* Corner Crop Marks */}
                    {/* <span className="absolute top-2.5 left-2.5 w-2.5 h-2.5 border-l border-t border-accent/75 pointer-events-none z-20" />
          <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 border-r border-t border-accent/75 pointer-events-none z-20" />
          <span className="absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-l border-b border-accent/75 pointer-events-none z-20" />
          <span className="absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-r border-b border-accent/75 pointer-events-none z-20" /> */}

                    {/* Top 4-Pillar Tab Strip */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-white/10 bg-navy-900/60">
                        {PILLARS.map((pillar, idx) => {
                            const isActive = idx === activeIndex;
                            return (
                                <button
                                    key={pillar.id}
                                    type="button"
                                    onClick={() => setActiveIndex(idx)}
                                    onMouseEnter={() => setActiveIndex(idx)}
                                    className={`relative px-4 py-3.5 sm:px-6 sm:py-4 text-left transition-all cursor-pointer border-b lg:border-b-0 ${idx % 2 === 0 ? 'border-r border-white/10' : ''
                                        } ${idx < 3 ? 'lg:border-r lg:border-white/10' : ''} ${isActive
                                            ? 'bg-white/[0.07] text-white'
                                            : 'text-steel-300/75 hover:text-white hover:bg-white/[0.03]'
                                        }`}
                                >
                                    {/* Active Bottom Accent Indicator */}
                                    <span
                                        className={`absolute inset-x-0 bottom-0 h-0.5 bg-accent transition-transform duration-300 origin-left ${isActive ? 'scale-x-100' : 'scale-x-0'
                                            }`}
                                    />
                                    {/* <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[10px] font-bold tracking-widest ${
                        isActive ? 'text-accent' : 'text-steel-300/50'
                      }`}
                    >
                      /{pillar.num}
                    </span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    )}
                  </div> */}
                                    <div className="mt-1 font-heading font-semibold text-sm sm:text-base truncate">
                                        {pillar.tab}
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Main Compact Split Stage */}
                    <div className="grid lg:grid-cols-12 items-center">
                        {/* Left 7 Cols: Title, Description & Metrics */}
                        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-9 border-b lg:border-b-0 lg:border-r border-white/10">
                            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-accent/15 border border-accent/30 mb-3.5">
                                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent font-semibold">
                                    PILLAR {current.num} · {current.tag}
                                </span>
                            </div>

                            <h3 className="font-heading font-bold text-xl sm:text-2xl lg:text-[1.75rem] text-white tracking-tight leading-snug">
                                {current.title}
                            </h3>

                            <p className="mt-2.5 text-sm sm:text-base text-steel-300/90 leading-relaxed max-w-2xl">
                                {current.description}
                            </p>

                            {/* Inline 3-Column Spec Metrics */}
                            <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-3 gap-3 sm:gap-4">
                                {current.metrics.map((m) => (
                                    <div
                                        key={m.label}
                                        className="rounded-lg bg-white/[0.03] border border-white/10 px-3 py-2.5"
                                    >
                                        <span className="block font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-steel-300/60">
                                            {m.label}
                                        </span>
                                        <span className="mt-0.5 block font-mono text-xs sm:text-sm font-semibold text-white truncate">
                                            {m.value}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right 5 Cols: Compact Live Schematic + CTA */}
                        <div className="lg:col-span-5 p-6 sm:p-8 bg-navy-900/45 flex flex-col justify-between gap-5">
                            <div className="rounded-xl bg-navy-900/90 border border-white/10 px-3 py-4">
                                <CompactSchematic id={current.id} />
                            </div>

                            <div className="flex items-center justify-between gap-3">

                                <Button
                                    href="/contact"
                                    variant="primary"
                                    size="sm"
                                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-accent px-6 py-3 font-semibold text-white shadow-lg shadow-accent/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/40 active:translate-y-0"
                                >
                                    <span className="relative z-10">Request a Quote</span>
                                    <ArrowIcon className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                                </Button>

                                <Link
                                    href="/why-choose-us"
                                    className="font-mono text-[11px] uppercase tracking-wider text-steel-300 hover:text-accent transition-colors"
                                >
                                    Why MCS →
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}