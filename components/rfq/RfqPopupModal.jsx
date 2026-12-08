'use client';

import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { siteConfig } from '@/lib/site-config';

/* ── Inline Icons ───────────────────────────────────────────── */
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

function FileIcon({ className = 'w-3 h-3' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  );
}

/* ── Attachment constraints ─────────────────────────────────── */
const MAX_IMAGES = 5;
const MAX_IMAGE_MB = 5;
const ACCEPTED_TYPES = 'image/jpeg,image/png,image/webp,image/jpg,application/pdf';

export default function RfqPopupModal({
  isOpen,
  onClose,
  selectedProducts = [],
  onRemoveProduct,
  onClearProducts,
}) {
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    quantity: '25,000 – 50,000 pcs',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState(null);

  /* NEW: image / drawing attachments */
  const [images, setImages] = useState([]); // { id, file, preview }
  const [imageError, setImageError] = useState('');
  const fileInputRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!mounted || !isOpen) return null;

  const productNamesList = selectedProducts.map((p) => p.name);

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errorMsg) setErrorMsg('');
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

  /* ── Submit via FormData (supports files) ─────────────── */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name.trim() || !formData.email.trim()) {
      setErrorMsg('Please enter your name and email address.');
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('name', formData.name);
      fd.append('company', formData.company);
      fd.append('email', formData.email);
      fd.append('phone', formData.phone);
      fd.append('quantity', formData.quantity);
      fd.append('notes', formData.notes);
      fd.append('items', JSON.stringify(productNamesList));
      fd.append('selectedDetails', JSON.stringify(selectedProducts));
      images.forEach((img) => fd.append('images', img.file));

      const res = await fetch('/api/rfq', {
        method: 'POST',
        body: fd, // browser sets multipart boundary
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not send RFQ.');
      }

      setSubmittedRef(data.referenceId || `MCS-RFQ-${Date.now().toString().slice(-6)}`);
      onClearProducts?.();
    } catch (err) {
      setErrorMsg(err.message || 'Failed to send RFQ.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmittedRef(null);
    setErrorMsg('');
    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      quantity: '25,000 – 50,000 pcs',
      notes: '',
    });
    cleanupImages();
    onClose?.();
  };

  const whatsappText = encodeURIComponent(
    `Hello MCS Fasteners OEM Desk,\n\nProducts: ${
      productNamesList.length ? productNamesList.join(', ') : 'General / Custom Spec'
    }\nQty: ${formData.quantity}\nCompany: ${formData.company || '-'}\nName: ${
      formData.name || '-'
    }\nNotes: ${formData.notes || '-'}`
  );

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="rfq-modal-title"
      style={{ position: 'fixed', inset: 0, zIndex: 99999 }}
      className="flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={handleResetAndClose}
        style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(5, 16, 28, 0.78)' }}
      />

      {/* Modal Card */}
      <div
        style={{ position: 'relative', zIndex: 10, backgroundColor: '#ffffff' }}
        className="w-full max-w-2xl rounded-[20px] border border-steel-300 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
      >
        <div
          style={{ backgroundColor: '#0B1F33' }}
          className="text-white px-6 py-5 border-b border-white/10 shrink-0"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2
                id="rfq-modal-title"
                className="font-heading font-bold text-xl sm:text-2xl text-white"
              >
                Request for Quotation (RFQ)
              </h2>
            </div>

            <button
              type="button"
              onClick={handleResetAndClose}
              aria-label="Close popup"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer shrink-0"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          {submittedRef ? (
            <div className="py-6 text-center space-y-4">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                Ref ID: {submittedRef}
              </span>
              <h3 className="font-heading font-bold text-2xl text-navy-900">
                RFQ Dispatched Successfully
              </h3>
              <p className="text-xs sm:text-sm text-steel-600 max-w-md mx-auto">
                Sent to <strong className="text-navy-900">{siteConfig.contact.email}</strong> and{' '}
                <strong className="text-navy-900">{formData.email}</strong>.
                {images.length > 0 && (
                  <>
                    {' '}
                    <strong className="text-navy-900">
                      {images.length} attachment{images.length > 1 ? 's' : ''}
                    </strong>{' '}
                    included.
                  </>
                )}
              </p>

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

              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-6 py-3 rounded-btn bg-navy-900 hover:bg-accent text-white font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Selected Products by Name */}
              <div className="rounded-xl bg-steel-50 border border-steel-300/80 p-3.5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[9.5px] font-bold uppercase tracking-[0.2em] text-steel-500">
                    Selected Products ({selectedProducts.length})
                  </span>
                  {selectedProducts.length > 0 && (
                    <button
                      type="button"
                      onClick={() => onClearProducts?.()}
                      className="font-mono text-[9.5px] uppercase tracking-wider text-accent hover:underline cursor-pointer"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                {selectedProducts.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProducts.map((prod) => (
                      <span
                        key={prod.code}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-navy-900 text-white text-xs font-medium"
                      >
                        <span>{prod.name}</span>
                        {onRemoveProduct && (
                          <button
                            type="button"
                            onClick={() => onRemoveProduct(prod.code)}
                            aria-label={`Remove ${prod.name}`}
                            className="text-steel-300 hover:text-accent font-bold cursor-pointer"
                          >
                            ×
                          </button>
                        )}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-steel-500">
                    No product selected—enter your fastener type, size, grade, or drawing details below.
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-navy-900 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange('name')}
                    placeholder="Full name"
                    className="w-full px-3.5 py-2.5 rounded-btn bg-steel-50 border border-steel-300 text-xs sm:text-sm text-navy-900 focus:outline-none focus:border-accent"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-navy-900 mb-1">
                    Your Email (Receives Copy) *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange('email')}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 rounded-btn bg-steel-50 border border-steel-300 text-xs sm:text-sm text-navy-900 focus:outline-none focus:border-accent"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-navy-900 mb-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={handleChange('company')}
                    placeholder="Company name"
                    className="w-full px-3.5 py-2.5 rounded-btn bg-steel-50 border border-steel-300 text-xs sm:text-sm text-navy-900 focus:outline-none focus:border-accent"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-navy-900 mb-1">
                    Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange('phone')}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-3.5 py-2.5 rounded-btn bg-steel-50 border border-steel-300 text-xs sm:text-sm text-navy-900 focus:outline-none focus:border-accent"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-navy-900 mb-1">
                  Estimated Quantity
                </label>
                <select
                  value={formData.quantity}
                  onChange={handleChange('quantity')}
                  className="w-full px-3.5 py-2.5 rounded-btn bg-steel-50 border border-steel-300 text-xs sm:text-sm text-navy-900 focus:outline-none focus:border-accent"
                >
                  <option value="Sample / PPAP Lot">Sample / PPAP Lot</option>
                  <option value="10,000 – 25,000 pcs">10,000 – 25,000 pcs</option>
                  <option value="25,000 – 50,000 pcs">25,000 – 50,000 pcs</option>
                  <option value="100,000+ pcs / Annual Contract">100,000+ pcs / Annual Contract</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-navy-900 mb-1">
                  Specification / Drawing Notes
                </label>
                <textarea
                  rows={3}
                  value={formData.notes}
                  onChange={handleChange('notes')}
                  placeholder="Thread size, length, grade, plating, or drawing notes..."
                  className="w-full px-3.5 py-2.5 rounded-btn bg-steel-50 border border-steel-300 text-xs sm:text-sm text-navy-900 focus:outline-none focus:border-accent resize-none"
                />
              </div>

              {/* ── NEW: DRAWING / PHOTO UPLOAD ───────────────── */}
              <div className="rounded-xl bg-steel-50 border border-steel-300/80 p-3.5">
                <div className="flex items-center justify-between gap-2 mb-2">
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
                    ref={fileInputRef}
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
                          <div className="w-full h-full flex flex-col items-center justify-center gap-1 bg-steel-100">
                            <FileIcon className="w-4 h-4 text-navy-900" />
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
                <p className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2 text-xs font-medium text-red-700">
                  {errorMsg}
                </p>
              )}

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 py-3 rounded-btn border border-steel-300 hover:border-accent text-navy-900 hover:text-accent font-mono text-[10.5px] font-bold uppercase tracking-wider"
                >
                  Send via WhatsApp
                </a>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-btn bg-accent hover:bg-accent-hover disabled:opacity-60 text-white font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  {submitting ? 'Sending...' : 'Send RFQ '}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}