'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import { siteConfig } from '@/lib/site-config';
import { PRODUCT_CATEGORIES } from '@/data/productsCatalog';

/* ── Inline icons ──────────────────────────── */
function PhoneIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
function PinIcon({ className = 'w-3 h-3' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}
function ArrowIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}
function ChevronDownIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

/* ── Logo ──────────────────────────────────── */
function Logo({ onClick }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="flex items-center shrink-0 group"
      aria-label="MCS Fasteners — Home"
    >
      <img
        src="/logo.jpeg"
        alt="MCS Fasteners — Since 1993"
        width={240}
        height={65}
        className="h-14 sm:h-16 lg:h-[72px] w-auto max-w-none object-contain transition-transform duration-300 group-hover:scale-[1.02]"
        loading="eager"
        fetchPriority="high"
      />
    </Link>
  );
}

const isProductsNavItem = (item) =>
  item.href === '/products' || item.label?.toLowerCase() === 'products';

/* ── Header ────────────────────────────────── */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState(PRODUCT_CATEGORIES[0] || null);
  const [mobileProductsExpanded, setMobileProductsExpanded] = useState(false);
  const closeTimerRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setDrawerOpen(false);
    setMobileProductsExpanded(false);
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const openProductsDrawer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setDrawerOpen(true);
  };

  const scheduleCloseProductsDrawer = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setDrawerOpen(false);
    }, 140);
  };

  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname?.startsWith(href);

  const activePreviewCat = hoveredCategory || PRODUCT_CATEGORIES[0];
  const leftColumnCategories = PRODUCT_CATEGORIES.slice(0, 5);
  const rightColumnCategories = PRODUCT_CATEGORIES.slice(5, 10);

  return (
    <>
      {/* Top utility bar */}
      <div className="hidden md:block bg-navy-900 text-steel-300">
        <Container>
          <div className="flex items-center justify-between py-2.5 text-xs">
            <div className="flex items-center gap-7">
              <a href={`tel:${siteConfig.contact.phone}`} className="flex items-center gap-2 hover:text-white transition-colors">
                <PhoneIcon />
                <span className="font-mono">{siteConfig.contact.phone}</span>
              </a>
              <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
                <MailIcon />
                <span>{siteConfig.contact.email}</span>
              </a>
            </div>
            <div className="flex items-center gap-6">
              {siteConfig.plants.map((plant) => (
                <span key={plant.id} className="flex items-center gap-1.5">
                  <PinIcon className="w-3 h-3 text-accent" />
                  <span>{plant.shortName}</span>
                </span>
              ))}
            </div>
          </div>
        </Container>
      </div>

      {/* Main header + Hover Products Category Drawer */}
      <div
        onMouseLeave={scheduleCloseProductsDrawer}
        className="sticky top-0 z-40"
      >
        <header
          className={`bg-white border-b transition-all duration-300 ${
            scrolled
              ? 'border-steel-300 shadow-[0_2px_20px_-8px_rgba(11,31,51,0.15)]'
              : 'border-transparent'
          }`}
        >
          <Container>
            <div className="flex items-center justify-between h-20">
              <Logo />

              {/* Desktop nav (xl+) */}
              <nav className="hidden xl:flex items-center gap-0.5" aria-label="Main navigation">
                {siteConfig.nav.map((item) => {
                  const isProducts = isProductsNavItem(item);

                  if (isProducts) {
                    return (
                      <div
                        key={item.href}
                        onMouseEnter={openProductsDrawer}
                        className="relative"
                      >
                        <Link
                          href={item.href}
                          aria-expanded={drawerOpen}
                          aria-haspopup="true"
                          className={`group relative inline-flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors ${
                            isActive(item.href) || drawerOpen
                              ? 'text-accent'
                              : 'text-steel-600 hover:text-navy-900'
                          }`}
                        >
                          <span>{item.label}</span>
                          <ChevronDownIcon
                            className={`w-3.5 h-3.5 transition-transform duration-200 ${
                              drawerOpen ? 'rotate-180 text-accent' : ''
                            }`}
                          />
                          <span
                            className={`absolute left-1/2 -translate-x-1/2 bottom-0 h-0.5 bg-accent transition-all duration-300 ${
                              isActive(item.href) || drawerOpen
                                ? 'w-6'
                                : 'w-0 group-hover:w-6'
                            }`}
                          />
                        </Link>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onMouseEnter={() => setDrawerOpen(false)}
                      className={`group relative px-3 py-2 text-sm font-medium transition-colors ${
                        isActive(item.href)
                          ? 'text-accent'
                          : 'text-steel-600 hover:text-navy-900'
                      }`}
                    >
                      {item.label}
                      <span
                        className={`absolute left-1/2 -translate-x-1/2 bottom-0 h-0.5 bg-accent transition-all duration-300 ${
                          isActive(item.href) ? 'w-5' : 'w-0 group-hover:w-5'
                        }`}
                      />
                    </Link>
                  );
                })}
              </nav>

              {/* Right actions */}
              <div className="flex items-center gap-2">
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden lg:flex w-10 h-10 rounded-full border border-steel-300 items-center justify-center text-steel-600 hover:border-accent hover:text-accent transition-colors"
                  aria-label="Chat on WhatsApp"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>

                <Button href="/contact" variant="primary" size="md" className="hidden md:inline-flex group">
                  Get a Quote
                  <ArrowIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Button>

                <button
                  onClick={() => setMobileOpen(true)}
                  className="xl:hidden relative w-11 h-11 flex flex-col items-center justify-center gap-1.5"
                  aria-label="Open menu"
                  aria-expanded={mobileOpen}
                >
                  <span className="block h-0.5 w-6 bg-navy-900 rounded-full" />
                  <span className="block h-0.5 w-6 bg-navy-900 rounded-full" />
                  <span className="block h-0.5 w-6 bg-navy-900 rounded-full" />
                </button>
              </div>
            </div>
          </Container>
        </header>

        {/* ── REFINED HOVER CATEGORIES DRAWER (DESKTOP XL+) ──────── */}
        <div
          onMouseEnter={openProductsDrawer}
          aria-label="Fastener categories"
          className={`hidden xl:block absolute left-0 right-0 top-full z-50 transition-all duration-200 ease-out origin-top ${
            drawerOpen
              ? 'opacity-100 translate-y-0 pointer-events-auto visible'
              : 'opacity-0 -translate-y-1.5 pointer-events-none invisible'
          }`}
        >
          <div className="bg-navy-900 text-white border-t-2 border-accent border-b border-white/10 shadow-[0_24px_48px_-12px_rgba(7,21,36,0.65)]">
            <Container className="py-7">
              <div className="grid grid-cols-12 gap-8 items-start">
                {/* Left 8 Cols: Two Clean Typographic Columns (01-05 & 06-10) */}
                <div className="col-span-8">
                  {/* <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                      Fastener Categories · 10 Lines
                    </span>
                    <Link
                      href="/products"
                      onClick={() => setDrawerOpen(false)}
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-steel-300 hover:text-white transition-colors"
                    >
                      <span>Full Catalog</span>
                      <ArrowIcon className="w-3 h-3 text-accent" />
                    </Link>
                  </div> */}

                  <div className="grid grid-cols-2 gap-x-8 divide-x-0">
                    {[leftColumnCategories, rightColumnCategories].map((col, colIdx) => (
                      <ul key={colIdx} className="divide-y divide-white/[0.07]">
                        {col.map((cat) => {
                          const isSelected = activePreviewCat?.slug === cat.slug;
                          const isCurrentPage = pathname === `/products/${cat.slug}`;

                          return (
                            <li key={cat.slug}>
                              <Link
                                href={`/products/${cat.slug}`}
                                onMouseEnter={() => setHoveredCategory(cat)}
                                onClick={() => setDrawerOpen(false)}
                                className={`group flex items-center justify-between gap-3 py-2.5 px-2 -mx-2 rounded-md transition-colors duration-150 ${
                                  isCurrentPage
                                    ? 'text-accent font-semibold'
                                    : isSelected
                                    ? 'text-white bg-white/[0.04]'
                                    : 'text-steel-200 hover:text-white hover:bg-white/[0.04]'
                                }`}
                              >
                                <span className="flex items-center gap-3 min-w-0">
                                  {/* <span
                                    className={`font-mono text-[10px] font-bold tracking-wider transition-colors ${
                                      isSelected || isCurrentPage
                                        ? 'text-accent'
                                        : 'text-steel-300/50 group-hover:text-accent'
                                    }`}
                                  >
                                    {cat.num}
                                  </span> */}
                                  <span className="text-[13.5px] font-medium truncate">
                                    {cat.name}
                                  </span>
                                </span>

                                <span className="flex items-center gap-2 shrink-0">
                                  <span className="font-mono text-[9.5px] uppercase tracking-wider text-steel-300/60 group-hover:text-accent transition-colors">
                                    {cat.badge}
                                  </span>
                                  <ArrowIcon
                                    className={`w-3.5 h-3.5 transition-all duration-150 ${
                                      isSelected
                                        ? 'opacity-100 translate-x-0 text-accent'
                                        : 'opacity-0 -translate-x-1 text-accent group-hover:opacity-100 group-hover:translate-x-0'
                                    }`}
                                  />
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    ))}
                  </div>
                </div>

                {/* Right 4 Cols: Minimalist Featured Category Preview */}
                {activePreviewCat && (
                  <div className="col-span-4 pl-6 border-l border-white/10 flex flex-col justify-between">
                    <div>
                      <div className="relative h-32 rounded-lg overflow-hidden bg-[#071524] border border-white/10 mb-4">
                        <img
                          src={activePreviewCat.image}
                          alt={activePreviewCat.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#071524]/75 via-transparent to-transparent" />
                        {/* <span className="absolute bottom-2.5 left-3 font-mono text-[9.5px] font-bold uppercase tracking-widest text-white">
                          № {activePreviewCat.num} · {activePreviewCat.badge}
                        </span> */}
                      </div>

                      <h3 className="font-heading font-bold text-lg text-white leading-snug">
                        {activePreviewCat.name}
                      </h3>
                      {/* <p className="mt-1 font-mono text-[10.5px] text-accent">
                        {activePreviewCat.specLine}
                      </p> */}
                      {/* <p className="mt-2 text-xs text-steel-300/80 leading-relaxed line-clamp-2">
                        {activePreviewCat.summary}
                      </p> */}
                    </div>

                    <Link
                      href={`/products/${activePreviewCat.slug}`}
                      onClick={() => setDrawerOpen(false)}
                      className="mt-5 inline-flex items-center justify-between w-full px-4 py-2.5 rounded-btn bg-accent hover:bg-accent-hover text-white font-mono text-[10.5px] font-bold uppercase tracking-wider transition-colors"
                    >
                      <span>View {activePreviewCat.variants.length} Products</span>
                      <ArrowIcon className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            </Container>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`xl:hidden fixed inset-0 z-50 transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-navy-900/70 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />

        <div
          className={`absolute top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl flex flex-col transition-transform duration-500 ease-out ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer header */}
          <div className="flex items-center justify-between px-6 h-20 border-b border-steel-300/60">
            <Logo onClick={() => setMobileOpen(false)} />
            <button
              onClick={() => setMobileOpen(false)}
              className="w-10 h-10 flex items-center justify-center rounded-full text-steel-600 hover:bg-steel-50 transition-colors"
              aria-label="Close menu"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Staggered nav links */}
          <nav className="flex-1 overflow-y-auto px-6 py-6" aria-label="Mobile navigation">
            <ul className="space-y-1">
              {siteConfig.nav.map((item, idx) => {
                const isProducts = isProductsNavItem(item);

                if (isProducts) {
                  return (
                    <li
                      key={item.href}
                      style={{ transitionDelay: mobileOpen ? `${120 + idx * 40}ms` : '0ms' }}
                      className={`transition-all duration-500 ${
                        mobileOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-3'
                      }`}
                    >
                      <div className="rounded-btn overflow-hidden">
                        <div className="flex items-center justify-between">
                          <Link
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={`flex-1 py-3.5 px-3 text-base font-medium transition-colors ${
                              isActive(item.href)
                                ? 'text-accent'
                                : 'text-steel-600 hover:text-navy-900'
                            }`}
                          >
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            onClick={() => setMobileProductsExpanded((prev) => !prev)}
                            aria-expanded={mobileProductsExpanded}
                            aria-label="Toggle product categories"
                            className="p-3 text-steel-500 hover:text-accent transition-colors"
                          >
                            <ChevronDownIcon
                              className={`w-4 h-4 transition-transform duration-200 ${
                                mobileProductsExpanded ? 'rotate-180 text-accent' : ''
                              }`}
                            />
                          </button>
                        </div>

                        {mobileProductsExpanded && (
                          <div className="ml-3 pl-3 border-l border-steel-300/70 space-y-1 pb-2">
                            {PRODUCT_CATEGORIES.map((cat) => (
                              <Link
                                key={cat.slug}
                                href={`/products/${cat.slug}`}
                                onClick={() => setMobileOpen(false)}
                                className={`flex items-center justify-between py-2 px-2.5 rounded text-xs font-medium transition-colors ${
                                  pathname === `/products/${cat.slug}`
                                    ? 'bg-accent/10 text-accent font-semibold'
                                    : 'text-steel-600 hover:bg-steel-50 hover:text-navy-900'
                                }`}
                              >
                                <span>
                                  <span className="font-mono text-[10px] text-accent mr-1.5">
                                    {cat.num}
                                  </span>
                                  {cat.name}
                                </span>
                                <span className="font-mono text-[9.5px] text-steel-400">
                                  {cat.badge}
                                </span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    </li>
                  );
                }

                return (
                  <li
                    key={item.href}
                    style={{ transitionDelay: mobileOpen ? `${120 + idx * 40}ms` : '0ms' }}
                    className={`transition-all duration-500 ${
                      mobileOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-3'
                    }`}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between py-3.5 px-3 rounded-btn text-base font-medium transition-colors ${
                        isActive(item.href)
                          ? 'bg-accent/10 text-accent'
                          : 'text-steel-600 hover:bg-steel-50 hover:text-navy-900'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowIcon className={`w-4 h-4 ${isActive(item.href) ? 'text-accent' : 'text-steel-300'}`} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Drawer footer */}
          <div className="border-t border-steel-300/60 p-6 space-y-3 bg-steel-50/50">
            <Button href="/contact" variant="primary" size="lg" className="w-full group">
              Get a Quote
              <ArrowIcon className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <a
              href={`https://wa.me/${siteConfig.contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-btn border border-steel-300 text-sm font-medium text-steel-600 hover:border-accent hover:text-accent transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              WhatsApp Enquiry
            </a>
            <div className="pt-2 space-y-1.5 text-xs text-steel-500">
              <a href={`tel:${siteConfig.contact.phone}`} className="flex items-center gap-2 hover:text-navy-900 transition-colors">
                <PhoneIcon />
                <span className="font-mono">{siteConfig.contact.phone}</span>
              </a>
              <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-2 hover:text-navy-900 transition-colors">
                <MailIcon />
                <span>{siteConfig.contact.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}