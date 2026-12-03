import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  Loader2,
  MessageCircle,
  Send,
  X,
} from 'lucide-react';
import { PLANET_PRODUCTS } from '../data/products';
import { ORBIT_CONTACT_INFO } from '../data/exportData';
import {
  LeadBuyerType,
  LeadSource,
  submitCommercialLead,
} from '../services/leadService';

interface QuoteModalProps {
  initialCategory?: string;
  initialVariant?: string;
  initialHsCode?: string;
  initialVolume?: string;
  initialNotes?: string;
  source?: LeadSource;
  onClose: () => void;
}

export function QuoteModal({
  initialCategory,
  initialVariant,
  initialHsCode,
  initialVolume,
  initialNotes,
  source = 'quote-modal',
  onClose,
}: QuoteModalProps) {
  const storedVisitor = (() => {
    try {
      const raw = localStorage.getItem('orbit_visitor_registered');
      return raw ? (JSON.parse(raw) as Partial<{ company: string; fullName: string; email: string; phone: string; country: string }>) : null;
    } catch {
      return null;
    }
  })();

  const [companyName, setCompanyName] = useState(storedVisitor?.company || '');
  const [contactName, setContactName] = useState(storedVisitor?.fullName || '');
  const [email, setEmail] = useState(storedVisitor?.email || '');
  const [phone, setPhone] = useState(storedVisitor?.phone || '');
  const [country, setCountry] = useState(storedVisitor?.country || '');
  const [buyerType, setBuyerType] = useState<LeadBuyerType>(
    'Importer / Distributor'
  );

  const defaultPlanet =
    PLANET_PRODUCTS.find((p) => p.name === initialCategory) ?? PLANET_PRODUCTS[0];

  const [category, setCategory] = useState(
    initialCategory || defaultPlanet.name
  );
  const [variant, setVariant] = useState(
    initialVariant || defaultPlanet.variants[0].name
  );
  const [volume, setVolume] = useState(
    initialVolume || '1–5 Metric Tons (LCL / Air)'
  );
  const [notes, setNotes] = useState(initialNotes || '');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const selectedPlanet =
    PLANET_PRODUCTS.find((p) => p.name === category) ?? PLANET_PRODUCTS[0];
  const selectedVariantObj =
    selectedPlanet.variants.find((v) => v.name === variant) ??
    selectedPlanet.variants[0];
  const resolvedHs = initialHsCode || selectedVariantObj?.hsCode || '';

  const handleCategoryChange = (newCat: string) => {
    setCategory(newCat);
    const matched = PLANET_PRODUCTS.find((p) => p.name === newCat);
    if (matched && matched.variants[0]) {
      setVariant(matched.variants[0].name);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const leadId = await submitCommercialLead({
        source,
        buyerType,
        companyName,
        contactName,
        email,
        phone,
        country,
        category,
        variant,
        hsCode: resolvedHs,
        volume,
        notes,
      });
      setSubmittedRef(leadId);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Could not save quotation enquiry. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Request a Quotation"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80"
    >
      <div className="relative w-full max-w-2xl max-h-[92vh] bg-[#070C1D] border border-[#D4AF6A]/45 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-white/10 bg-[#050814] flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF6A]">
              Global Export & Leader Desk · Ballia, India
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5F2EB]">
              Request a Commercial Quote
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Quotation Form"
            className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-[#F5F2EB]/80 hover:text-white hover:border-[#D4AF6A] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto orbit-scroll p-6">
          {submittedRef ? (
            <div className="py-6 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#1E7A55] mx-auto" />
              <h3 className="font-serif text-3xl text-[#EAD19E]">
                Enquiry Logged to Leader Desk
              </h3>
              <p className="text-sm text-[#F5F2EB]/82 max-w-md mx-auto leading-relaxed">
                Thank you, {contactName}. Your commercial enquiry for{' '}
                <strong className="text-[#F5F2EB]">
                  {variant} ({category}
                  {resolvedHs ? ` · HS ${resolvedHs}` : ''})
                </strong>{' '}
                for {country} has been saved directly to our trade team desk.
              </p>
              <div className="inline-block px-4 py-2 rounded-lg bg-[#050814] border border-[#D4AF6A]/35 font-mono text-xs text-[#D4AF6A]">
                Reference: {submittedRef}
              </div>

              <div className="pt-2 flex flex-wrap justify-center gap-2.5">
                <a
                  href={`${ORBIT_CONTACT_INFO.whatsappUrl}%20Ref%3A%20${encodeURIComponent(submittedRef)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-[#0B291E] border border-[#25D366]/55 text-xs font-semibold text-[#D6F5E5] flex items-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Fast-Track on WhatsApp</span>
                </a>
                <a
                  href={ORBIT_CONTACT_INFO.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-[#0B1E36] border border-[#38BDF8]/55 text-xs font-semibold text-[#BAE6FD] flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>Message on Telegram</span>
                </a>
              </div>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="orbit-btn-gold px-6 py-2.5 rounded-full text-xs font-bold cursor-pointer"
                >
                  Return to ORBIT Universe
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="p-3 rounded-lg bg-red-950/70 border border-red-400/50 text-xs text-red-200">
                  {errorMsg}
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-[#F5F2EB]/75 mb-1.5">
                  Business Channel
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(
                    [
                      'Importer / Distributor',
                      'Food Manufacturer (B2B)',
                      'Retail / Private Label',
                    ] as const
                  ).map((seg) => (
                    <button
                      key={seg}
                      type="button"
                      onClick={() => setBuyerType(seg)}
                      className={`px-3 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                        buyerType === seg
                          ? 'bg-[#D4AF6A]/20 border-[#D4AF6A] text-[#EAD19E]'
                          : 'bg-[#050814] border-white/12 text-[#F5F2EB]/75 hover:border-white/30'
                      }`}
                    >
                      {seg}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="q-company"
                    className="block text-xs font-medium text-[#F5F2EB]/75 mb-1.5"
                  >
                    Company / Organization *
                  </label>
                  <input
                    id="q-company"
                    required
                    maxLength={140}
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. Nordic Fine Foods AB"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#050814] border border-white/15 focus:border-[#D4AF6A] text-sm text-[#F5F2EB] outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="q-contact"
                    className="block text-xs font-medium text-[#F5F2EB]/75 mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="q-contact"
                    required
                    minLength={2}
                    maxLength={100}
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#050814] border border-white/15 focus:border-[#D4AF6A] text-sm text-[#F5F2EB] outline-none"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="q-email"
                    className="block text-xs font-medium text-[#F5F2EB]/75 mb-1.5"
                  >
                    Business Email *
                  </label>
                  <input
                    id="q-email"
                    type="email"
                    required
                    maxLength={160}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="buyer@company.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#050814] border border-white/15 focus:border-[#D4AF6A] text-sm text-[#F5F2EB] outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="q-phone"
                    className="block text-xs font-medium text-[#F5F2EB]/75 mb-1.5"
                  >
                    WhatsApp / Phone
                  </label>
                  <input
                    id="q-phone"
                    maxLength={40}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 / +1 / +49 ..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#050814] border border-white/15 focus:border-[#D4AF6A] text-sm text-[#F5F2EB] outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="q-country"
                    className="block text-xs font-medium text-[#F5F2EB]/75 mb-1.5"
                  >
                    Destination Country *
                  </label>
                  <input
                    id="q-country"
                    required
                    minLength={2}
                    maxLength={100}
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="Rotterdam, NL / USA"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#050814] border border-white/15 focus:border-[#D4AF6A] text-sm text-[#F5F2EB] outline-none"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="q-category"
                    className="block text-xs font-medium text-[#F5F2EB]/75 mb-1.5"
                  >
                    Ingredient Category
                  </label>
                  <select
                    id="q-category"
                    value={category}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#050814] border border-white/15 focus:border-[#D4AF6A] text-sm text-[#F5F2EB] outline-none"
                  >
                    {PLANET_PRODUCTS.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="q-variant"
                    className="block text-xs font-medium text-[#F5F2EB]/75 mb-1.5"
                  >
                    Variant (HS {resolvedHs})
                  </label>
                  <select
                    id="q-variant"
                    value={variant}
                    onChange={(e) => setVariant(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#050814] border border-white/15 focus:border-[#D4AF6A] text-sm text-[#F5F2EB] outline-none"
                  >
                    {selectedPlanet.variants.map((v) => (
                      <option key={v.id} value={v.name}>
                        {v.name} (HS {v.hsCode})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="q-volume"
                  className="block text-xs font-medium text-[#F5F2EB]/75 mb-1.5"
                >
                  Estimated Order Volume
                </label>
                <input
                  id="q-volume"
                  maxLength={100}
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#050814] border border-white/15 focus:border-[#D4AF6A] text-sm text-[#F5F2EB] outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="q-notes"
                  className="block text-xs font-medium text-[#F5F2EB]/75 mb-1.5"
                >
                  Packaging, Incoterm (FOB/CIF) & Spec Notes
                </label>
                <textarea
                  id="q-notes"
                  rows={3}
                  maxLength={1200}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share mesh size, private-label packaging, certifications needed, or delivery schedule..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#050814] border border-white/15 focus:border-[#D4AF6A] text-sm text-[#F5F2EB] outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-lg border border-white/15 text-xs font-medium text-[#F5F2EB]/80 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="orbit-btn-gold px-6 py-2.5 rounded-full text-xs font-bold tracking-wide flex items-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Submit Quotation Enquiry</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
