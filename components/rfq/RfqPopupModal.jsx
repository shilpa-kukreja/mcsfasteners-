'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { siteConfig } from '@/lib/site-config';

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name.trim() || !formData.email.trim()) {
      setErrorMsg('Please enter your name and email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/rfq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          items: productNamesList,
          selectedDetails: selectedProducts,
        }),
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
              {/* <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent mb-1">
                OEM Quotation Request · Admin &amp; User Copy
              </span> */}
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
              </p>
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