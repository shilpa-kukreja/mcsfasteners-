'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import Container from '@/components/ui/Container';
import { PRODUCT_CATEGORIES } from '@/data/productsCatalog';
import { siteConfig } from '@/lib/site-config';

/* ── Flatten all products sorted by name ────────────────────── */
const ALL_CATALOG_PRODUCTS = PRODUCT_CATEGORIES.flatMap((category) =>
  category.variants.map((variant) => ({
    code: variant.code,
    name: variant.name,
    categoryName: category.name,
  }))
).sort((a, b) => a.name.localeCompare(b.name));

/* ── Inline Icons ───────────────────────────────────────────── */
function ArrowIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function SendIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

function CheckCircleIcon({ className = 'w-7 h-7' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function PhoneIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function PinIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ShieldCheckIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

function UploadIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  );
}

function XIcon({ className = 'w-3 h-3' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

const ENQUIRY_TYPES = [
  'OEM Volume RFQ',
  'Custom 2D / 3D Drawing',
  'PPAP / MTC & Quality',
  'General Enquiry',
];

const PLANTS = [
  {
    id: 'manesar',
    badge: 'UNIT 01 · AUTOMOTIVE CORRIDOR',
    title: 'IMT Manesar Plant',
    address: 'Plot 17, Sec 2A, IMT Manesar, HR 122005',
    mapQuery: 'Plot 17, Sector 2A, IMT Manesar, Gurugram, Haryana 122052',
    summary:
      'High-volume OEM fastener production, cold-forging lines, threading, and quality assurance in Gurugram NCR.',
  },
  {
    id: 'badli',
    badge: 'UNIT 02 · MET ECONOMIC TOWNSHIP',
    title: 'MET Badli (Jhajjar) Plant',
    address: 'Plot 16, Sec 7B, St 7, Model Economic Township, Badli, Jhajjar, HR 124103',
    mapQuery: 'Model Economic Township, Badli, Jhajjar, Haryana 124103',
    summary:
      'Precision cold-forging, heat treatment & fastener manufacturing facility in Haryana’s Model Economic Township.',
  },
];

/* ── Attachment constraints ─────────────────────────────────── */
const MAX_IMAGES = 5;
const MAX_IMAGE_MB = 5;
const ACCEPTED_TYPES = 'image/jpeg,image/png,image/webp,image/jpg,application/pdf';

export default function ContactPageView() {
  const [enquiryType, setEnquiryType] = useState('OEM Volume RFQ');
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [dropdownProductName, setDropdownProductName] = useState('');
  const [customItemInput, setCustomItemInput] = useState('');
  const [activePlantId, setActivePlantId] = useState('manesar');
  const [copiedPlantId, setCopiedPlantId] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    gradeFinish: 'Class 8.8 / 10.9 · Zinc / Black Oxide',
    quantity: '25,000 – 50,000 pcs',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState(null);
  const [confirmedEmail, setConfirmedEmail] = useState('');

  /* NEW: image / drawing attachments */
  const [images, setImages] = useState([]); // { id, file, preview }
  const [imageError, setImageError] = useState('');

  const availableDropdownProducts = useMemo(
    () => ALL_CATALOG_PRODUCTS.filter((p) => !selectedProducts.includes(p.name)),
    [selectedProducts]
  );

  const activePlant =
    PLANTS.find((p) => p.id === activePlantId) || PLANTS[0];

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const rawItems = params.get('items') || params.get('product') || '';
    if (!rawItems.trim()) return;

    const parsed = rawItems
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (parsed.length > 0) {
      setSelectedProducts((prev) => Array.from(new Set([...prev, ...parsed])));
    }
  }, []);

  const handleCopyAddress = (plant) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(plant.address);
      setCopiedPlantId(plant.id);
      setTimeout(() => setCopiedPlantId(''), 2000);
    }
  };

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSelectProductName = (e) => {
    const chosenName = e.target.value;
    setDropdownProductName('');
    if (!chosenName) return;
    setSelectedProducts((prev) =>
      prev.includes(chosenName) ? prev : [...prev, chosenName]
    );
  };

  const handleAddCustomItem = (e) => {
    e.preventDefault();
    const cleaned = customItemInput.trim();
    if (!cleaned) return;
    setSelectedProducts((prev) =>
      prev.includes(cleaned) ? prev : [...prev, cleaned]
    );
    setCustomItemInput('');
  };

  const handleRemoveProduct = (name) => {
    setSelectedProducts((prev) => prev.filter((item) => item !== name));
  };

  /* ── NEW: image picker ─────────────────────────────────── */
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files || []);
    setImageError('');
    if (!files.length) return;

    const remaining = MAX_IMAGES - images.length;
    if (remaining <= 0) {
      setImageError(`You can attach up to ${MAX_IMAGES} files.`);
      e.target.value = '';
      return;
    }

    const accepted = [];
    let localError = '';

    files.slice(0, remaining).forEach((file) => {
      const isImage = file.type.startsWith('image/');
      const isPdf = file.type === 'application/pdf';
      if (!isImage && !isPdf) {
        localError = `"${file.name}" is not a supported file type.`;
        return;
      }
      if (file.size > MAX_IMAGE_MB * 1024 * 1024) {
        localError = `"${file.name}" exceeds ${MAX_IMAGE_MB} MB.`;
        return;
      }
      accepted.push({
        id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
        file,
        preview: isImage ? URL.createObjectURL(file) : null,
      });
    });

    if (files.length > remaining) {
      localError = `Only ${MAX_IMAGES} files allowed — extra files skipped.`;
    }

    if (localError) setImageError(localError);
    if (accepted.length) setImages((prev) => [...prev, ...accepted]);
    e.target.value = '';
  };

  const removeImage = (id) => {
    setImages((prev) => {
      const target = prev.find((i) => i.id === id);
      if (target?.preview) URL.revokeObjectURL(target.preview);
      return prev.filter((i) => i.id !== id);
    });
    setImageError('');
  };

  const cleanupImages = () => {
    images.forEach((img) => {
      if (img.preview) URL.revokeObjectURL(img.preview);
    });
    setImages([]);
    setImageError('');
  };

  /* ── Submit via FormData ───────────────────────────────── */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name.trim() || !formData.email.trim()) {
      setErrorMsg('Please enter your name and work email address.');
      return;
    }

    const composedNotes = [
      `Enquiry Type: ${enquiryType}`,
      formData.gradeFinish ? `Target Grade / Finish: ${formData.gradeFinish}` : '',
      formData.notes ? `Details: ${formData.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('name', formData.name);
      fd.append('company', formData.company);
      fd.append('email', formData.email);
      fd.append('phone', formData.phone);
      fd.append('quantity', formData.quantity);
      fd.append('notes', composedNotes);
      fd.append('enquiryType', enquiryType);
      fd.append('gradeFinish', formData.gradeFinish);
      fd.append('items', JSON.stringify(selectedProducts));
      images.forEach((img) => fd.append('images', img.file));

      const res = await fetch('/api/rfq', {
        method: 'POST',
        body: fd,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit your enquiry.');
      }

      setConfirmedEmail(formData.email);
      setSubmittedRef(
        data.referenceId || `MCS-RFQ-${Date.now().toString().slice(-6)}`
      );
      setSelectedProducts([]);
      // keep images for the success-screen summary
    } catch (err) {
      setErrorMsg(
        err.message || 'Something went wrong while sending your enquiry.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setSubmittedRef(null);
    setConfirmedEmail('');
    setErrorMsg('');
    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      gradeFinish: 'Class 8.8 / 10.9 · Zinc / Black Oxide',
      quantity: '25,000 – 50,000 pcs',
      notes: '',
    });
    cleanupImages();
  };

  const whatsappMessage = encodeURIComponent(
    `Hello MCS Fasteners OEM Desk,\n\nEnquiry Type: ${enquiryType}\nProducts: ${
      selectedProducts.length ? selectedProducts.join(', ') : 'Custom / General Spec'
    }\nGrade & Finish: ${formData.gradeFinish}\nQuantity: ${formData.quantity}\nCompany: ${
      formData.company || '-'
    }\nName: ${formData.name || '-'}\nNotes: ${formData.notes || '-'}`
  );

  return (
    <div style={{ contain: 'layout paint' }} className="bg-steel-50 min-h-screen">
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
              'radial-gradient(ellipse 58% 85% at 88% 25%, rgba(242,107,33,0.24), transparent 70%)',
          }}
        />

        <Container className="relative z-10 py-11 md:py-12">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-steel-300/75 mb-3"
          >
            <Link href="/" className="hover:text-accent transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-accent font-bold">Contact &amp; RFQ</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-7">
            <div className="max-w-2xl">
              <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[3rem] text-white tracking-tight leading-[1.05]">
                Connect With Our Engineering &amp; RFQ Team
              </h1>

              <p className="mt-3 text-sm sm:text-base text-steel-300/90 leading-relaxed">
                Request volume pricing, share custom 2D/3D fastener specifications, or visit our IMT Manesar and MET Badli manufacturing facilities. Every RFQ sends a copy to both our OEM desk and your inbox.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 font-mono shrink-0">
              <div className="rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3">
                <span className="block text-[8.5px] uppercase tracking-widest text-steel-300/65">
                  HERITAGE
                </span>
                <span className="mt-0.5 block text-base sm:text-lg font-bold text-accent">
                  SINCE 1993
                </span>
              </div>
              <div className="rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3">
                <span className="block text-[8.5px] uppercase tracking-widest text-steel-300/65">
                  FACILITIES
                </span>
                <span className="mt-0.5 block text-base sm:text-lg font-bold text-white">
                  2 PLANTS
                </span>
              </div>
              <div className="rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3">
                <span className="block text-[8.5px] uppercase tracking-widest text-steel-300/65">
                  CERTIFIED
                </span>
                <span className="mt-0.5 block text-sm sm:text-base font-bold text-emerald-300">
                  IATF 16949
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 2. MAIN WORKSPACE: RFQ FORM + DIRECT CONTACT & ADDRESSES ── */}
      <section className="py-10 md:py-14">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT 7 COLS: INTERACTIVE OEM RFQ & ENQUIRY FORM */}
            <div className="lg:col-span-7 rounded-[20px] bg-white border border-steel-300/90 shadow-sm overflow-hidden">
              <div className="bg-navy-900 text-white px-6 py-5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-heading font-bold text-xl sm:text-2xl text-white mt-0.5">
                    Submit Quotation or Technical Enquiry
                  </h2>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                {submittedRef ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircleIcon />
                    </div>

                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                        Reference ID: {submittedRef}
                      </span>
                      <h3 className="mt-1 font-heading font-bold text-2xl sm:text-3xl text-navy-900">
                        Enquiry Sent to Admin &amp; Your Email
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-steel-600 max-w-md mx-auto leading-relaxed">
                        We have dispatched your request to{' '}
                        <strong className="text-navy-900">info@mcsfasteners.com</strong>{' '}
                        and sent a confirmation copy to{' '}
                        <strong className="text-navy-900">{confirmedEmail}</strong>.
                        {images.length > 0 && (
                          <>
                            {' '}
                            <strong className="text-navy-900">
                              {images.length} attachment{images.length > 1 ? 's' : ''}
                            </strong>{' '}
                            were included.
                          </>
                        )}
                      </p>
                    </div>

                    {images.length > 0 && (
                      <div className="flex flex-wrap justify-center gap-1.5 pt-1">
                        {images.map((img) => (
                          <span
                            key={img.id}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-accent/10 border border-accent/40 font-mono text-[9.5px] font-semibold text-navy-900"
                          >
                            <UploadIcon className="w-2.5 h-2.5 text-accent" />
                            {img.file.name.length > 22
                              ? `${img.file.name.slice(0, 20)}…`
                              : img.file.name}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="px-5 py-3 rounded-btn bg-navy-900 hover:bg-accent text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        Send Another Enquiry
                      </button>
                      <Link
                        href="/products"
                        className="px-5 py-3 rounded-btn border border-steel-300 hover:border-accent text-navy-900 hover:text-accent font-mono text-xs font-bold uppercase tracking-wider transition-colors"
                      >
                        Browse More Products
                      </Link>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-steel-500 mb-2">
                        Select Enquiry Type
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {ENQUIRY_TYPES.map((type) => {
                          const active = enquiryType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setEnquiryType(type)}
                              className={`px-3 py-2 rounded-btn font-mono text-[10px] font-bold uppercase tracking-wider text-center border transition-colors cursor-pointer ${
                                active
                                  ? 'bg-navy-900 text-white border-navy-900'
                                  : 'bg-steel-50 text-navy-900 border-steel-300/80 hover:border-accent hover:text-accent'
                              }`}
                            >
                              {type}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Fasteners / Products */}
                    <div className="rounded-xl bg-steel-50 border border-steel-300/80 p-4 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-steel-500">
                          Fasteners / Products in Enquiry ({selectedProducts.length})
                        </span>
                        {selectedProducts.length > 0 && (
                          <button
                            type="button"
                            onClick={() => setSelectedProducts([])}
                            className="font-mono text-[9.5px] uppercase tracking-wider text-accent hover:underline cursor-pointer"
                          >
                            Clear All
                          </button>
                        )}
                      </div>

                      {selectedProducts.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {selectedProducts.map((item) => (
                            <span
                              key={item}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-navy-900 text-white text-xs font-medium"
                            >
                              <span>{item}</span>
                              <button
                                type="button"
                                onClick={() => handleRemoveProduct(item)}
                                aria-label={`Remove ${item}`}
                                className="text-steel-300 hover:text-accent font-bold cursor-pointer"
                              >
                                ×
                              </button>
                            </span>
                          ))}
                        </div>
                      )}

                      <div>
                        <label
                          htmlFor="rfq-product-select"
                          className="block font-mono text-[9.5px] font-bold uppercase tracking-wider text-navy-900 mb-1"
                        >
                          Select Product by Name
                        </label>
                        <select
                          id="rfq-product-select"
                          value={dropdownProductName}
                          onChange={handleSelectProductName}
                          className="w-full px-3 py-2.5 rounded-btn bg-white border border-steel-300 text-xs sm:text-sm text-navy-900 focus:outline-none focus:border-accent cursor-pointer"
                        >
                          <option value="">-- Choose a fastener product by name --</option>
                          {availableDropdownProducts.map((prod) => (
                            <option key={prod.code} value={prod.name}>
                              {prod.name} ({prod.categoryName})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex items-center gap-2 pt-0.5">
                        <input
                          type="text"
                          value={customItemInput}
                          onChange={(e) => setCustomItemInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleAddCustomItem(e);
                          }}
                          placeholder="Or type a custom fastener name..."
                          className="flex-1 px-3 py-2 rounded-btn bg-white border border-steel-300 text-xs text-navy-900 focus:outline-none focus:border-accent"
                        />
                        <button
                          type="button"
                          onClick={handleAddCustomItem}
                          className="px-3.5 py-2 rounded-btn bg-navy-900 hover:bg-accent text-white font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer shrink-0"
                        >
                          + Add
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-navy-900 mb-1.5">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange('name')}
                          placeholder="Full name"
                          className="w-full px-3.5 py-2.5 rounded-btn bg-steel-50 border border-steel-300 text-xs sm:text-sm text-navy-900 focus:outline-none focus:border-accent focus:bg-white transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-navy-900 mb-1.5">
                          Work Email (Receives Copy) *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange('email')}
                          placeholder="you@company.com"
                          className="w-full px-3.5 py-2.5 rounded-btn bg-steel-50 border border-steel-300 text-xs sm:text-sm text-navy-900 focus:outline-none focus:border-accent focus:bg-white transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-navy-900 mb-1.5">
                          Company / OEM Name
                        </label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={handleChange('company')}
                          placeholder="Company name"
                          className="w-full px-3.5 py-2.5 rounded-btn bg-steel-50 border border-steel-300 text-xs sm:text-sm text-navy-900 focus:outline-none focus:border-accent focus:bg-white transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-navy-900 mb-1.5">
                          Phone / WhatsApp
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange('phone')}
                          placeholder="+91 00000 00000"
                          className="w-full px-3.5 py-2.5 rounded-btn bg-steel-50 border border-steel-300 text-xs sm:text-sm text-navy-900 focus:outline-none focus:border-accent focus:bg-white transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-navy-900 mb-1.5">
                          Grade &amp; Coating Preference
                        </label>
                        <input
                          type="text"
                          value={formData.gradeFinish}
                          onChange={handleChange('gradeFinish')}
                          placeholder="e.g. Class 10.9, Zinc Flake / HDG"
                          className="w-full px-3.5 py-2.5 rounded-btn bg-steel-50 border border-steel-300 text-xs sm:text-sm text-navy-900 focus:outline-none focus:border-accent focus:bg-white transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-navy-900 mb-1.5">
                          Estimated Quantity
                        </label>
                        <select
                          value={formData.quantity}
                          onChange={handleChange('quantity')}
                          className="w-full px-3.5 py-2.5 rounded-btn bg-steel-50 border border-steel-300 text-xs sm:text-sm text-navy-900 focus:outline-none focus:border-accent focus:bg-white transition-colors"
                        >
                          <option value="Sample / PPAP Lot">Sample / PPAP Lot</option>
                          <option value="10,000 – 25,000 pcs">10,000 – 25,000 pcs</option>
                          <option value="25,000 – 50,000 pcs">25,000 – 50,000 pcs</option>
                          <option value="100,000+ pcs / Annual Contract">
                            100,000+ pcs / Annual Contract
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-navy-900 mb-1.5">
                        Technical Specifications, Dimensions or Drawing Notes
                      </label>
                      <textarea
                        rows={4}
                        value={formData.notes}
                        onChange={handleChange('notes')}
                        placeholder="Share thread pitch, length, DIN/ISO/ASTM spec, torque/tensile requirements, or drawing details..."
                        className="w-full px-3.5 py-2.5 rounded-btn bg-steel-50 border border-steel-300 text-xs sm:text-sm text-navy-900 focus:outline-none focus:border-accent focus:bg-white transition-colors resize-none"
                      />
                    </div>

                    {/* ── NEW: DRAWING / PHOTO UPLOAD ───────────────── */}
                    <div className="rounded-xl bg-steel-50 border border-steel-300/80 p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-steel-500">
                          Reference Drawings / Photos ({images.length}/{MAX_IMAGES})
                        </span>
                        <span className="font-mono text-[9px] text-steel-500">
                          JPG · PNG · PDF · ≤ {MAX_IMAGE_MB} MB
                        </span>
                      </div>

                      <label
                        className={`flex items-center justify-center gap-2 px-3 py-3 rounded-lg border-2 border-dashed transition-colors ${
                          images.length >= MAX_IMAGES
                            ? 'border-steel-300 bg-steel-100 cursor-not-allowed opacity-60'
                            : 'border-steel-300 hover:border-accent bg-white cursor-pointer'
                        }`}
                      >
                        <input
                          type="file"
                          accept={ACCEPTED_TYPES}
                          multiple
                          onChange={handleImageChange}
                          disabled={images.length >= MAX_IMAGES}
                          className="hidden"
                        />
                        <UploadIcon className="w-4 h-4 text-accent" />
                        <span className="text-xs text-navy-900 font-medium">
                          {images.length >= MAX_IMAGES
                            ? `Max ${MAX_IMAGES} files reached`
                            : 'Attach drawing, photo or PDF'}
                        </span>
                      </label>

                      {images.length > 0 && (
                        <div className="mt-2.5 grid grid-cols-4 sm:grid-cols-5 gap-2">
                          {images.map((img) => (
                            <div
                              key={img.id}
                              className="relative aspect-square rounded-lg overflow-hidden border border-steel-300 group bg-white"
                            >
                              {img.preview ? (
                                <img
                                  src={img.preview}
                                  alt={img.file.name}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex flex-col items-center justify-center bg-steel-100">
                                  <span className="font-mono text-[8px] font-bold text-navy-900">
                                    PDF
                                  </span>
                                </div>
                              )}
                              <button
                                type="button"
                                onClick={() => removeImage(img.id)}
                                aria-label={`Remove ${img.file.name}`}
                                className="absolute top-1 right-1 w-5 h-5 rounded-full bg-navy-900/85 hover:bg-accent text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                              >
                                <XIcon className="w-2.5 h-2.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}

                      {imageError && (
                        <p className="mt-2 text-[11px] font-semibold text-red-600">
                          {imageError}
                        </p>
                      )}
                    </div>

                    {errorMsg && (
                      <p className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-medium text-red-700">
                        {errorMsg}
                      </p>
                    )}

                    <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                      <a
                        href={`https://wa.me/${siteConfig.contact.whatsapp || '910000000000'}?text=${whatsappMessage}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center px-4 py-3.5 rounded-btn border border-steel-300 hover:border-accent text-navy-900 hover:text-accent font-mono text-[10.5px] font-bold uppercase tracking-wider transition-colors"
                      >
                        Send via WhatsApp
                      </a>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-btn bg-accent hover:bg-accent-hover disabled:opacity-60 text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        <SendIcon className="w-4 h-4" />
                        <span>
                          {submitting ? 'Sending to Both...' : 'Send RFQ '}
                        </span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* RIGHT 5 COLS: DIRECT CONTACT + VERIFIED PLANT ADDRESSES */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-[20px] bg-navy-900 text-white border border-white/10 p-6 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse 70% 70% at 100% 0%, rgba(242,107,33,0.22), transparent 70%)',
                  }}
                />

                <div className="relative z-10 space-y-4">
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                      Direct OEM Desk
                    </span>
                    <h3 className="font-heading font-bold text-xl text-white mt-0.5">
                      MCS Fasteners India Ltd
                    </h3>
                  </div>

                  <div className="space-y-3 pt-1 text-xs sm:text-sm">
                    <a
                      href="tel:+910000000000"
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 transition-colors"
                    >
                      <span className="w-9 h-9 rounded-lg bg-accent/20 text-accent flex items-center justify-center shrink-0">
                        <PhoneIcon />
                      </span>
                      <div>
                        <span className="block font-mono text-[9px] uppercase tracking-widest text-steel-300/70">
                          Phone &amp; WhatsApp
                        </span>
                        <span className="font-semibold text-white">
                          +91 92663 44717
                        </span>
                      </div>
                    </a>

                    <a
                      href="mailto:info@mcsfasteners.com"
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 transition-colors"
                    >
                      <span className="w-9 h-9 rounded-lg bg-accent/20 text-accent flex items-center justify-center shrink-0">
                        <MailIcon />
                      </span>
                      <div className="min-w-0">
                        <span className="block font-mono text-[9px] uppercase tracking-widest text-steel-300/70">
                          Official Email
                        </span>
                        <span className="font-semibold text-white truncate block">
                          info@mcsfasteners.com
                        </span>
                      </div>
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-[20px] bg-white border border-steel-300/90 p-6 space-y-4">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                    Registered Manufacturing Units
                  </span>
                  <h3 className="font-heading font-bold text-xl text-navy-900 mt-0.5">
                    Plant Addresses
                  </h3>
                </div>

                <div className="space-y-3">
                  {PLANTS.map((plant) => {
                    const isSelected = plant.id === activePlant.id;
                    return (
                      <div
                        key={plant.id}
                        className={`rounded-xl border p-4 transition-colors ${
                          isSelected
                            ? 'bg-navy-900 text-white border-accent'
                            : 'bg-steel-50 text-navy-900 border-steel-300/80'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-mono text-[9px] font-bold uppercase tracking-widest ${
                              isSelected ? 'text-accent' : 'text-steel-500'
                            }`}
                          >
                            {plant.badge}
                          </span>
                        </div>

                        <div className="mt-1 flex items-start gap-2">
                          <PinIcon className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          <div>
                            <h4 className="font-heading font-bold text-sm">{plant.title}</h4>
                            <p
                              className={`text-xs mt-0.5 leading-relaxed ${
                                isSelected ? 'text-steel-300' : 'text-steel-600'
                              }`}
                            >
                              {plant.address}
                            </p>
                          </div>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <span
                            className={`text-[11px] ${
                              isSelected ? 'text-steel-300/80' : 'text-steel-500'
                            }`}
                          >
                            {plant.summary}
                          </span>
                          <button
                            type="button"
                            onClick={() => setActivePlantId(plant.id)}
                            className={`px-2.5 py-1 rounded font-mono text-[9.5px] font-bold uppercase tracking-wider shrink-0 cursor-pointer ${
                              isSelected
                                ? 'bg-accent text-white'
                                : 'bg-navy-900 text-white hover:bg-accent'
                            }`}
                          >
                            {isSelected ? 'On Map' : 'Show Map'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* ── 3. INTERACTIVE GOOGLE MAPS EMBED ────────────── */}
          <div className="mt-10 rounded-[20px] bg-white border border-steel-300/90 overflow-hidden shadow-sm">
            <div className="px-6 py-4 bg-navy-900 text-white border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.22em] text-accent">
                  Google Maps Location View
                </span>
                <h3 className="font-heading font-bold text-lg sm:text-xl text-white">
                  {activePlant.title} — {activePlant.address}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {PLANTS.map((plant) => (
                  <button
                    key={plant.id}
                    type="button"
                    onClick={() => setActivePlantId(plant.id)}
                    className={`px-3.5 py-2 rounded-btn font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      activePlantId === plant.id
                        ? 'bg-accent text-white'
                        : 'bg-white/[0.08] text-steel-300 hover:text-white'
                    }`}
                  >
                    {plant.id === 'manesar' ? 'IMT Manesar' : 'MET Badli'}
                  </button>
                ))}
              </div>
            </div>

            <div className="w-full h-[380px] sm:h-[440px] bg-navy-900">
              <iframe
                title={`Google Map for ${activePlant.title}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  activePlant.mapQuery
                )}&output=embed`}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}