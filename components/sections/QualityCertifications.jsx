'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Container from '@/components/ui/Container';

function ArrowUpRightIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  );
}

function ZoomInIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
      <line x1="11" y1="8" x2="11" y2="14" />
      <line x1="8" y1="11" x2="14" y2="11" />
    </svg>
  );
}

function CloseIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function ChevronLeftIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

function ChevronRightIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

const CERTIFICATIONS = [
  {
    id: 'udyam-2026-27',
    code: 'UDYAM',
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
    format: 'pdf',
    number: 'ISO 45001:2018',
    name: 'Occupational Health & Safety',
    issuer: 'MCS Fasteners India Ltd',
    year: 'Certified',
    file: '/certificates/MCSFASTENERS(INDIA)LIMITEDISO45001.pdf',
    scope: 'Workplace safety, hazard control & employee protection standards',
  },
];

function CertificatePreviewCard({ cert }) {
  return (
    <div className="w-full h-full bg-[#F8FAFC] text-navy-900 p-5 flex flex-col justify-between select-none relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-2 border border-navy-900/15 pointer-events-none" />
      <div aria-hidden="true" className="absolute inset-3 border border-accent/35 pointer-events-none" />

      <div className="relative z-10 text-center pt-1">
        <span className="inline-block px-2.5 py-0.5 rounded bg-navy-900 text-white font-mono text-[8px] uppercase tracking-[0.2em]">
          OFFICIAL PDF DOSSIER
        </span>
        <p className="mt-2 font-mono text-[8.5px] uppercase tracking-[0.22em] text-steel-500">
          MCS Fasteners India Ltd
        </p>
        <div className="mt-2.5 mx-auto w-12 h-px bg-accent" />
      </div>

      <div className="relative z-10 text-center px-2">
        <div className="font-mono text-[11px] font-bold tracking-wider text-accent">
          {cert.number}
        </div>
        <h4 className="mt-1 font-heading font-bold text-sm text-navy-900 leading-snug">
          {cert.name}
        </h4>
        <p className="mt-2 text-[10px] text-steel-500 leading-relaxed line-clamp-3">
          {cert.scope}
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between pt-2.5 border-t border-navy-900/10 font-mono text-[8px] text-steel-500">
        <span>CLICK TO PREVIEW PDF</span>
        <span className="px-2 py-0.5 rounded bg-accent/15 border border-accent/40 text-[7.5px] font-bold text-accent uppercase">
          PDF
        </span>
      </div>
    </div>
  );
}

/* ── Build an absolute URL for external PDF services ──────── */
function getAbsoluteUrl(path) {
  if (typeof window === 'undefined') return path;
  try {
    return new URL(path, window.location.origin).href;
  } catch {
    return path;
  }
}

