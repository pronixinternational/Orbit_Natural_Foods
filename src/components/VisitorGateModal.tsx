import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  Globe2,
  Loader2,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { PLANET_PRODUCTS } from '../data/products';
import { LanguageCode } from '../data/translations';
import {
  registerVisitorCheckIn,
  VisitorRole,
} from '../services/leadService';
import { loadProcessedCosmicAssets } from '../utils/cosmicAssets';

export interface StoredVisitorProfile {
  visitorId: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  country: string;
}

interface VisitorGateModalProps {
  language: LanguageCode;
  onComplete: (profile: StoredVisitorProfile) => void;
  onOpenLeaderDesk: () => void;
}

const BUYER_ROLES: VisitorRole[] = [
  'Importer / Distributor',
  'Food Manufacturer (B2B)',
  'Retail / Private Label',
  'Broker / Sourcing Agent',
  'Individual / Tasting',
];

export function VisitorGateModal({
  language,
  onComplete,
  onOpenLeaderDesk,
}: VisitorGateModalProps) {
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [country, setCountry] = useState('');
  const [buyerRole, setBuyerRole] = useState<VisitorRole>(
    'Importer / Distributor'
  );
  const [interestedProduct, setInterestedProduct] = useState('All Products');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    loadProcessedCosmicAssets()
      .then((assets) => {
        if (mounted) setLogoUrl(assets.logoDataUrl);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const visitorId = await registerVisitorCheckIn({
        fullName,
        email,
        phone,
        company,
        country,
        buyerRole,
        interestedProduct,
        language,
        landingPath: window.location.hash || '#/',
      });
      const profile: StoredVisitorProfile = {
        visitorId,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        company: company.trim(),
        country: country.trim(),
      };
      try {
        localStorage.setItem(
          'orbit_visitor_registered',
          JSON.stringify(profile)
        );
      } catch {
        // Ignore storage quota exceptions
      }
      onComplete(profile);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to complete visitor registration. Please check your details.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="ORBIT Natural Foods Visitor Check-In"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#030612]/88 backdrop-blur-md"
    >
      <div className="relative w-full max-w-xl max-h-[94dvh] rounded-2xl bg-gradient-to-b from-[#081229] to-[#050A1B] border border-[#F2C464]/45 shadow-[0_25px_70px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden">
        {/* Top Crest */}
        <div className="px-5 sm:px-7 py-4 border-b border-white/10 bg-[#040817] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            {logoUrl ? (
              <img
                src={logoUrl}
                alt="ORBIT Natural Foods"
                referrerPolicy="no-referrer"
                className="h-9 w-auto object-contain shrink-0"
              />
            ) : (
              <span className="font-serif italic text-xl font-bold text-[#F4D38B]">
                ORBIT®
              </span>
            )}
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#F2C464] font-semibold truncate">
                Global Trade Gate · Ballia, India
              </p>
              <h2 className="font-serif text-lg sm:text-xl font-semibold text-white leading-tight truncate">
                Enter the ORBIT Ingredient Universe
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenLeaderDesk}
            className="px-2.5 py-1.5 rounded-lg border border-[#F2C464]/35 hover:border-[#F2C464] text-[11px] font-medium text-[#F4D38B] flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Leader Desk</span>
          </button>
        </div>

        {/* Form Body */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto orbit-scroll p-5 sm:p-7 space-y-4"
        >
          <div className="p-3 rounded-xl bg-[#0B1938]/75 border border-[#1E7A55]/45 flex items-start gap-2.5 text-xs text-[#F5F2EB]/85 leading-relaxed">
            <Sparkles className="w-4 h-4 text-[#F2C464] shrink-0 mt-0.5" />
            <p>
              Welcome to <strong className="text-[#F4D38B]">ORBIT Natural Foods</strong>. Please share your trade or visitor details once to unlock full 3D universe specs, HS-code sheets, and export quotations.
            </p>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-lg bg-red-950/75 border border-red-400/50 text-xs text-red-200">
              {errorMsg}
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="vis-name"
                className="block text-xs font-medium text-[#F5F2EB]/80 mb-1"
              >
                Full Name *
              </label>
              <input
                id="vis-name"
                required
                minLength={2}
                maxLength={100}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Aarav Sharma / Alex Meyer"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#040817] border border-white/15 focus:border-[#F2C464] text-sm text-white outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="vis-email"
                className="block text-xs font-medium text-[#F5F2EB]/80 mb-1"
              >
                Email Address *
              </label>
              <input
                id="vis-email"
                type="email"
                required
                maxLength={160}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#040817] border border-white/15 focus:border-[#F2C464] text-sm text-white outline-none"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3.5">
            <div>
              <label
                htmlFor="vis-phone"
                className="block text-xs font-medium text-[#F5F2EB]/80 mb-1"
              >
                WhatsApp / Phone
              </label>
              <input
                id="vis-phone"
                maxLength={40}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 / +1 / +49..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#040817] border border-white/15 focus:border-[#F2C464] text-sm text-white outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="vis-company"
                className="block text-xs font-medium text-[#F5F2EB]/80 mb-1"
              >
                Company / Store Name
              </label>
              <input
                id="vis-company"
                maxLength={140}
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Company or Individual"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#040817] border border-white/15 focus:border-[#F2C464] text-sm text-white outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="vis-country"
                className="block text-xs font-medium text-[#F5F2EB]/80 mb-1"
              >
                Country *
              </label>
              <input
                id="vis-country"
                required
                minLength={2}
                maxLength={80}
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="India / UAE / USA / DE"
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#040817] border border-white/15 focus:border-[#F2C464] text-sm text-white outline-none"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="vis-role"
                className="block text-xs font-medium text-[#F5F2EB]/80 mb-1"
              >
                Visitor Profile
              </label>
              <select
                id="vis-role"
                value={buyerRole}
                onChange={(e) => setBuyerRole(e.target.value as VisitorRole)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#040817] border border-white/15 focus:border-[#F2C464] text-sm text-white outline-none"
              >
                {BUYER_ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="vis-product"
                className="block text-xs font-medium text-[#F5F2EB]/80 mb-1"
              >
                Primary Product Interest
              </label>
              <select
                id="vis-product"
                value={interestedProduct}
                onChange={(e) => setInterestedProduct(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#040817] border border-white/15 focus:border-[#F2C464] text-sm text-white outline-none"
              >
                <option value="All Products">All 8 Ingredient Categories</option>
                {PLANET_PRODUCTS.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name} ({p.variants[0]?.hsCode})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-[11px] text-[#F5F2EB]/60 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#48A97B] shrink-0" />
              <span>One-time check-in · Saved securely to ORBIT Desk</span>
            </p>

            <button
              type="submit"
              disabled={submitting}
              className="orbit-btn-gold px-6 py-3 rounded-full text-xs sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 whitespace-nowrap"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Entering Universe...</span>
                </>
              ) : (
                <>
                  <Globe2 className="w-4 h-4" />
                  <span>Enter ORBIT Universe</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
