'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import Container from '@/components/ui/Container';
import { siteConfig } from '@/lib/site-config';

/* ── Icons ──────────────────────────────── */
function PhoneIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
function MailIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}
function PinIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
function ArrowIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}
function ArrowUpIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="12" y1="19" x2="12" y2="5" />
      <polyline points="5 12 12 5 19 12" />
    </svg>
  );
}
function PlusIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}
function MinusIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}
function LinkedInIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.28V1.72C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}
function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}
function TwitterIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.13 1.38C1.35 2.68.93 3.35.63 4.14.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13.67.67 1.34 1.08 2.13 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56.79-.3 1.46-.72 2.13-1.38.67-.67 1.08-1.34 1.38-2.13.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91-.3-.79-.72-1.46-1.38-2.13C21.32 1.35 20.65.93 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-10.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" />
    </svg>
  );
}

const socialIcons = {
  linkedin: LinkedInIcon,
  twitter: TwitterIcon,
  instagram: InstagramIcon,
  whatsapp: WhatsAppIcon,
};

function FooterLink({ href, children }) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-2 py-1.5 sm:py-1 text-xs sm:text-sm text-steel-300 hover:text-white transition-colors duration-200"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-accent opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
      <span className="transition-transform duration-200 group-hover:translate-x-0.5">
        {children}
      </span>
    </Link>
  );
}

