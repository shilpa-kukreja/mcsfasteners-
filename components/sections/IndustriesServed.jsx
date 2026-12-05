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
            aria-hidden="true"
        >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
        </svg>
    );
}

const SECTORS = [
    {
        id: 'automotive',
        num: '01',
        span: 'lg:col-span-6 lg:row-span-2 min-h-[340px] lg:min-h-[470px]',
        featured: true,
        tag: 'FLAGSHIP OEM VERTICAL',
        title: 'Automotive & Tier-1 OEMs',
        subtitle: 'Chassis, Powertrain, Suspension & Body-in-White',
        image: '/industries/automotive.jpg',
        spec: 'Gr 8.8 / 10.9 · ISO 898-1 · PPAP',
        fasteners: ['Flange Bolt', 'Hex Bolt', 'Weld Bolt', 'Stud'],
    },
    {
        id: 'ev-mobility',
        num: '02',
        span: 'lg:col-span-3 min-h-[225px]',
        featured: false,
        tag: 'ELECTRIC DRIVE',
        title: 'EV & Mobility',
        subtitle: 'Battery Enclosures & E-Axles',
        image: '/industries/ev-mobility.jpg',
        spec: 'RoHS Trivalent Zinc · ±0.02 mm',
        fasteners: ['Allen Bolt', 'Insert & Nut'],
    },
    {
        id: 'commercial-heavy',
        num: '03',
        span: 'lg:col-span-3 min-h-[225px]',
        featured: false,
        tag: 'HEAVY DUTY',
        title: 'Commercial & Tractors',
        subtitle: 'Axles, Frames & Off-Highway',
        image: '/industries/commercial-heavy.jpg',
        spec: 'IS 1367 · High Shear Load',
        fasteners: ['Hex Bolt', 'Stud', 'Washer'],
    },
    {
        id: 'industrial-machinery',
        num: '04',
        span: 'lg:col-span-3 min-h-[225px]',
        featured: false,
        tag: 'FLUID & POWER',
        title: 'Industrial Machinery',
        subtitle: 'Gearboxes, Pumps & Valves',
        image: '/industries/industrial-machinery.jpg',
        spec: 'ASTM B7 / 4140 · Cold Rolled',
        fasteners: ['Gear Assembly', 'Lock', 'Stud'],
    },
    {
        id: 'custom-oem',
        num: '05',
        span: 'lg:col-span-3 min-h-[225px]',
        featured: false,
        tag: '2D / 3D CAD',
        title: 'Custom OEM Specials',
        subtitle: 'Bespoke Parts Built to Drawing',
        image: '/industries/custom-oem.jpg',
        spec: 'In-House Tooling · Haryana',
        fasteners: ['Special Bolt', 'Rivet'],
    },
];

function BentoTile({ sector }) {
    const [imgFailed, setImgFailed] = useState(false);

    return (
        <Link
            href="/products"
            style={{ contain: 'layout paint' }}
            className={`group relative rounded-card overflow-hidden bg-navy-900 border border-steel-300/80 hover:border-accent transition-colors duration-200 flex flex-col justify-between ${sector.span}`}
        >
            {/* GPU-Promoted Image Layer */}
            {!imgFailed ? (
                <img
                    src={sector.image}
                    alt={sector.title}
                    decoding="async"
                    onError={() => setImgFailed(true)}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] will-change-transform"
                />
            ) : (
                <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-br from-navy-900 via-[#102942] to-[#163657]"
                />
            )}

            {/* Single Lightweight Gradient Scrim */}
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-900/95 via-navy-900/50 to-navy-900/20 pointer-events-none"
            />

            {/* Corner Crop Marks */}
            {/* <span className="absolute top-2.5 left-2.5 w-2.5 h-2.5 border-l border-t border-white/30 group-hover:border-accent transition-colors duration-200 z-10 pointer-events-none" />
      <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 border-r border-t border-white/30 group-hover:border-accent transition-colors duration-200 z-10 pointer-events-none" /> */}

            {/* Top Row: Solid Translucent Badges (No backdrop-blur repaints) */}
            <div className="relative z-10 p-5 sm:p-6 flex items-center justify-between gap-2">
                {/* <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-navy-900/90 border border-white/15 font-mono text-[10px] font-semibold uppercase tracking-widest text-white">
           <span className="text-accent">/{sector.num}</span> 
          <span>{sector.tag}</span>
        </span> */}

                <span className="w-8 h-8 rounded-full bg-navy-900/85 border border-white/15 flex items-center justify-center text-white group-hover:bg-accent group-hover:border-accent transition-colors duration-200">
                    <ArrowIcon className="w-3.5 h-3.5 -rotate-45 group-hover:rotate-0 transition-transform duration-200" />
                </span>
            </div>

            {/* Bottom Content Block */}
            <div className="relative z-10 p-5 sm:p-6">
                {/* <p className="font-mono text-[10px] uppercase tracking-widest text-accent mb-1">
          {sector.spec}
        </p> */}

                <h3
                    className={`font-heading font-bold text-white tracking-tight leading-snug ${sector.featured ? 'text-2xl sm:text-4xl' : 'text-lg sm:text-xl'
                        }`}
                >
                    {sector.title}
                </h3>

                <p className="mt-1 text-xs sm:text-sm text-steel-300/90 line-clamp-2">
                    {sector.subtitle}
                </p>

                {/* Fastener Tags */}
                <div className="mt-3.5 pt-3 border-t border-white/15 flex flex-wrap items-center gap-1.5">
                    {sector.fasteners.map((item) => (
                        <span
                            key={item}
                            className="px-2 py-0.5 rounded bg-navy-900/80 border border-white/15 font-mono text-[10px] text-white/95"
                        >
                            {item}
                        </span>
                    ))}
                </div>
            </div>
        </Link>
    );
}

export default function IndustriesServed() {
    return (
        <section
            aria-labelledby="industries-bento-heading"
            className="relative py-12 md:py-16 bg-white border-t border-steel-300/80"
        >
            <Container>
                {/* Editorial Header Row */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                    <div>
                        <div className="flex items-center gap-3 mb-3">
                            <span className="w-6 h-px bg-accent" />
                            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                                Industries Served · OEM &amp; Industrial Sectors
                            </p>
                        </div>
                        <h2
                            id="industries-bento-heading"
                            className="font-heading font-bold text-3xl sm:text-5xl lg:text-[3.35rem] text-navy-900 tracking-tight leading-[1.04]"
                        >
                            Trusted across high-load{' '}
                            <span className="text-accent">industrial verticals.</span>
                        </h2>
                    </div>

                    <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3">
                        {/* <p className="text-sm text-steel-500 max-w-sm lg:text-right leading-relaxed">
                            Precision cold-forged fasteners engineered for automotive, EV,
                            heavy machinery, and bespoke OEM lines.
                        </p> */}
                        <Button
                            href="/contact"
                            variant="primary"
                            size="sm"
                            className="group inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold shadow-md shadow-accent/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/30 active:translate-y-0"
                        >
                            <span>Enquire for Your Sector</span>
                            <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Button>
                    </div>
                </div>

                {/* ── ASYMMETRIC PHOTOGRAPHIC BENTO MOSAIC ──────────────────── */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
                    {SECTORS.map((sector) => (
                        <BentoTile key={sector.id} sector={sector} />
                    ))}
                </div>
            </Container>
        </section>
    );
}