'use client';

import { useState, useMemo, useEffect } from 'react';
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

function ShieldCheckIcon({ className = 'w-5 h-5' }) {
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
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

function MicroscopeIcon({ className = 'w-5 h-5' }) {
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
      <path d="M6 18h8" />
      <path d="M3 22h18" />
      <path d="M14 22a7 7 0 1 0 0-14h-1" />
      <path d="M9 14h2" />
      <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z" />
      <path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
    </svg>
  );
}

function ClipboardCheckIcon({ className = 'w-5 h-5' }) {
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
      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="m9 14 2 2 4-4" />
    </svg>
  );
}

function AwardIcon({ className = 'w-5 h-5' }) {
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
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  );
}

function EyeIcon({ className = 'w-3.5 h-3.5' }) {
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
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function CheckIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function XIcon({ className = 'w-4 h-4' }) {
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
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

/* ── Quality-Related PDF Certificates (Preview Only) ────────── */
const QUALITY_CERTIFICATES = [
  {
    id: 'udyam-2026-27',
    code: 'UDYAM',
    tag: 'MSME REGISTRATION',
    format: 'pdf',
    number: 'UDYAM-HR-05-0018573',
    name: 'Udyam Registration Certificate',
    issuer: 'MSME · Govt. of India',
    year: '2026–2027',
    file: '/certificates/Udyamcertificate2026-2027.pdf',
    scope: 'Registered enterprise manufacturing precision industrial & automotive fasteners',
  },
  {
    id: 'iatf-16949',
    code: 'IATF',
    tag: 'QMS & PPAP',
    format: 'pdf',
    number: 'IATF 16949:2016',
    name: 'Automotive Quality Standard',
    issuer: 'Automotive Quality Certification',
    year: 'Valid 08.05.28',
    file: '/certificates/IATFcertificate08.05.28.pdf',
    scope: 'Zero-defect PPAP & statistical process control for OEM & Tier-1 lines',
  },
  {
    id: 'bis-hex-bolt',
    code: 'BIS',
    tag: 'FASTENER SPEC',
    format: 'pdf',
    number: 'IS 1367 · HEX BOLTS',
    name: 'BIS Hexagon Bolt Licence',
    issuer: 'Bureau of Indian Standards',
    year: 'Certified',
    file: '/certificates/BISHexBolt.pdf',
    scope: 'Verified mechanical & dimensional compliance for hexagon head fasteners',
  },
  {
    id: 'green-report',
    code: 'GREEN',
    tag: 'SUSTAINABILITY',
    format: 'pdf',
    number: 'MACE GREEN AUDIT',
    name: 'Green & Sustainability Report',
    issuer: 'Environmental Compliance Audit',
    year: 'Latest Report',
    file: '/certificates/LatestMACEGREENReport.pdf',
    scope: 'Resource efficiency, emissions & eco-conscious plant operations',
  },
  {
    id: 'iso-14001',
    code: 'ISO 14001',
    tag: 'ENVIRONMENT',
    format: 'pdf',
    number: 'ISO 14001:2015',
    name: 'Environmental Management System',
    issuer: 'MCS Fasteners India Ltd',
    year: 'Certified',
    file: '/certificates/MCSFASTENERS(INDIA)LIMITEDISO14001.pdf',
    scope: 'Structured environmental management across Haryana manufacturing units',
  },
  {
    id: 'iso-45001',
    code: 'ISO 45001',
    tag: 'SAFETY',
    format: 'pdf',
    number: 'ISO 45001:2018',
    name: 'Occupational Health & Safety',
    issuer: 'MCS Fasteners India Ltd',
    year: 'Certified',
    file: '/certificates/MCSFASTENERS(INDIA)LIMITEDISO45001.pdf',
    scope: 'Workplace safety, hazard control & employee protection standards',
  },
];

const CERT_FILTERS = [
  { id: 'all', label: 'All Certificates (6)' },
  { id: 'UDYAM', label: 'Udyam' },
  { id: 'IATF', label: 'IATF 16949' },
  { id: 'BIS', label: 'BIS IS 1367' },
  { id: 'GREEN', label: 'Green Audit' },
  { id: 'ISO 14001', label: 'ISO 14001' },
  { id: 'ISO 45001', label: 'ISO 45001' },
];

const QUALITY_GATES = [
  {
    step: 'GATE 01',
    title: 'Raw Material & Wire Lot Verification',
    badge: 'INCOMING QC',
    summary:
      'Every incoming wire coil and bar lot is checked against specification certificates, surface condition, and heat/lot identity before entering cold-forging.',
    checks: [
      'Heat-number & mill batch verification prior to shop-floor release',
      'Surface & diameter checks to prevent forging seams or splits',
      'Segregated lot tagging so raw stock stays traceable end-to-end',
    ],
  },
  {
    step: 'GATE 02',
    title: 'In-Process Cold-Forging & Thread Rolling',
    badge: 'SHOP-FLOOR SPC',
    summary:
      'Continuous first-piece and patrol checks during multi-station cold-forming and thread rolling catch dimensional drift early before bulk runs accumulate.',
    checks: [
      'Head, shank, flange & critical geometry checks against CAD/drawing',
      'Thread pitch & Go / No-Go gauge verification during rolling runs',
      'Tooling wear monitoring to preserve grain flow and surface integrity',
    ],
  },
  {
    step: 'GATE 03',
    title: 'Heat Treatment & Mechanical Lab Validation',
    badge: 'IN-HOUSE LAB',
    summary:
      'Hardness and mechanical integrity are verified in our in-house quality control lab so every batch meets its required strength and performance target.',
    checks: [
      'Core & surface hardness verification across heat-treated lots',
      'Mechanical & functional checks aligned with customer/OEM standards',
      'Immediate hold & disposition protocol for any out-of-spec lot',
    ],
  },
  {
    step: 'GATE 04',
    title: 'Final Inspection, MTC & Traceability Release',
    badge: 'DISPATCH READY',
    summary:
      'Finished lots undergo final pre-dispatch verification, packaging checks, and batch traceability documentation before shipping to OEM plants.',
    checks: [
      'Pre-dispatch visual, dimensional & count verification',
      'Lot-linked traceability from raw coil to packed OEM cartons',
      'Support for PPAP submissions, inspection reports & MTC records',
    ],
  },
];

const LAB_MATRIX = [
  {
    area: 'Dimensional & Thread Metrology',
    method: 'Precision gauges, micrometers, calipers & Go / No-Go thread gauges',
    purpose: 'Confirms critical head/shank dimensions, concentricity & thread fit',
  },
  {
    area: 'Hardness & Heat-Treatment Check',
    method: 'Calibrated hardness testing & batch sampling',
    purpose: 'Validates heat-treatment uniformity and mechanical strength grade',
  },
  {
    area: 'Metallurgical & Lot Traceability',
    method: 'Heat-lot tracking, batch logs & in-house lab inspection records',
    purpose: 'Links every dispatched lot back to raw material heat & process run',
  },
  {
    area: 'OEM PPAP & Documentation',
    method: 'First-article inspection (FAI), dimensional reports & sample lots',
    purpose: 'Supports smooth OEM part approval and recurring supply audits',
  },
];

const QUALITY_STANDARDS = [
  {
    icon: ShieldCheckIcon,
    title: 'Zero-Defect Mindset',
    desc: 'Structured checkpoints at receiving, forging, heat treatment, and pre-dispatch prevent defects from reaching customer assembly lines.',
  },
  {
    icon: MicroscopeIcon,
    title: 'In-House Quality Control Lab',
    desc: 'Dedicated inspection and testing workflows right inside our manufacturing ecosystem for fast turnaround without external bottlenecks.',
  },
  {
    icon: ClipboardCheckIcon,
    title: 'Full Metallurgical Traceability',
    desc: 'Clear lot identification across raw material, cold-forging, heat treatment, and dispatch ensures accountability on every order.',
  },
];

const OEM_ASSURANCE_POINTS = [
  'IATF 16949:2016 automotive quality & PPAP discipline',
  'BIS IS 1367 hexagon bolt compliance',
  'ISO 14001 & ISO 45001 certified environment & safety systems',
  'Udyam-registered MSME enterprise (Govt. of India)',
  'In-house quality control lab with full batch & lot traceability',
  'Dual-plant manufacturing across IMT Manesar & MET Badli',
];

export default function QualityPageView() {
  const [activeGateIndex, setActiveGateIndex] = useState(0);
  const [certFilter, setCertFilter] = useState('all');
  const [previewCert, setPreviewCert] = useState(null);

  const currentGate = QUALITY_GATES[activeGateIndex] || QUALITY_GATES[0];

  const visibleCertificates = useMemo(() => {
    if (certFilter === 'all') return QUALITY_CERTIFICATES;
    return QUALITY_CERTIFICATES.filter((c) => c.code === certFilter);
  }, [certFilter]);

  useEffect(() => {
    if (!previewCert) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewCert]);

  return (
    <div className="bg-steel-50 min-h-screen">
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

        <Container className="relative z-10 py-12 md:py-12">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-steel-300/75 mb-4"
          >
            <Link href="/" className="hover:text-accent transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-accent font-bold">Quality &amp; Lab</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <h1 className="font-heading font-bold text-3xl sm:text-5xl lg:text-[3.35rem] text-white tracking-tight leading-[1.04]">
                Engineered for Zero-Defect OEM Reliability
              </h1>

              <p className="mt-4 text-sm sm:text-base text-steel-300/90 max-w-2xl leading-relaxed">
                Every fastener, flange bolt, gear assembly, and custom CAD special from MCS Fasteners India Ltd is backed by multi-gate shop-floor inspection, in-house quality control labs, and verified quality certifications.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Request PPAP / MTC Details</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </Link>
                <a
                  href="#quality-certificates"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-btn bg-white/[0.07] hover:bg-white/[0.14] border border-white/15 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Preview Quality Certificates</span>
                </a>
              </div>
            </div>

            {/* Quality KPI Tiles */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-3 font-mono">
              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                <span className="block text-[9px] uppercase tracking-widest text-steel-300/65">
                  QUALITY STANDARD
                </span>
                <span className="mt-1 block text-lg sm:text-xl font-bold text-accent">
                  IATF 16949
                </span>
                <span className="block text-[10px] text-steel-300/70 mt-0.5">
                  Valid 08.05.28
                </span>
              </div>

              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                <span className="block text-[9px] uppercase tracking-widest text-steel-300/65">
                  FASTENER BIS
                </span>
                <span className="mt-1 block text-lg sm:text-xl font-bold text-white">
                  IS 1367
                </span>
                <span className="block text-[10px] text-emerald-300 mt-0.5">
                  Hexagon Bolts
                </span>
              </div>

              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                <span className="block text-[9px] uppercase tracking-widest text-steel-300/65">
                  ENVIRONMENT
                </span>
                <span className="mt-1 block text-lg sm:text-xl font-bold text-white">
                  ISO 14001
                </span>
                <span className="block text-[10px] text-emerald-300 mt-0.5">
                  Certified
                </span>
              </div>

              <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4">
                <span className="block text-[9px] uppercase tracking-widest text-steel-300/65">
                  CONTROL GATES
                </span>
                <span className="mt-1 block text-lg sm:text-xl font-bold text-accent">
                  04 STAGES
                </span>
                <span className="block text-[10px] text-steel-300/70 mt-0.5">
                  Wire to Dispatch
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 2. QUALITY-RELATED PDF CERTIFICATES SHOWCASE ────────── */}
      <section id="quality-certificates" className="py-12 md:py-12">
        <Container>
          <div className="rounded-[24px] bg-white border border-steel-300/90 p-6 sm:p-10 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-steel-300/70">
              <div>
                <h2 className="mt-1 font-heading font-bold text-2xl sm:text-3xl text-navy-900 tracking-tight">
                  Quality Certifications &amp; Standards
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {CERT_FILTERS.map((tab) => {
                  const active = certFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCertFilter(tab.id)}
                      className={`px-3.5 py-2 rounded-btn font-mono text-[10px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                        active
                          ? 'bg-navy-900 text-white border-navy-900'
                          : 'bg-steel-50 text-navy-900 border-steel-300/80 hover:border-accent hover:text-accent'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              {visibleCertificates.map((cert) => (
                <article
                  key={cert.id}
                  className="group rounded-2xl bg-gradient-to-b from-steel-50 to-white border border-steel-300/90 hover:border-accent p-5 sm:p-6 flex flex-col justify-between transition-all shadow-xs hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-navy-900 text-accent font-mono text-[9.5px] font-bold uppercase tracking-wider">
                        <AwardIcon className="w-3.5 h-3.5" />
                        <span>{cert.code}</span>
                      </span>
                    </div>

                    <div className="inline-block font-mono text-[9.5px] font-bold uppercase tracking-widest text-steel-500 bg-white border border-steel-200 px-2.5 py-1 rounded mb-2">
                      {cert.number} · {cert.tag}
                    </div>

                    <h3 className="mt-1 font-heading font-bold text-lg text-navy-900 group-hover:text-accent transition-colors">
                      {cert.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-navy-800/80">
                      {cert.issuer}
                    </p>
                    <p className="mt-2.5 text-xs text-steel-600 leading-relaxed">
                      {cert.scope}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-steel-200 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setPreviewCert(cert)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-btn bg-navy-900 group-hover:bg-accent text-white font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <EyeIcon />
                      <span>Preview Certificate</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ── 3. THREE QUALITY PILLARS ─────────────────────────────── */}
      <section className="pb-12 md:pb-12">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {QUALITY_STANDARDS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[20px] bg-white border border-steel-300/90 hover:border-accent p-6 sm:p-7 shadow-sm transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-navy-900 text-accent flex items-center justify-center mb-4">
                    <Icon />
                  </div>
                  <h2 className="font-heading font-bold text-lg text-navy-900">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-steel-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── 4. INTERACTIVE 4-GATE INSPECTION WORKFLOW ────────────── */}
      <section className="pb-14 md:pb-14">
        <Container>
          <div className="rounded-[24px] bg-white border border-steel-300/90 p-6 sm:p-10 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-steel-300/70">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                  End-to-End Quality Protocol
                </span>
                <h2 className="mt-1 font-heading font-bold text-2xl sm:text-3xl text-navy-900 tracking-tight">
                  Four-Gate Inspection &amp; Control Sequence
                </h2>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3">
              {QUALITY_GATES.map((gate, idx) => {
                const selected = idx === activeGateIndex;
                return (
                  <button
                    key={gate.step}
                    type="button"
                    onClick={() => setActiveGateIndex(idx)}
                    className={`text-left rounded-xl p-4 border transition-all cursor-pointer ${
                      selected
                        ? 'bg-navy-900 text-white border-accent shadow-md'
                        : 'bg-steel-50 text-navy-900 border-steel-300/80 hover:border-accent'
                    }`}
                  >
                    <span
                      className={`block font-mono text-[9.5px] font-bold uppercase tracking-widest ${
                        selected ? 'text-accent' : 'text-steel-500'
                      }`}
                    >
                      {gate.step}
                    </span>
                    <span className="mt-1 block font-heading font-bold text-sm sm:text-base leading-snug">
                      {gate.title}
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
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7">
                  <span className="inline-block px-2.5 py-0.5 rounded bg-accent text-white font-mono text-[9.5px] font-bold uppercase tracking-widest mb-2.5">
                    {currentGate.step} · {currentGate.badge}
                  </span>
                  <h3 className="font-heading font-bold text-xl sm:text-2xl text-white">
                    {currentGate.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-steel-300/90 leading-relaxed">
                    {currentGate.summary}
                  </p>
                </div>

                <div className="lg:col-span-5 rounded-xl bg-white/[0.05] border border-white/10 p-4 sm:p-5">
                  <span className="block font-mono text-[9.5px] font-bold uppercase tracking-widest text-accent mb-3">
                    Key Verification Controls
                  </span>
                  <ul className="space-y-2.5 text-xs text-steel-200">
                    {currentGate.checks.map((check) => (
                      <li key={check} className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded bg-accent text-white flex items-center justify-center shrink-0 mt-0.5">
                          <CheckIcon className="w-2.5 h-2.5" />
                        </span>
                        <span>{check}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 5. LAB CAPABILITY MATRIX & OEM COMPLIANCE CTA ───────── */}
      <section className="pb-16 md:pb-16">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            <div className="lg:col-span-7 rounded-[24px] bg-white border border-steel-300/90 p-6 sm:p-8 shadow-sm">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                Testing &amp; Metrology Scope
              </span>
              <h2 className="mt-1 font-heading font-bold text-2xl text-navy-900 tracking-tight">
                Quality Lab &amp; Verification Capabilities
              </h2>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-steel-300 font-mono text-[9.5px] uppercase tracking-widest text-steel-500">
                      <th className="py-2.5 pr-3">Inspection Domain</th>
                      <th className="py-2.5 px-3">Method / Control</th>
                      <th className="py-2.5 pl-3">OEM Outcome</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-steel-200 text-xs sm:text-sm">
                    {LAB_MATRIX.map((row) => (
                      <tr key={row.area} className="align-top">
                        <td className="py-3.5 pr-3 font-heading font-bold text-navy-900">
                          {row.area}
                        </td>
                        <td className="py-3.5 px-3 text-steel-600">{row.method}</td>
                        <td className="py-3.5 pl-3 text-navy-900 font-medium">
                          {row.purpose}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-[24px] bg-navy-900 text-white border border-white/10 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 70% 70% at 100% 0%, rgba(242,107,33,0.22), transparent 70%)',
                }}
              />

              <div className="relative z-10">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                  OEM Supplier Assurance
                </span>
                <h2 className="mt-1 font-heading font-bold text-2xl text-white tracking-tight">
                  Built for Audits, PPAP &amp; Repeat Orders
                </h2>

                <ul className="mt-5 space-y-3 text-xs sm:text-sm text-steel-200">
                  {OEM_ASSURANCE_POINTS.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-md bg-accent text-white flex items-center justify-center shrink-0 mt-0.5">
                        <CheckIcon className="w-3 h-3" />
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Request Quality / PPAP Info</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/about"
                  className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-steel-300 hover:text-white transition-colors"
                >
                  About Our Plants →
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── CENTERED VIEWPORT PDF PREVIEW MODAL (NO DOWNLOAD) ───── */}
      {previewCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewCert.name}
          onClick={() => setPreviewCert(null)}
          className="fixed inset-0 z-[9999] bg-navy-950/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl my-auto rounded-[22px] bg-white text-navy-900 border border-steel-300 shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-4 bg-navy-900 text-white flex items-center justify-between gap-3">
              <div>
                <span className="font-mono text-[9.5px] font-bold uppercase tracking-widest text-accent">
                  {previewCert.code} · {previewCert.number} · Preview Only
                </span>
                <h3 className="font-heading font-bold text-lg sm:text-xl text-white">
                  {previewCert.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-accent text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <XIcon />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              <div className="rounded-xl border border-steel-300 overflow-hidden bg-steel-100 h-[440px] sm:h-[500px]">
                <iframe
                  src={`${previewCert.file}#toolbar=0&navpanes=0&scrollbar=1`}
                  title={previewCert.name}
                  className="w-full h-full border-0"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl bg-steel-50 border border-steel-200 p-4 text-xs">
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-wider text-steel-500">
                    ISSUING AUTHORITY
                  </span>
                  <span className="font-semibold text-navy-900 mt-0.5 block">
                    {previewCert.issuer}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-wider text-steel-500">
                    VALIDITY / STATUS
                  </span>
                  <span className="font-semibold text-emerald-700 mt-0.5 block">
                    {previewCert.year}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-wider text-steel-500">
                    CERTIFIED SCOPE
                  </span>
                  <span className="font-medium text-navy-900 mt-0.5 block">
                    {previewCert.scope}
                  </span>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  className="px-5 py-2.5 rounded-btn bg-navy-900 hover:bg-accent text-white font-mono text-[10.5px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}