export default function QualityCertifications() {
  const [revealed, setRevealed] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [mounted, setMounted] = useState(false);
  const gridRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const el = gridRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    io.observe(el);
    const fallback = setTimeout(() => setRevealed(true), 400);
    return () => {
      io.disconnect();
      clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % CERTIFICATIONS.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex(
          (prev) => (prev - 1 + CERTIFICATIONS.length) % CERTIFICATIONS.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex]);

  const activeCert =
    lightboxIndex !== null ? CERTIFICATIONS[lightboxIndex] : null;

  const modalContent = activeCert ? (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={activeCert.name}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-navy-950/90"
        onClick={() => setLightboxIndex(null)}
      />

      {/* Centered Dialog Box */}
      <div className="relative z-10 w-full max-w-4xl my-auto">
        {/* Top Controls Bar — NO download / open-new-tab buttons */}
        <div className="flex items-center justify-between mb-3 gap-3 bg-navy-900 border border-white/15 rounded-xl px-3.5 sm:px-4 py-2.5 sm:py-3">
          <div className="min-w-0">
            <div className="font-mono text-[9px] sm:text-[10px] font-bold tracking-[0.22em] uppercase text-accent truncate">
              {activeCert.code} · {activeCert.number} · PDF DOCUMENT
            </div>
            <div className="mt-0.5 font-heading font-bold text-xs sm:text-base text-white truncate">
              {activeCert.name}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (prev) =>
                    (prev - 1 + CERTIFICATIONS.length) % CERTIFICATIONS.length
                )
              }
              aria-label="Previous certificate"
              className="grid place-items-center w-9 h-9 rounded-lg bg-white/[0.06] border border-white/15 text-white hover:bg-accent hover:border-accent transition-colors cursor-pointer"
            >
              <ChevronLeftIcon />
            </button>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((prev) => (prev + 1) % CERTIFICATIONS.length)
              }
              aria-label="Next certificate"
              className="grid place-items-center w-9 h-9 rounded-lg bg-white/[0.06] border border-white/15 text-white hover:bg-accent hover:border-accent transition-colors cursor-pointer"
            >
              <ChevronRightIcon />
            </button>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="grid place-items-center w-9 h-9 rounded-lg bg-white/[0.06] border border-white/15 text-white hover:bg-accent hover:border-accent transition-colors cursor-pointer"
            >
              <CloseIcon />
            </button>
          </div>
        </div>

        {/* Framed PDF Viewer — <object> with Google Docs fallback for mobile */}
        <div className="rounded-2xl p-2 sm:p-2.5 bg-gradient-to-br from-navy-900 via-[#15314F] to-navy-900 border border-accent/50 shadow-2xl">
          <div className="rounded-xl overflow-hidden bg-white">
            <object
              data={`${encodeURI(activeCert.file)}#toolbar=0&navpanes=0&view=FitH&scrollbar=0`}
              type="application/pdf"
              className="w-full h-[68vh] sm:h-[72vh] bg-white block"
            >
              {/* Fallback for browsers (esp. mobile) that can't render PDF natively */}
              <iframe
                key={activeCert.file}
                src={`https://docs.google.com/viewer?url=${encodeURIComponent(
                  getAbsoluteUrl(activeCert.file)
                )}&embedded=true`}
                title={`${activeCert.number} — ${activeCert.name}`}
                className="w-full h-[68vh] sm:h-[72vh] bg-white border-0 block"
              />
            </object>
          </div>
        </div>

        {/* Bottom Caption */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-steel-300/85">
          <span className="truncate">{activeCert.scope}</span>
          <span className="text-accent shrink-0">
            0{lightboxIndex + 1} / 0{CERTIFICATIONS.length} · ESC TO CLOSE
          </span>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <section
      aria-labelledby="certifications-wall-heading"
      style={{ contain: 'layout paint' }}
      className="relative py-10 md:py-12 bg-steel-50 border-t border-steel-300/80 overflow-hidden"
    >
      {/* Subtle Blueprint Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(11,31,51,0.06) 1px, transparent 0)',
          backgroundSize: '24px 24px',
        }}
      />

      <Container className="relative z-10">
        {/* ================= CENTERED HEADER ================= */}
        <header className="flex flex-col items-center text-center mb-12 lg:mb-16">
          <div className="flex items-center gap-3">
            <span className="hidden sm:block w-8 h-px bg-steel-300" />
            <span className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-3.5 py-1.5 font-mono text-[10px] font-bold tracking-[0.22em] uppercase text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              Quality &amp; Compliance
            </span>
            <span className="hidden sm:block w-8 h-px bg-steel-300" />
          </div>

          <h2
            id="certifications-wall-heading"
            className="mt-6 max-w-[26ch] font-heading font-bold text-3xl sm:text-5xl lg:text-[3.4rem] text-navy-900 tracking-tight leading-[1.04]"
          >
            Every fastener batch,{' '}
            <span className="text-accent">audited &amp; certified.</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm sm:text-base text-steel-500 leading-relaxed">
            Official compliance certificates and quality records for MCS
            Fasteners India Ltd. Tap any card to preview the certificate.
          </p>
        </header>

        {/* ================= FRAMED CERTIFICATE WALL ================= */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6"
        >
         
{CERTIFICATIONS.map((cert, idx) => {
  const isFeatured =
    cert.id === 'iatf-16949' || cert.id === 'green-report';

  return (
    <article
      key={cert.id}
      style={{
        transitionDelay: revealed
          ? `${Math.min(idx * 55, 350)}ms`
          : '0ms',
      }}
      className={`group relative flex flex-col transition-all duration-500 ${
        revealed
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-3'
      }`}
    >
      {/* Featured Certification Badge */}
      {/* {isFeatured && (
        <div className="mb-3 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#F5E8C9] border border-[#D4AF63] px-4 py-1.5 text-[9px] font-bold tracking-[0.18em] uppercase text-[#76551D] shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B78B36]" />
            Featured Certification
          </span>
        </div>
      )} */}

      <button
        type="button"
        onClick={() => setLightboxIndex(idx)}
        aria-label={`Preview ${cert.number} — ${cert.name}`}
        className={`relative block w-full rounded-[16px] p-2.5 border transition-all duration-300 ease-out cursor-pointer text-left ${
          isFeatured
            ? 'bg-gradient-to-br from-[#B78B36] via-[#E0C27A] to-[#9C722D] border-[#C49A45] shadow-xl shadow-[#B78B36]/20 group-hover:-translate-y-1.5 group-hover:shadow-2xl group-hover:shadow-[#B78B36]/30'
            : 'bg-gradient-to-br from-navy-900 via-[#15314F] to-navy-900 border-navy-900/90 group-hover:border-accent group-hover:-translate-y-1'
        }`}
      >
        <span className="absolute top-1.5 left-1.5 w-2 h-2 border-l border-t border-white/70 pointer-events-none z-20" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 border-r border-t border-white/70 pointer-events-none z-20" />

        <div className="relative rounded-[10px] overflow-hidden bg-white ring-1 ring-white/30">
          <div className="relative aspect-[4/5] overflow-hidden bg-[#F1F5F9]">
            <CertificatePreviewCard cert={cert} />

            <span className="absolute top-3 right-3 grid place-items-center w-8 h-8 rounded-full bg-navy-900/90 border border-white/20 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
              <ZoomInIcon className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </button>

      <div className="mt-4 px-1 text-center">
        <h3 className={`mt-1.5 font-heading font-bold text-base leading-snug transition-colors duration-200 ${
          isFeatured
            ? 'text-[#9C722D] group-hover:text-accent'
            : 'text-navy-900 group-hover:text-accent'
        }`}>
          {cert.name}
        </h3>

        <div className="mt-2 flex items-center justify-center gap-2 font-mono text-[9.5px] font-semibold tracking-[0.18em] uppercase text-steel-500">
          <span>{cert.year}</span>
          <span className="w-3 h-px bg-steel-300" aria-hidden="true" />
          <span className={isFeatured ? 'text-[#A47A30]' : 'text-accent'}>
            Preview Only
          </span>
        </div>
      </div>
    </article>
  );
})}

        </div>
      </Container>

      {mounted && modalContent ? createPortal(modalContent, document.body) : null}
    </section>
  );
}