function MobileAccordionSection({ title, isOpen, onToggle, children }) {
  return (
    <div className="border-b border-white/10 last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full py-3.5 flex items-center justify-between text-left cursor-pointer group"
      >
        <span className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-white group-hover:text-accent transition-colors">
          {title}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className={`w-6 h-6 rounded-md flex items-center justify-center border transition-colors ${
            isOpen
              ? 'bg-accent text-white border-accent'
              : 'bg-white/[0.05] text-accent border-white/15'
          }`}
        >
          {isOpen ? <MinusIcon className="w-3.5 h-3.5" /> : <PlusIcon className="w-3.5 h-3.5" />}
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="mobile-collapse"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-4 pt-0.5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  /* Mobile collapsible state for Products, Company, and Contact */
  const [openSections, setOpenSections] = useState({
    products: false,
    company: false,
    contact: false,
  });

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const productLinks = [
    { label: 'Flange Bolt', href: '/products/flange-bolt' },
    { label: 'Hex Bolt', href: '/products/hex-bolt' },
    { label: 'Special Bolt', href: '/products/special-bolt' },
    { label: 'Stud', href: '/products/stud' },
    { label: 'Weld Bolt', href: '/products/weld-bolt' },
    { label: 'Gear Assembly', href: '/products/gear-assembly' },
  ];

  const companyLinks = [
    { label: 'About Us', href: '/about' },
    { label: 'Industries', href: '/industries' },
    { label: 'Why Choose Us', href: '/why-us' },
    { label: 'Quality & Certifications', href: '/quality' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'FAQs', href: '/faqs' },
  ];

  const industries = [
    'Automotive OEM',
    'Two-Wheeler',
    'Commercial Vehicle',
    'Aftermarket',
    'General Engineering',
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderProductsContent = () => (
    <>
      <ul>
        {productLinks.map((p) => (
          <li key={p.href}>
            <FooterLink href={p.href}>{p.label}</FooterLink>
          </li>
        ))}
      </ul>
      <Link
        href="/products"
        className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent-hover transition-colors group"
      >
        View all 10 categories
        <ArrowIcon className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </>
  );

  const renderCompanyContent = () => (
    <ul>
      {companyLinks.map((c) => (
        <li key={c.href}>
          <FooterLink href={c.href}>{c.label}</FooterLink>
        </li>
      ))}
    </ul>
  );

  const renderContactContent = () => (
    <div className="space-y-3">
      {siteConfig.plants.map((plant) => (
        <div key={plant.id}>
          <div className="flex items-center gap-1.5 mb-0.5">
            <PinIcon className="w-3.5 h-3.5 text-accent shrink-0" />
            <span className="font-heading text-xs font-semibold text-white">
              {plant.name}
            </span>
          </div>
          <p className="text-[11.5px] leading-snug text-steel-300/80 pl-5">
            {plant.address}
          </p>
        </div>
      ))}

      <div className="pt-2.5 border-t border-white/10 space-y-1.5">
        <a
          href={`tel:${siteConfig.contact.phone}`}
          className="flex items-center gap-2 text-xs text-steel-300 hover:text-accent transition-colors"
        >
          <PhoneIcon className="w-3.5 h-3.5 text-accent shrink-0" />
          <span className="font-mono">{siteConfig.contact.phone}</span>
        </a>
        <a
          href={`mailto:${siteConfig.contact.email}`}
          className="flex items-center gap-2 text-xs text-steel-300 hover:text-accent transition-colors"
        >
          <MailIcon className="w-3.5 h-3.5 text-accent shrink-0" />
          <span>{siteConfig.contact.email}</span>
        </a>
      </div>
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      <>
        <footer
          style={{ contain: 'layout paint' }}
          className="relative bg-navy-900 text-steel-300 mt-10 overflow-hidden"
        >
          {/* Ambient warm glow accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 55% 70% at 88% 12%, rgba(242,107,33,0.12), transparent 70%)',
            }}
          />

          {/* Orange top rule */}
          <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-accent to-transparent" />

          {/* ── INDUSTRIES TRUST STRIP ──────────────── */}
          {/* <div className="relative border-b border-white/10">
            <Container>
              <div className="py-4 md:py-5 flex flex-col sm:flex-row items-start sm:items-center justify-center gap-2 sm:gap-4 text-center sm:text-left">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent shrink-0">
                  Serving
                </span>
                <p className="text-xs sm:text-[13px] text-steel-300/85 leading-relaxed">
                  {industries.map((industry, i) => (
                    <span key={industry}>
                      {industry}
                      {i < industries.length - 1 && (
                        <span className="mx-2 text-accent/60" aria-hidden="true">·</span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            </Container>
          </div> */}

          {/* ── MAIN FOOTER ──────────────────────────── */}
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 py-10 md:py-12"
            >
              {/* Brand block */}
              <div className="sm:col-span-2 lg:col-span-4">
                <Link
                  href="/"
                  className="inline-flex items-center shrink-0 group"
                  aria-label="MCS Fasteners — Home"
                >
                  <img
                    src="/logo.jpeg"
                    alt="MCS Fasteners — Since 1993"
                    width={240}
                    height={65}
                    className="h-12 sm:h-14 lg:h-16 w-auto max-w-none object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    loading="eager"
                    fetchPriority="high"
                  />
                </Link>

                <p className="mt-3.5 text-xs sm:text-[13px] leading-relaxed text-steel-300/80 max-w-xs">
                  Precision fasteners manufactured in India for over three decades
                  with in-house QC and dual-plant capacity.
                </p>

                {/* Trust chips */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[10px] font-mono uppercase tracking-wider text-steel-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    33+ Years
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[10px] font-mono uppercase tracking-wider text-steel-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    2 Plants
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[10px] font-mono uppercase tracking-wider text-steel-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    OEM Grade
                  </span>
                </div>

                {/* Socials */}
                {siteConfig.socials.length > 0 && (
                  <div className="mt-4 flex items-center gap-2">
                    {siteConfig.socials.map((s) => {
                      const Icon = socialIcons[s.platform] || LinkedInIcon;
                      return (
                        <motion.a
                          key={s.platform}
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={s.label || s.platform}
                          whileHover={{ y: -2, scale: 1.06 }}
                          whileTap={{ scale: 0.95 }}
                          className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-steel-300 hover:text-accent hover:border-accent transition-colors duration-200"
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </motion.a>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Mobile Collapsible Accordions (+ / - for Products, Company, Contact) */}
              <div className="sm:hidden rounded-2xl bg-white/[0.03] border border-white/10 px-4">
                <MobileAccordionSection
                  title="Products"
                  isOpen={openSections.products}
                  onToggle={() => toggleSection('products')}
                >
                  {renderProductsContent()}
                </MobileAccordionSection>

                <MobileAccordionSection
                  title="Company"
                  isOpen={openSections.company}
                  onToggle={() => toggleSection('company')}
                >
                  {renderCompanyContent()}
                </MobileAccordionSection>

                <MobileAccordionSection
                  title="Contact"
                  isOpen={openSections.contact}
                  onToggle={() => toggleSection('contact')}
                >
                  {renderContactContent()}
                </MobileAccordionSection>
              </div>

              {/* Desktop Columns (sm and up) */}
              {/* Products */}
              <div className="hidden sm:block lg:col-span-3">
                <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-white mb-3">
                  Products
                </h3>
                {renderProductsContent()}
              </div>

              {/* Company */}
              <div className="hidden sm:block lg:col-span-2">
                <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-white mb-3">
                  Company
                </h3>
                {renderCompanyContent()}
              </div>

              {/* Contact */}
              <div className="hidden sm:block sm:col-span-2 lg:col-span-3">
                <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-white mb-3">
                  Contact
                </h3>
                {renderContactContent()}
              </div>
            </motion.div>
          </Container>

          {/* ── BOTTOM BAR ────────────────────────────── */}
          <div className="relative border-t border-white/10">
            <Container>
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 py-4 text-xs text-steel-300/70">
                <p>
                  © {year} {siteConfig.legalName}. All rights reserved.
                </p>
                <div className="flex items-center gap-5">
                  <Link
                    href="/privacy-policy"
                    className="hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </Link>
                  <button
                    type="button"
                    onClick={scrollToTop}
                    className="group inline-flex items-center gap-1 hover:text-accent transition-colors cursor-pointer"
                    aria-label="Back to top"
                  >
                    Back to top
                    <ArrowUpIcon className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </Container>
          </div>
        </footer>

        {/* ── FIXED BOTTOM-RIGHT CALL & WHATSAPP BUTTONS ─── */}
        <div
          aria-label="Quick contact actions"
          className="fixed bottom-5 right-5 z-[8500] flex flex-col items-end gap-3"
          style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
        >
          {/* Call — solid navy/orange circular button matching screenshot placement */}
          <motion.a
            href={`tel:${siteConfig.contact.phone}`}
            aria-label="Call MCS Fasteners"
            whileHover={{ scale: 1.07, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="group relative flex items-center justify-center w-[52px] h-[52px] rounded-full bg-navy-900 border border-white/15 text-white shadow-lg shadow-navy-950/40 hover:bg-accent hover:border-accent hover:shadow-xl hover:shadow-accent/40 transition-colors duration-200 will-change-transform"
          >
            <PhoneIcon className="w-5 h-5" />
            <span
              role="tooltip"
              className="hidden md:block absolute right-full mr-3 px-2.5 py-1 bg-navy-900 text-white text-[11px] font-medium rounded shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200"
            >
              Call us
            </span>
          </motion.a>

          {/* WhatsApp — solid green, 56px, slow pulse */}
          <motion.a
            href={`https://wa.me/${siteConfig.contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            whileHover={{ scale: 1.07, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/40 hover:shadow-xl hover:shadow-[#25D366]/50 transition-shadow duration-200 will-change-transform"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 motion-safe:animate-ping motion-reduce:hidden pointer-events-none"
              style={{ animationDuration: '2.5s' }}
            />
            <WhatsAppIcon className="relative w-6 h-6" />
            <span
              role="tooltip"
              className="hidden md:block absolute right-full mr-3 px-2.5 py-1 bg-[#25D366] text-white text-[11px] font-medium rounded shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200"
            >
              WhatsApp
            </span>
          </motion.a>
        </div>
      </>
    </MotionConfig>
  );
}