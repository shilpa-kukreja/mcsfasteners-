'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, MotionConfig } from 'framer-motion';
import Container from '@/components/ui/Container';

/* ── Inline Icons ───────────────────────────────────────────── */
function ShieldLockIcon({ className = 'w-5 h-5' }) {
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
      <rect x="9" y="11" width="6" height="5" rx="1" />
      <path d="M10 11V9a2 2 0 1 1 4 0v2" />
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

function MailIcon({ className = 'w-4 h-4' }) {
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
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function MapPinIcon({ className = 'w-4 h-4' }) {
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
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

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

const POLICY_SECTIONS = [
  { id: 'section-1', num: '01', title: 'Information We Collect' },
  { id: 'section-2', num: '02', title: 'How We Use Your Information' },
  { id: 'section-3', num: '03', title: 'Sharing of Information' },
  { id: 'section-4', num: '04', title: 'Data Security' },
  { id: 'section-5', num: '05', title: 'Your Rights' },
  { id: 'section-6', num: '06', title: 'Retention of Data' },
  { id: 'section-7', num: '07', title: 'Third-Party Links' },
  { id: 'section-8', num: '08', title: 'Updates to This Policy' },
  { id: 'section-9', num: '09', title: 'Contact Us' },
];

const QUICK_HIGHLIGHTS = [
  {
    label: 'ZERO DATA SELLING',
    value: 'Never Sold or Rented',
    note: 'We do not sell or rent your personal or business contact data.',
  },
  {
    label: 'INFRASTRUCTURE SECURITY',
    value: 'Encrypted & Restricted',
    note: 'Protected via secure servers, encryption, and strict access controls.',
  },
  {
    label: 'USER CONTROL',
    value: 'Access & Correction Rights',
    note: 'Request access, updates, or opt out of marketing anytime.',
  },
];

export default function PrivacyPolicyView() {
  const [activeId, setActiveId] = useState('section-1');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0.1 }
    );

    POLICY_SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-steel-50 min-h-screen">
        {/* ── 1. ARCHITECTURAL DARK-NAVY HERO ─────────────────────── */}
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
          <motion.div
            aria-hidden="true"
            animate={{ scale: [1, 1.06, 1], opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 65% 85% at 88% 20%, rgba(242,107,33,0.25), transparent 70%)',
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
              <span className="text-accent font-bold">Privacy Policy</span>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl"
            >
              {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.07] border border-white/15 font-mono text-[10px] uppercase tracking-[0.2em] text-accent mb-4">
                <ShieldLockIcon className="w-3.5 h-3.5 text-accent" />
                <span>Data Protection &amp; Confidentiality Governance</span>
              </div> */}

              <h1 className="font-heading font-bold text-3xl sm:text-5xl lg:text-[3.3rem] text-white tracking-tight leading-[1.04]">
                Privacy Policy
              </h1>

              <p className="mt-4 text-sm sm:text-base text-steel-300/90 leading-relaxed">
                MCS Fasteners India Ltd is committed to safeguarding the confidentiality, integrity, and security of the personal and business information shared by our customers, OEM partners, and website visitors.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-wider">
                <span className="px-3 py-1.5 rounded-lg bg-white/[0.07] border border-white/15 text-steel-200">
                  Effective Date: December 2026
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-white/[0.07] border border-white/15 text-accent">
                  9 Governance Clauses
                </span>
              </div>
            </motion.div>

            {/* 3 Quick-Trust Cards */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
              {QUICK_HIGHLIGHTS.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.12 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-2xl bg-white/[0.05] backdrop-blur-xs border border-white/10 p-5"
                >
                  <span className="block font-mono text-[9.5px] font-bold uppercase tracking-widest text-accent">
                    {item.label}
                  </span>
                  <span className="mt-1 block font-heading font-bold text-lg text-white">
                    {item.value}
                  </span>
                  <p className="mt-1.5 text-xs text-steel-300/85 leading-relaxed">
                    {item.note}
                  </p>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>

        {/* ── 2. STICKY SIDEBAR TOC + STRUCTURED LEGAL DOCUMENT ───── */}
        <section className="py-12 md:py-16">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Sticky Navigation */}
              <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
                <div className="rounded-[22px] bg-white border border-steel-300/90 p-5 shadow-xs">
                  <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-accent">
                    Policy Contents
                  </span>
                  <h2 className="mt-1 font-heading font-bold text-base text-navy-900">
                    Jump to Section
                  </h2>

                  <nav aria-label="Privacy policy sections" className="mt-3.5">
                    <ul className="space-y-1">
                      {POLICY_SECTIONS.map((sec) => {
                        const isActive = activeId === sec.id;
                        return (
                          <li key={sec.id}>
                            <a
                              href={`#${sec.id}`}
                              onClick={() => setActiveId(sec.id)}
                              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                                isActive
                                  ? 'bg-navy-900 text-white font-semibold shadow-2xs'
                                  : 'text-steel-700 hover:bg-steel-100 hover:text-navy-900'
                              }`}
                            >
                              <span
                                className={`font-mono text-[10px] font-bold ${
                                  isActive ? 'text-accent' : 'text-steel-400'
                                }`}
                              >
                                {sec.num}
                              </span>
                              <span>{sec.title}</span>
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </nav>
                </div>

                {/* Quick Privacy Contact Box */}
                <div className="rounded-[22px] bg-navy-900 text-white border border-white/10 p-6 relative overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(ellipse 75% 75% at 100% 0%, rgba(242,107,33,0.24), transparent 70%)',
                    }}
                  />
                  <div className="relative z-10">
                    <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-accent">
                      Data Privacy Desk
                    </span>
                    <h3 className="mt-1 font-heading font-bold text-lg text-white">
                      Questions About Your Data?
                    </h3>
                    <p className="mt-2 text-xs text-steel-300/90 leading-relaxed">
                      To review, update, or request removal of your records, reach out directly to our compliance desk.
                    </p>
                    <div className="mt-4 pt-4 border-t border-white/10 space-y-2 text-xs">
                      <a
                        href="mailto:mcsfasteners@gmail.com"
                        className="flex items-center gap-2 text-accent hover:underline font-semibold"
                      >
                        <MailIcon className="w-4 h-4 shrink-0" />
                        <span>mcsfasteners@gmail.com</span>
                      </a>
                      <div className="flex items-start gap-2 text-steel-300">
                        <MapPinIcon className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span>
                          Plot No. 17, Sector 2A, IMT Manesar, Haryana, India
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </aside>

              {/* Right Policy Sections */}
              <div className="lg:col-span-8 space-y-6">
                {/* 1. Information We Collect */}
                <motion.article
                  id="section-1"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45 }}
                  className="rounded-[22px] bg-white border border-steel-300/90 p-6 sm:p-8 shadow-xs scroll-mt-24"
                >
                  <div className="flex items-center gap-3 pb-4 border-b border-steel-200">
                    <span className="px-2.5 py-1 rounded-lg bg-navy-900 text-accent font-mono text-xs font-bold">
                      01
                    </span>
                    <h2 className="font-heading font-bold text-xl sm:text-2xl text-navy-900">
                      Information We Collect
                    </h2>
                  </div>

                  <p className="mt-4 text-xs sm:text-sm text-steel-600 leading-relaxed">
                    We collect and process the following types of information:
                  </p>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-xl bg-steel-50 border border-steel-200/90 p-4">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
                        1.1 Personal Information
                      </span>
                      <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-navy-900">
                        <li className="flex items-start gap-2">
                          <span className="w-4 h-4 rounded bg-navy-900 text-accent flex items-center justify-center shrink-0 mt-0.5">
                            <CheckIcon className="w-2.5 h-2.5" />
                          </span>
                          <span>Name, address, email address, phone number.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="w-4 h-4 rounded bg-navy-900 text-accent flex items-center justify-center shrink-0 mt-0.5">
                            <CheckIcon className="w-2.5 h-2.5" />
                          </span>
                          <span>
                            Job title and company details (for business inquiries).
                          </span>
                        </li>
                      </ul>
                    </div>

                    <div className="rounded-xl bg-steel-50 border border-steel-200/90 p-4">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
                        1.2 Transaction Information
                      </span>
                      <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-navy-900">
                        <li className="flex items-start gap-2">
                          <span className="w-4 h-4 rounded bg-navy-900 text-accent flex items-center justify-center shrink-0 mt-0.5">
                            <CheckIcon className="w-2.5 h-2.5" />
                          </span>
                          <span>Details of orders and payments.</span>
                        </li>
                      </ul>
                    </div>

                    <div className="rounded-xl bg-steel-50 border border-steel-200/90 p-4">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
                        1.3 Technical Information
                      </span>
                      <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-navy-900">
                        <li className="flex items-start gap-2">
                          <span className="w-4 h-4 rounded bg-navy-900 text-accent flex items-center justify-center shrink-0 mt-0.5">
                            <CheckIcon className="w-2.5 h-2.5" />
                          </span>
                          <span>
                            IP address, browser type, operating system, and other technical data when you visit our website.
                          </span>
                        </li>
                      </ul>
                    </div>

                    <div className="rounded-xl bg-steel-50 border border-steel-200/90 p-4">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
                        1.4 Cookies
                      </span>
                      <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-navy-900">
                        <li className="flex items-start gap-2">
                          <span className="w-4 h-4 rounded bg-navy-900 text-accent flex items-center justify-center shrink-0 mt-0.5">
                            <CheckIcon className="w-2.5 h-2.5" />
                          </span>
                          <span>
                            Cookies and similar technologies to improve website functionality and user experience. Refer to our Cookie Policy for more details.
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </motion.article>

                {/* 2. How We Use Your Information */}
                <motion.article
                  id="section-2"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45 }}
                  className="rounded-[22px] bg-white border border-steel-300/90 p-6 sm:p-8 shadow-xs scroll-mt-24"
                >
                  <div className="flex items-center gap-3 pb-4 border-b border-steel-200">
                    <span className="px-2.5 py-1 rounded-lg bg-navy-900 text-accent font-mono text-xs font-bold">
                      02
                    </span>
                    <h2 className="font-heading font-bold text-xl sm:text-2xl text-navy-900">
                      How We Use Your Information
                    </h2>
                  </div>

                  <p className="mt-4 text-xs sm:text-sm text-steel-600 leading-relaxed">
                    We collect and process your information for the following operational and compliance purposes:
                  </p>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-xl bg-steel-50 border border-steel-200/90 p-4">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
                        2.1 Business Operations
                      </span>
                      <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-navy-900">
                        <li className="flex items-start gap-2">
                          <span className="w-4 h-4 rounded bg-accent text-white flex items-center justify-center shrink-0 mt-0.5">
                            <CheckIcon className="w-2.5 h-2.5" />
                          </span>
                          <span>To process and fulfill orders.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="w-4 h-4 rounded bg-accent text-white flex items-center justify-center shrink-0 mt-0.5">
                            <CheckIcon className="w-2.5 h-2.5" />
                          </span>
                          <span>
                            To communicate regarding products and services.
                          </span>
                        </li>
                      </ul>
                    </div>

                    <div className="rounded-xl bg-steel-50 border border-steel-200/90 p-4">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
                        2.2 Marketing
                      </span>
                      <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-navy-900">
                        <li className="flex items-start gap-2">
                          <span className="w-4 h-4 rounded bg-accent text-white flex items-center justify-center shrink-0 mt-0.5">
                            <CheckIcon className="w-2.5 h-2.5" />
                          </span>
                          <span>
                            To share relevant product updates, catalog announcements, and service communications (subject to your consent).
                          </span>
                        </li>
                      </ul>
                    </div>

                    <div className="rounded-xl bg-steel-50 border border-steel-200/90 p-4">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
                        2.3 Website Improvement
                      </span>
                      <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-navy-900">
                        <li className="flex items-start gap-2">
                          <span className="w-4 h-4 rounded bg-accent text-white flex items-center justify-center shrink-0 mt-0.5">
                            <CheckIcon className="w-2.5 h-2.5" />
                          </span>
                          <span>
                            To analyze website traffic and enhance user experience.
                          </span>
                        </li>
                      </ul>
                    </div>

                    <div className="rounded-xl bg-steel-50 border border-steel-200/90 p-4">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
                        2.4 Legal Compliance
                      </span>
                      <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-navy-900">
                        <li className="flex items-start gap-2">
                          <span className="w-4 h-4 rounded bg-accent text-white flex items-center justify-center shrink-0 mt-0.5">
                            <CheckIcon className="w-2.5 h-2.5" />
                          </span>
                          <span>
                            To comply with applicable laws and regulations.
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </motion.article>

                {/* 3. Sharing of Information */}
                <motion.article
                  id="section-3"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45 }}
                  className="rounded-[22px] bg-white border border-steel-300/90 p-6 sm:p-8 shadow-xs scroll-mt-24"
                >
                  <div className="flex items-center gap-3 pb-4 border-b border-steel-200">
                    <span className="px-2.5 py-1 rounded-lg bg-navy-900 text-accent font-mono text-xs font-bold">
                      03
                    </span>
                    <h2 className="font-heading font-bold text-xl sm:text-2xl text-navy-900">
                      Sharing of Information
                    </h2>
                  </div>

                  <div className="mt-4 rounded-xl bg-navy-900 text-white px-4 py-3 text-xs sm:text-sm font-medium">
                    We do <span className="text-accent font-bold">not</span> sell or rent your personal information. However, we may share your information with:
                  </div>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-xl bg-steel-50 border border-steel-200/90 p-4">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
                        3.1 Service Providers
                      </span>
                      <p className="mt-2 text-xs sm:text-sm text-navy-900 leading-relaxed">
                        Third-party service providers who assist us with logistics, payment processing, and marketing.
                      </p>
                    </div>

                    <div className="rounded-xl bg-steel-50 border border-steel-200/90 p-4">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
                        3.2 Legal Authorities
                      </span>
                      <p className="mt-2 text-xs sm:text-sm text-navy-900 leading-relaxed">
                        Government or regulatory bodies as required by law.
                      </p>
                    </div>
                  </div>
                </motion.article>

                {/* 4. Data Security & 5. Your Rights */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.article
                    id="section-4"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45 }}
                    className="rounded-[22px] bg-white border border-steel-300/90 p-6 sm:p-7 shadow-xs scroll-mt-24"
                  >
                    <div className="flex items-center gap-3 pb-4 border-b border-steel-200">
                      <span className="px-2.5 py-1 rounded-lg bg-navy-900 text-accent font-mono text-xs font-bold">
                        04
                      </span>
                      <h2 className="font-heading font-bold text-xl text-navy-900">
                        Data Security
                      </h2>
                    </div>

                    <ul className="mt-4 space-y-3 text-xs sm:text-sm text-navy-900">
                      {[
                        'Secure servers and encryption technologies.',
                        'Regular updates to our IT infrastructure.',
                        'Restricted access to personal information.',
                      ].map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span className="w-5 h-5 rounded-md bg-accent text-white flex items-center justify-center shrink-0 mt-0.5">
                            <CheckIcon className="w-3 h-3" />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.article>

                  <motion.article
                    id="section-5"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: 0.06 }}
                    className="rounded-[22px] bg-white border border-steel-300/90 p-6 sm:p-7 shadow-xs scroll-mt-24"
                  >
                    <div className="flex items-center gap-3 pb-4 border-b border-steel-200">
                      <span className="px-2.5 py-1 rounded-lg bg-navy-900 text-accent font-mono text-xs font-bold">
                        05
                      </span>
                      <h2 className="font-heading font-bold text-xl text-navy-900">
                        Your Rights
                      </h2>
                    </div>

                    <p className="mt-3.5 text-xs text-steel-600">
                      You have the right to:
                    </p>

                    <ul className="mt-2.5 space-y-2.5 text-xs sm:text-sm text-navy-900">
                      {[
                        'Access and review the personal information we hold about you.',
                        'Request corrections to your information.',
                        'Withdraw consent for marketing communications.',
                        'To exercise your rights, please contact us.',
                      ].map((right) => (
                        <li key={right} className="flex items-start gap-2.5">
                          <span className="w-5 h-5 rounded-md bg-navy-900 text-accent flex items-center justify-center shrink-0 mt-0.5">
                            <CheckIcon className="w-3 h-3" />
                          </span>
                          <span>{right}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                </div>

                {/* 6. Retention, 7. Third-Party Links & 8. Updates */}
                <motion.article
                  id="section-6"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45 }}
                  className="rounded-[22px] bg-white border border-steel-300/90 p-6 sm:p-8 shadow-xs scroll-mt-24 space-y-6"
                >
                  <div>
                    <div className="flex items-center gap-3 pb-3 border-b border-steel-200">
                      <span className="px-2.5 py-1 rounded-lg bg-navy-900 text-accent font-mono text-xs font-bold">
                        06
                      </span>
                      <h2 className="font-heading font-bold text-xl text-navy-900">
                        Retention of Data
                      </h2>
                    </div>
                    <p className="mt-3 text-xs sm:text-sm text-steel-600">
                      We retain your data only for as long as necessary to:
                    </p>
                    <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-navy-900">
                      <li className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded bg-accent text-white flex items-center justify-center shrink-0 mt-0.5">
                          <CheckIcon className="w-2.5 h-2.5" />
                        </span>
                        <span>
                          Fulfill the purposes outlined in this Privacy Policy.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-4 h-4 rounded bg-accent text-white flex items-center justify-center shrink-0 mt-0.5">
                          <CheckIcon className="w-2.5 h-2.5" />
                        </span>
                        <span>Comply with legal obligations.</span>
                      </li>
                    </ul>
                  </div>

                  <div id="section-7" className="scroll-mt-24 pt-2">
                    <div className="flex items-center gap-3 pb-3 border-b border-steel-200">
                      <span className="px-2.5 py-1 rounded-lg bg-navy-900 text-accent font-mono text-xs font-bold">
                        07
                      </span>
                      <h2 className="font-heading font-bold text-xl text-navy-900">
                        Third-Party Links
                      </h2>
                    </div>
                    <p className="mt-3 text-xs sm:text-sm text-steel-700 leading-relaxed">
                      Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these websites. We recommend reviewing their privacy policies before sharing your information.
                    </p>
                  </div>

                  <div id="section-8" className="scroll-mt-24 pt-2">
                    <div className="flex items-center gap-3 pb-3 border-b border-steel-200">
                      <span className="px-2.5 py-1 rounded-lg bg-navy-900 text-accent font-mono text-xs font-bold">
                        08
                      </span>
                      <h2 className="font-heading font-bold text-xl text-navy-900">
                        Updates to This Policy
                      </h2>
                    </div>
                    <p className="mt-3 text-xs sm:text-sm text-steel-700 leading-relaxed">
                      We may update this Privacy Policy periodically to reflect changes in our practices or for other operational, legal, or regulatory reasons. Any changes will be posted on this page with an updated effective date.
                    </p>
                  </div>
                </motion.article>

                {/* 9. Contact Us & Trust Closing */}
                <motion.article
                  id="section-9"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45 }}
                  className="rounded-[24px] bg-navy-900 text-white border border-white/10 p-6 sm:p-9 relative overflow-hidden scroll-mt-24"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(ellipse 65% 80% at 95% 15%, rgba(242,107,33,0.26), transparent 70%)',
                    }}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                      <span className="px-2.5 py-1 rounded-lg bg-accent text-white font-mono text-xs font-bold">
                        09
                      </span>
                      <h2 className="font-heading font-bold text-xl sm:text-2xl text-white">
                        Contact Us
                      </h2>
                    </div>

                    <p className="mt-4 text-xs sm:text-sm text-steel-300/90 leading-relaxed">
                      If you have any questions or concerns about this Privacy Policy, please contact us:
                    </p>

                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl bg-white/[0.05] border border-white/10 p-5 text-xs sm:text-sm">
                      <div>
                        <span className="block font-mono text-[9.5px] font-bold uppercase tracking-widest text-accent">
                          ORGANIZATION &amp; ADDRESS
                        </span>
                        <p className="mt-1 font-heading font-bold text-base text-white">
                          MCS Fasteners
                        </p>
                        <p className="mt-1 text-steel-200 leading-relaxed">
                          Plot No. 17, Sector 2A, IMT Manesar, Haryana, India
                        </p>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <span className="block font-mono text-[9.5px] font-bold uppercase tracking-widest text-accent">
                            OFFICIAL EMAIL
                          </span>
                          <a
                            href="mailto:mcsfasteners@gmail.com"
                            className="mt-1 inline-block font-semibold text-white hover:text-accent transition-colors"
                          >
                            mcsfasteners@gmail.com
                          </a>
                        </div>

                        <div>
                          <span className="block font-mono text-[9.5px] font-bold uppercase tracking-widest text-accent">
                            PHONE SUPPORT
                          </span>
                          <Link
                            href="/contact"
                            className="mt-1 inline-flex items-center gap-1.5 text-steel-200 hover:text-accent transition-colors"
                          >
                            <span>Available via Contact &amp; RFQ Desk</span>
                            <ArrowIcon className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>

                    <p className="mt-6 pt-5 border-t border-white/10 text-xs sm:text-sm text-steel-200 font-medium">
                      Thank you for trusting <strong className="text-white">MCS Fasteners</strong>. We are committed to maintaining the confidentiality and security of your information.
                    </p>
                  </div>
                </motion.article>
              </div>
            </div>
          </Container>
        </section>
      </div>
    </MotionConfig>
  );
}