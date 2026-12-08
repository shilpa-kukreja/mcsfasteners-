'use client';

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';

/* ── Inline Icons ───────────────────────────────────────────── */
function EnquiryIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <path d="M9 12h6" />
      <path d="M9 16h4" />
    </svg>
  );
}

function XIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function CheckIcon({ className = 'w-3 h-3' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function SendIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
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

/* ── All 10 Core Product Lines (Compact Pill Names) ─────────── */
const ALL_PRODUCTS = [
  'FLANGE HEX BOLT 1',
  'FLANGE HEX BOLT 2',
  'FLANGE HEX BOLT 3',
  'GEAR ASSEMBLY 1',
  'GEAR ASSEMBLY 2',
  'Hex Bolt M6',
  'Hex Bolt M8',
  'Hex Bolt',
  'HEX HEAD BOLT 2',
  'HEX HEAD BOLT 3',
  'HEX HEAD BOLT WITH RING',
  'HEX HEAD BOLT WITH SPRING & PLAIN WASHER & COATING',
  'HEX HEAD BOLT WITH SPRING & PLAIN WASHER 2',
  'HEX HEAD BOLT WITH SPRING & PLAIN WASHER',
  'HEX HEAD BOLT',
  'M8 HEX BOLT WITH DOG POINT',
  'Insert',
  'M8 FLANGE NUT',
  'Plane Washer',
  'Allen Bolt',
  'KNURLING HEAD BOLT 2',
  'KNURLING HEAD BOLT',
  'M3x45 Allen Bolt',
  'BAR SEAT LOCK KOLA',
  'BAR SEAT LOCK KTEL',
  'BOLT BACK DOOR GARNISH',
  'CARRIAGE BOLT',
  'D BOLT',
  'Holo Bolt',
  'Insert Bolt',
  'M5x15 I Bolt with Groove',
  'M6X18 SQUARE HEAD BOLT',
  'Revit',
  'Special Bolt Katori',
  'ADJUSTING ROD BIG',
  'ADJUSTING SCREW 2',
  'ADJUSTING SCREW',
  'LINK ROD',
  'M5 ROUND HEAD SCREW',
  'M6 STUD',
  'Stud Pin Special',
  'Stud Pin',
  'Stud',
  'M8 WELD BOLT',
];

const INITIAL_FORM = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  quantity: '',
  notes: '',
};

/* ── Image upload constraints ──────────────────────────────── */
const MAX_IMAGES = 5;
const MAX_IMAGE_MB = 5;
const ACCEPTED_TYPES = 'image/jpeg,image/png,image/webp,image/jpg,application/pdf';

export default function FloatingEnquiryWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState(['Flange Bolts']);
  const [productQuery, setProductQuery] = useState('');
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // NEW: image upload state
  const [images, setImages] = useState([]); // { id, file, preview }
  const [imageError, setImageError] = useState('');

  const visibleProducts = useMemo(() => {
    const q = productQuery.trim().toLowerCase();
    if (!q) return ALL_PRODUCTS;
    return ALL_PRODUCTS.filter((name) => name.toLowerCase().includes(q));
  }, [productQuery]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const toggleProduct = (name) => {
    setSelectedProducts((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
    if (errorMsg) setErrorMsg('');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  /* ── NEW: image picker handler ──────────────────────────── */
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

  /* ── NEW: submit via FormData (supports files) ─────────── */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (selectedProducts.length === 0) {
      setErrorMsg('Select at least one product above.');
      return;
    }
    if (
      !formData.fullName.trim() ||
      !formData.companyName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim()
    ) {
      setErrorMsg('Please fill in all required (*) fields.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const fd = new FormData();
      fd.append('selectedProducts', JSON.stringify(selectedProducts));
      Object.entries(formData).forEach(([k, v]) => fd.append(k, v));
      images.forEach((img) => fd.append('images', img.file));

      const res = await fetch('/api/enquiry', {
        method: 'POST',
        body: fd, // ← browser sets multipart boundary automatically
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit enquiry.');
      }

      setSubmittedRef(data.refCode);
      // Don't cleanup yet — keep thumbnails visible in success screen
    } catch (err) {
      setErrorMsg(
        err.message || 'Something went wrong while sending your enquiry.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeModal = () => {
    setIsOpen(false);
    setTimeout(() => {
      setSubmittedRef(null);
      setErrorMsg('');
      cleanupImages();
    }, 220);
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* ── RIGHT-MIDDLE FLOATING "ENQUIRE NOW" DOCK ──────────────── */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-[9000]">
        <motion.button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Enquire Now"
          initial={{ x: 24, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          whileHover={{ x: -5, scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          className="group relative flex flex-col items-center gap-2 py-3.5 px-2.5 sm:px-3 rounded-l-2xl bg-navy-900 hover:bg-navy-950 text-white border-y border-l border-accent/70 shadow-[0_14px_34px_rgba(11,31,51,0.48)] cursor-pointer overflow-hidden"
        >
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 bottom-0 w-1 bg-accent group-hover:w-1.5 transition-all duration-300"
          />
          <motion.span
            whileHover={{ rotate: -8 }}
            className="relative w-8 h-8 rounded-xl bg-accent group-hover:bg-accent-hover text-white flex items-center justify-center shadow-md shadow-accent/35"
          >
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-white animate-ping opacity-80" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-white" />
            <EnquiryIcon className="w-4 h-4" />
          </motion.span>
          <span
            style={{ writingMode: 'vertical-rl' }}
            className="rotate-180 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-white group-hover:text-accent transition-colors select-none"
          >
            Enquire Now
          </span>
        </motion.button>
      </div>

      {/* ── COMPACT FRAMER MOTION ENQUIRY MODAL ──────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="compact-enquiry-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="compact-enquiry-heading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeModal}
            className="fixed inset-0 z-[9999] bg-navy-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
          >
            <motion.div
              key="compact-enquiry-dialog"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl my-auto rounded-[22px] bg-white text-navy-900 border border-steel-300 shadow-2xl overflow-hidden"
            >
              {/* Sleek Navy Header */}
              <div className="px-5 py-3.5 bg-navy-900 text-white flex items-center justify-between gap-3 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse 65% 120% at 95% 20%, rgba(242,107,33,0.3), transparent 70%)',
                  }}
                />
                <div className="relative z-10 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-accent text-white flex items-center justify-center shrink-0">
                    <EnquiryIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-accent">
                      Instant OEM Quote Desk
                    </span>
                    <h2
                      id="compact-enquiry-heading"
                      className="font-heading font-bold text-base sm:text-lg text-white leading-tight"
                    >
                      Quick Product Enquiry
                    </h2>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close enquiry modal"
                  className="relative z-10 w-8 h-8 rounded-lg bg-white/10 hover:bg-accent text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <XIcon />
                </button>
              </div>

              {/* Body */}
              {submittedRef ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 sm:p-8 text-center space-y-4"
                >
                  <motion.div
                    initial={{ scale: 0.6 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    className="w-12 h-12 rounded-2xl bg-accent text-white flex items-center justify-center mx-auto shadow-lg shadow-accent/30"
                  >
                    <CheckIcon className="w-6 h-6" />
                  </motion.div>

                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-navy-900 text-accent font-mono text-[9.5px] font-bold uppercase tracking-widest">
                      Ref: {submittedRef}
                    </span>
                    <h3 className="mt-2 font-heading font-bold text-xl text-navy-900">
                      Enquiry Sent Successfully
                    </h3>
                    <p className="mt-1.5 text-xs text-steel-600 max-w-md mx-auto leading-relaxed">
                      Thanks <strong className="text-navy-900">{formData.fullName}</strong> ({formData.companyName}). Our team will send pricing &amp; lead-time details for your <strong className="text-navy-900">{selectedProducts.length} selected product{selectedProducts.length > 1 ? 's' : ''}</strong>
                      {images.length > 0 && (
                        <> along with <strong className="text-navy-900">{images.length} attachment{images.length > 1 ? 's' : ''}</strong></>
                      )}
                      {' '}to <strong className="text-navy-900">{formData.email}</strong>.
                    </p>
                  </div>

                  <div className="flex flex-wrap justify-center gap-1.5 pt-1">
                    {selectedProducts.map((p) => (
                      <span
                        key={p}
                        className="px-2.5 py-1 rounded-md bg-steel-50 border border-steel-300 font-mono text-[9.5px] font-semibold text-navy-900"
                      >
                        {p}
                      </span>
                    ))}
                  </div>

                  {images.length > 0 && (
                    <div className="flex flex-wrap justify-center gap-1.5 pt-1">
                      {images.map((img) => (
                        <span
                          key={img.id}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-accent/10 border border-accent/40 font-mono text-[9px] font-semibold text-navy-900"
                        >
                          <UploadIcon className="w-2.5 h-2.5 text-accent" />
                          {img.file.name.length > 20 ? `${img.file.name.slice(0, 18)}…` : img.file.name}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="pt-2 flex items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setFormData(INITIAL_FORM);
                        cleanupImages();
                      }}
                      className="px-4 py-2 rounded-btn bg-steel-100 hover:bg-steel-200 text-navy-900 font-mono text-[10px] font-bold uppercase tracking-wider cursor-pointer"
                    >
                      New Enquiry
                    </button>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="px-4 py-2 rounded-btn bg-navy-900 hover:bg-accent text-white font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-3.5">
                  {/* Compact Multi-Product Chip Selector */}
                  <div className="rounded-xl bg-steel-50 border border-steel-300/90 p-3">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-navy-900">
                        Select Products ({selectedProducts.length}) <span className="text-accent">*</span>
                      </span>
                      <input
                        type="text"
                        value={productQuery}
                        onChange={(e) => setProductQuery(e.target.value)}
                        placeholder="Quick filter..."
                        aria-label="Filter product list"
                        className="w-36 sm:w-44 px-2.5 py-1 rounded-md bg-white border border-steel-300 text-[11px] text-navy-900 placeholder:text-steel-400 focus:outline-none focus:border-accent"
                      />
                    </div>

                    <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-0.5">
                      {visibleProducts.map((product) => {
                        const active = selectedProducts.includes(product);
                        return (
                          <motion.button
                            key={product}
                            type="button"
                            layout
                            whileTap={{ scale: 0.96 }}
                            onClick={() => toggleProduct(product)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-colors cursor-pointer ${
                              active
                                ? 'bg-navy-900 text-white border-navy-900 shadow-2xs'
                                : 'bg-white text-navy-900 border-steel-300 hover:border-accent'
                            }`}
                          >
                            <span
                              className={`w-3.5 h-3.5 rounded flex items-center justify-center ${
                                active
                                  ? 'bg-accent text-white'
                                  : 'bg-steel-100 text-transparent'
                              }`}
                            >
                              <CheckIcon className="w-2.5 h-2.5" />
                            </span>
                            <span>{product}</span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* ── NEW: Attachments / Drawing upload ───────────── */}
                  <div className="rounded-xl bg-steel-50 border border-steel-300/90 p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-navy-900">
                        Reference Drawings / Photos ({images.length}/{MAX_IMAGES})
                      </span>
                      <span className="font-mono text-[9px] text-steel-500">
                        JPG · PNG · PDF · ≤ {MAX_IMAGE_MB} MB
                      </span>
                    </div>

                    <label
                      className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border-2 border-dashed transition-colors ${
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
                      <div className="mt-2 grid grid-cols-4 sm:grid-cols-5 gap-1.5">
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
                              className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-navy-900/85 hover:bg-accent text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                            >
                              <XIcon className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {imageError && (
                      <p className="mt-1.5 text-[10px] font-semibold text-red-600">
                        {imageError}
                      </p>
                    )}
                  </div>

                  {/* Compact 2-Column Essential Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="block font-mono text-[9.5px] font-bold uppercase tracking-wider text-navy-900 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Rajesh Sharma"
                        className="w-full px-3 py-2 rounded-lg bg-steel-50 border border-steel-300 text-xs text-navy-900 focus:bg-white focus:outline-none focus:border-accent"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[9.5px] font-bold uppercase tracking-wider text-navy-900 mb-1">
                        Company / OEM *
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        required
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="Apex Auto Components"
                        className="w-full px-3 py-2 rounded-lg bg-steel-50 border border-steel-300 text-xs text-navy-900 focus:bg-white focus:outline-none focus:border-accent"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[9.5px] font-bold uppercase tracking-wider text-navy-900 mb-1">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="buyer@company.com"
                        className="w-full px-3 py-2 rounded-lg bg-steel-50 border border-steel-300 text-xs text-navy-900 focus:bg-white focus:outline-none focus:border-accent"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[9.5px] font-bold uppercase tracking-wider text-navy-900 mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-3 py-2 rounded-lg bg-steel-50 border border-steel-300 text-xs text-navy-900 focus:bg-white focus:outline-none focus:border-accent"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[9.5px] font-bold uppercase tracking-wider text-navy-900 mb-1">
                        Est. Qty / Grade
                      </label>
                      <input
                        type="text"
                        name="quantity"
                        value={formData.quantity}
                        onChange={handleChange}
                        placeholder="e.g., 20k pcs · Gr 8.8 Zinc"
                        className="w-full px-3 py-2 rounded-lg bg-steel-50 border border-steel-300 text-xs text-navy-900 focus:bg-white focus:outline-none focus:border-accent"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[9.5px] font-bold uppercase tracking-wider text-navy-900 mb-1">
                        Spec / CAD Notes
                      </label>
                      <input
                        type="text"
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        placeholder="Size, finish, or city..."
                        className="w-full px-3 py-2 rounded-lg bg-steel-50 border border-steel-300 text-xs text-navy-900 focus:bg-white focus:outline-none focus:border-accent"
                      />
                    </div>
                  </div>

                  {errorMsg && (
                    <p className="text-[11px] font-semibold text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-1.5">
                      {errorMsg}
                    </p>
                  )}

                  {/* Compact Footer */}
                  <div className="pt-2 border-t border-steel-200 flex items-center justify-between gap-2">
                    <span className="font-mono text-[9.5px] text-steel-500">
                      IATF 16949 &amp; BIS Certified
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={closeModal}
                        className="px-3.5 py-2 rounded-btn bg-steel-100 hover:bg-steel-200 text-navy-900 font-mono text-[10px] font-bold uppercase tracking-wider cursor-pointer"
                      >
                        Close
                      </button>
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={isSubmitting ? undefined : { y: -1 }}
                        whileTap={isSubmitting ? undefined : { scale: 0.97 }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-btn bg-accent hover:bg-accent-hover disabled:opacity-65 text-white font-mono text-[10px] font-bold uppercase tracking-wider shadow-md shadow-accent/25 transition-colors cursor-pointer"
                      >
                        <span>
                          {isSubmitting ? 'Sending...' : 'Send Enquiry'}
                        </span>
                        {!isSubmitting && <SendIcon />}
                      </motion.button>
                    </div>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}