import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ExternalLink,
  Factory,
  FlaskConical,
  Globe,
  Grid2X2,
  Leaf,
  MapPin,
  MessageCircle,
  Package,
  Send,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Sprout,
  Wheat,
} from 'lucide-react';
import {
  ExperienceSectionId,
  PLANET_PRODUCTS,
  PlanetProduct,
  ProductCategoryGroup,
} from '../data/products';
import {
  EXPORT_CERTIFICATION_GROUPS,
  ORBIT_CONTACT_INFO,
} from '../data/exportData';
import { UIStrings } from '../data/translations';
import {
  getEarthNetworkBannerDataUrl,
  getProductCardVisual,
  loadAllPhotorealisticCardVisuals,
} from '../utils/productArtwork';
import {
  getRawPlanetAssetPath,
  loadProcessedCosmicAssets,
} from '../utils/cosmicAssets';
import { ExportCalculatorWidget } from './ExportCalculatorWidget';
import { playHoverChime, playPlanetClickChime } from '../utils/uiAudio';

interface HomeScrollSectionsProps {
  strings: UIStrings['sections'];
  onSelectProduct: (planet: PlanetProduct) => void;
  onOpenProductsPage: () => void;
  onOpenExperience: (section: ExperienceSectionId) => void;
  onOpenQuote: (context?: {
    category?: string;
    variant?: string;
    hsCode?: string;
    volume?: string;
    notes?: string;
  }) => void;
  onOpenLeaderDesk: () => void;
  onScrollToTop: () => void;
}

const DISPLAY_ORDER: PlanetProduct['id'][] = [
  'jaggery',
  'moringa',
  'corn',
  'onion',
  'rice',
  'garlic',
  'makhana',
  'ghee',
];

const FILTERS: {
  id: 'all' | ProductCategoryGroup;
  label: string;
  icon: typeof Grid2X2;
}[] = [
  { id: 'all', label: 'All Products', icon: Grid2X2 },
  { id: 'plant-based', label: 'Plant Based', icon: Sprout },
  { id: 'grains-cereals', label: 'Grains & Cereals', icon: Wheat },
  { id: 'dehydrated-veg', label: 'Dehydrated Vegetables', icon: Leaf },
  { id: 'traditional-foods', label: 'Traditional Foods', icon: Package },
];

export function HomeScrollSections({
  strings,
  onSelectProduct,
  onOpenProductsPage,
  onOpenExperience,
  onOpenQuote,
  onOpenLeaderDesk,
  onScrollToTop,
}: HomeScrollSectionsProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | ProductCategoryGroup>(
    'all'
  );
  const [cardPhotos, setCardPhotos] = useState<Record<string, string>>({});
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [planetOrbs, setPlanetOrbs] = useState<Record<string, string>>({});

  useEffect(() => {
    let mounted = true;
    loadAllPhotorealisticCardVisuals(PLANET_PRODUCTS)
      .then((map) => {
        if (mounted) setCardPhotos(map);
      })
      .catch(() => {});
    loadProcessedCosmicAssets()
      .then((assets) => {
        if (!mounted) return;
        setLogoUrl(assets.logoDataUrl);
        setPlanetOrbs(assets.planetDataUrls);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const orderedProducts = useMemo(() => {
    const map = new Map(PLANET_PRODUCTS.map((p) => [p.id, p]));
    const sorted = DISPLAY_ORDER.map((id) => map.get(id)!).filter(Boolean);
    if (activeFilter === 'all') return sorted;
    return sorted.filter((p) => p.categoryGroup === activeFilter);
  }, [activeFilter]);

  const earthBanner = useMemo(() => getEarthNetworkBannerDataUrl(), []);

  return (
    <div id="home-scroll-content" className="w-full bg-[#FAF7F0] text-[#0B152B]">
      {/* CHAPTER 2: Our Product Universe Banner & 8-Card Photorealistic Grid with HS Codes */}
      <section
        id="section-product-universe"
        className="relative bg-[#071128] text-[#F5F2EB] overflow-hidden"
      >
        <div className="absolute inset-y-0 right-0 w-full lg:w-[62%] pointer-events-none">
          <img
            src="/src/assets/images/origin_indian_farmland_1796249331676.jpg"
            alt="Sunlit Indian agricultural fields"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-78"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #071128 0%, rgba(7,17,40,0.92) 30%, rgba(7,17,40,0.42) 65%, rgba(7,17,40,0.32) 100%)',
            }}
          />
        </div>

        <svg
          className="absolute inset-0 w-full h-full pointer-events-none opacity-65"
          viewBox="0 0 1440 280"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 265 C 380 260, 540 80, 920 12"
            stroke="#F2C464"
            strokeWidth="2.5"
            fill="none"
          />
        </svg>

        <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 pt-12 pb-16 lg:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="font-serif italic text-3xl sm:text-5xl font-semibold text-[#F4D38B] tracking-tight inline-flex items-center gap-2.5">
              <span>{strings.universeTitle}</span>
              <Leaf className="w-6 h-6 text-[#F2C464]" aria-hidden="true" />
            </h2>
            <p className="text-sm sm:text-base text-[#F5F2EB]/90 mt-2.5">
              {strings.universeSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {[
              { icon: Leaf, label: 'Natural\nIngredients' },
              { icon: FlaskConical, label: 'Quality\nAssured' },
              { icon: Package, label: 'Bulk & Retail\nSupply' },
              { icon: Globe, label: 'Export to 28+\nCountries' },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center text-center"
              >
                <span className="w-10 h-10 rounded-full border border-[#F2C464]/70 bg-[#071128]/75 flex items-center justify-center text-[#F4D38B] mb-1.5">
                  <Icon className="w-4 h-4" />
                </span>
                <span className="text-[11px] leading-tight text-[#F5F2EB]/90 whitespace-pre-line">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <svg
          className="block w-full h-8 sm:h-11 text-[#FAF7F0]"
          viewBox="0 0 1440 50"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,40 Q720,-10 1440,40 L1440,50 L0,50 Z"
            fill="currentColor"
          />
        </svg>
      </section>

      {/* Filter Pills & 8 Photorealistic Product Cards */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-4 pb-12 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter products by category"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTERS.map((f) => {
              const Icon = f.icon;
              const isActive = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    playPlanetClickChime();
                    setActiveFilter(f.id);
                  }}
                  className={`px-3.5 py-2 rounded-full border text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#09132B] border-[#09132B] text-[#F5F2EB] shadow-md'
                      : 'bg-white border-[#D9D2C5] text-[#222B3F] hover:border-[#D49B35]'
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 ${isActive ? 'text-[#F2C464]' : 'text-[#5C6475]'}`}
                  />
                  <span>{f.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenProductsPage}
            className="text-xs font-semibold text-[#8E6A28] hover:text-[#09132B] flex items-center gap-1.5 whitespace-nowrap cursor-pointer self-start sm:self-auto"
          >
            <span>Enter ORBIT Village Bazaar Showcase</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {orderedProducts.map((planet) => {
            const visualUrl =
              cardPhotos[planet.id] ?? getProductCardVisual(planet);
            const primaryHs = planet.variants[0]?.hsCode ?? '';
            return (
              <article
                key={planet.id}
                className="group relative rounded-2xl overflow-hidden bg-[#121928] border border-[#D4AF6A]/30 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-200 aspect-[16/10.5]"
              >
                <button
                  type="button"
                  onMouseEnter={() => playHoverChime()}
                  onClick={() => {
                    playPlanetClickChime();
                    onSelectProduct(planet);
                  }}
                  className="w-full h-full text-left relative block cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F2C464]"
                >
                  <img
                    src={visualUrl}
                    alt={`${planet.name} — ${planet.cardSubtitle} (HS ${primaryHs})`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(8,12,24,0.04) 28%, rgba(8,12,24,0.84) 76%, rgba(8,12,24,0.97) 100%)',
                    }}
                  />

                  <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] text-[#F2C464] tracking-wider tabular-nums">
                        HS {primaryHs}
                      </p>
                      <h3 className="font-sans text-lg font-bold text-white leading-tight truncate">
                        {planet.name}
                      </h3>
                      <p className="text-xs text-[#F5F2EB]/85 truncate mt-0.5">
                        {planet.cardSubtitle}
                      </p>
                    </div>

                    <span className="w-8 h-8 rounded-full border border-[#F2C464] bg-[#09132B]/75 group-hover:bg-gradient-to-b group-hover:from-[#FFF0B8] group-hover:to-[#D49B35] text-[#F4D38B] group-hover:text-[#050814] flex items-center justify-center shrink-0 transition-all">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* CHAPTER 3: Export Container & Logistics Estimator Calculator */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 pb-16">
        <ExportCalculatorWidget
          title={strings.calculatorTitle}
          onRequestQuoteWithSpec={(spec) => onOpenQuote(spec)}
        />
      </section>

      {/* CHAPTER 4: Dual Channel Supply — B2B Industrial & Retail Packaging */}
      <section className="border-t border-[#E6DFD1] bg-white/65 py-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs uppercase tracking-[0.24em] text-[#9A7125] font-semibold">
              Dual-Channel Export Solutions
            </p>
            <h2 className="font-serif italic text-3xl sm:text-4xl font-semibold text-[#09132B] mt-1.5">
              Engineered for Global Food Manufacturers & Luxury Retail Shelves
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-7">
            <div className="rounded-2xl bg-[#071128] text-[#F5F2EB] overflow-hidden border border-[#F2C464]/30 shadow-xl flex flex-col justify-between">
              <div className="p-7 sm:p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl border border-[#F2C464]/60 bg-[#0D1A3A] flex items-center justify-center text-[#F4D38B]">
                    <Factory className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#F2C464]">
                      Industrial & Wholesale Division
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-white">
                      B2B Standardized Ingredients
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-[#F5F2EB]/82 leading-relaxed">
                  Supplied in 20–25 kg multi-wall craft bags, foil-lined fiber
                  drums, 850 kg FIBC jumbo totes, and lacquered export drums
                  with calibrated 30–120 mesh sizes and locked seasonal contracts.
                </p>

                <ul className="grid sm:grid-cols-2 gap-2.5 pt-2 text-xs text-[#F5F2EB]/88">
                  {[
                    'NABL / ISO-17025 Batch Lab COA',
                    'Optical Color Sorting & X-Ray',
                    '500 kg Trial & FCL Container Loads',
                    'FOB, CIF, CFR & EXW India Terms',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#F2C464] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="px-7 sm:px-8 pb-7 pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playPlanetClickChime();
                    onOpenQuote({ category: 'B2B Bulk Supply' });
                  }}
                  className="orbit-btn-gold px-5 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 cursor-pointer"
                >
                  <span>Request B2B Spec Sheet</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenExperience('b2b-ingredients')}
                  className="orbit-btn-glass px-4 py-2.5 rounded-full text-xs font-semibold cursor-pointer"
                >
                  Explore Capabilities
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-[#071128] text-[#F5F2EB] overflow-hidden border border-[#F2C464]/30 shadow-xl grid sm:grid-cols-12">
              <div className="sm:col-span-5 h-52 sm:h-full overflow-hidden">
                <img
                  src="/src/assets/images/retail_packaging_showcase_1796249332320.jpg"
                  alt="ORBIT matte black and champagne gold retail pouches and glass jars"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-7 p-7 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-xl border border-[#F2C464]/60 bg-[#0D1A3A] flex items-center justify-center text-[#F4D38B]">
                      <ShoppingBag className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#F2C464]">
                        Consumer & OEM Division
                      </p>
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-white">
                        Matte-Black Retail Range
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-[#F5F2EB]/82 leading-relaxed">
                    Nitrogen-flushed UV-barrier matte pouches, faceted glass
                    jars with champagne-gold closures, and FDA / EU / GCC
                    multilingual private-label packaging ready for gourmet retail.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      playPlanetClickChime();
                      onOpenQuote({ category: 'Retail / Private Label' });
                    }}
                    className="orbit-btn-gold px-5 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 cursor-pointer"
                  >
                    <span>Private Label Inquiry</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenExperience('retail-products')}
                    className="orbit-btn-glass px-4 py-2.5 rounded-full text-xs font-semibold cursor-pointer"
                  >
                    Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 5: Verified Indian & International Export Certifications Framework */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 py-16">
        <div className="grid lg:grid-cols-12 gap-8 items-start mb-10">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs uppercase tracking-[0.24em] text-[#9A7125] font-semibold">
              Verified Regulatory & Quality Framework
            </p>
            <h2 className="font-serif italic text-3xl sm:text-4xl font-semibold text-[#09132B]">
              {strings.complianceTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#2D3648] leading-relaxed">
              International food exports from India require strict statutory
              registration and consignment-level lab testing. We support every
              mandatory registration and market-specific compliance certificate
              required by your destination customs upon order confirmation.
            </p>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl overflow-hidden border border-[#D4AF6A]/40 shadow-md aspect-[4/3]">
              <img
                src="/src/assets/images/quality_assurance_lab_1796249332924.jpg"
                alt="Food quality assurance analytical testing laboratory"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden border border-[#D4AF6A]/40 shadow-md aspect-[4/3]">
              <img
                src="/src/assets/images/global_export_logistics_1796249333504.jpg"
                alt="Global maritime export shipping terminal"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {EXPORT_CERTIFICATION_GROUPS.map((group) => (
            <div
              key={group.groupTitle}
              className="rounded-2xl bg-white border border-[#E6DFD1] p-6 space-y-4 shadow-xs"
            >
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#09132B] flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#1E7A55]" />
                  <span>{group.groupTitle}</span>
                </h3>
                <p className="text-xs text-[#5F687B] mt-0.5">{group.subtitle}</p>
              </div>

              <div className="space-y-3 divide-y divide-[#EFEAE0]">
                {group.items.map((item) => (
                  <div key={item.code} className="pt-3 first:pt-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-bold text-[#09132B]">
                        {item.code}
                      </span>
                      <span className="font-mono text-[10.5px] text-[#8E6A28]">
                        {item.appliesTo}
                      </span>
                    </div>
                    <p className="text-[11px] font-medium text-[#1E7A55] mt-0.5">
                      {item.authority}
                    </p>
                    <p className="text-xs text-[#2D3648] mt-1 leading-relaxed">
                      {item.scope}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onOpenExperience('quality-assurance')}
            className="px-5 py-2.5 rounded-full bg-[#09132B] hover:bg-[#132347] text-[#F5F2EB] text-xs font-semibold flex items-center gap-2 cursor-pointer transition-colors"
          >
            <Award className="w-4 h-4 text-[#F2C464]" />
            <span>Full Lab & Compliance Protocol</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenExperience('global-export')}
            className="px-5 py-2.5 rounded-full border border-[#09132B]/25 hover:border-[#9A7125] text-[#09132B] text-xs font-semibold flex items-center gap-2 cursor-pointer transition-colors"
          >
            <Globe className="w-4 h-4 text-[#9A7125]" />
            <span>Export Ports & Documentation</span>
          </button>
        </div>
      </section>

      {/* CHAPTER 6: Bulk Supply CTA Banner */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 pb-14">
        <div className="rounded-2xl bg-[#071128] border border-[#F2C464]/35 overflow-hidden shadow-xl">
          <div className="grid lg:grid-cols-12 items-center">
            <div className="lg:col-span-3 h-28 lg:h-full overflow-hidden hidden sm:block">
              <img
                src={earthBanner}
                alt="Global trade network"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 p-6 lg:py-8">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F4D38B]">
                {strings.bulkCtaTitle}
              </h2>
              <p className="text-xs sm:text-sm text-[#F5F2EB]/82 mt-1.5 leading-relaxed">
                Connect with our Ballia, Uttar Pradesh office or export desk for
                specifications, container pricing, and sample courier dispatch.
              </p>
            </div>

            <div className="lg:col-span-3 p-6 pt-0 lg:pt-6 flex flex-wrap lg:justify-end gap-2.5">
              <button
                type="button"
                onClick={() => {
                  playPlanetClickChime();
                  onOpenQuote();
                }}
                className="orbit-btn-gold px-5 py-3 rounded-full text-xs font-bold flex items-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <span>{strings.requestQuote}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 7: Cosmic Brand Footer with Ballia Office, Maps, WhatsApp & Telegram QR */}
      <footer className="bg-[#040817] text-[#F5F2EB] border-t border-[#F2C464]/20 pt-12 pb-12">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            {/* Brand + Ballia Address + Google Maps */}
            <div className="lg:col-span-4 space-y-4">
              {logoUrl ? (
                <img
                  src={logoUrl}
                  alt="Orbit® Natural Foods"
                  referrerPolicy="no-referrer"
                  className="h-12 w-auto object-contain"
                />
              ) : (
                <p className="font-serif italic text-2xl font-bold text-[#F4D38B]">
                  ORBIT Natural Foods
                </p>
              )}
              <p className="text-xs text-[#F5F2EB]/75 leading-relaxed max-w-sm">
                Authentic Indian natural food ingredients and retail pantry
                essentials, cultivated responsibly and exported worldwide.
              </p>

              <div className="p-3.5 rounded-xl bg-[#071128] border border-[#1E7A55]/50 space-y-1.5">
                <p className="text-xs font-semibold text-white flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#F2C464] shrink-0" />
                  <span>{ORBIT_CONTACT_INFO.balliaTitle}</span>
                </p>
                <p className="text-[11px] text-[#F5F2EB]/75">
                  {ORBIT_CONTACT_INFO.balliaAddress}
                </p>
                <a
                  href={ORBIT_CONTACT_INFO.balliaMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F4D38B] hover:underline pt-0.5"
                >
                  <span>View Location on Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* 8 Product Planets + HS Codes */}
            <div className="lg:col-span-4">
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#F2C464] font-semibold mb-3">
                8 Product Planets & HS Codes
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {PLANET_PRODUCTS.map((p) => {
                  const orb = planetOrbs[p.id] ?? getRawPlanetAssetPath(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        playPlanetClickChime();
                        onSelectProduct(p);
                      }}
                      className="flex items-center justify-between gap-2 text-left py-1 text-xs text-[#F5F2EB]/82 hover:text-[#F4D38B] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <img
                          src={orb}
                          alt=""
                          aria-hidden="true"
                          referrerPolicy="no-referrer"
                          className="w-4 h-4 rounded-full object-contain shrink-0"
                        />
                        <span className="truncate">{p.name}</span>
                      </span>
                      <span className="font-mono text-[10px] text-[#F2C464]/70 shrink-0 tabular-nums">
                        {p.variants[0]?.hsCode}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap gap-3 text-xs">
                <button
                  type="button"
                  onClick={onOpenProductsPage}
                  className="text-[#F4D38B] hover:underline cursor-pointer"
                >
                  Village Shop Showcase →
                </button>
                <button
                  type="button"
                  onClick={onOpenLeaderDesk}
                  className="text-[#F2C464]/85 hover:text-[#FFE39D] inline-flex items-center gap-1 cursor-pointer"
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Leader Desk</span>
                </button>
              </div>
            </div>

            {/* WhatsApp & Telegram Direct Trade Desk + QR Cards */}
            <div className="lg:col-span-4 space-y-3 text-xs">
              <h3 className="text-xs uppercase tracking-[0.2em] text-[#F2C464] font-semibold">
                WhatsApp & Telegram Trade Desk
              </h3>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={ORBIT_CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-[#0B291E] hover:bg-[#123B2B] border border-[#25D366]/45 text-center transition-colors"
                >
                  <div className="w-20 h-20 mx-auto rounded-lg bg-white p-1 overflow-hidden">
                    <img
                      src={ORBIT_CONTACT_INFO.whatsappQrPath}
                      alt="WhatsApp QR +91 87951 85507"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="mt-1.5 font-semibold text-[#25D366] flex items-center justify-center gap-1 text-[11px]">
                    <MessageCircle className="w-3 h-3" />
                    <span>WhatsApp</span>
                  </p>
                  <p className="font-mono text-[10px] text-[#F5F2EB]/75">
                    {ORBIT_CONTACT_INFO.whatsappDisplay}
                  </p>
                </a>

                <a
                  href={ORBIT_CONTACT_INFO.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-[#0B1E36] hover:bg-[#122D4F] border border-[#38BDF8]/45 text-center transition-colors"
                >
                  <div className="w-20 h-20 mx-auto rounded-lg bg-white p-1 overflow-hidden">
                    <img
                      src={ORBIT_CONTACT_INFO.telegramQrPath}
                      alt="Telegram QR +91 87951 85507"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="mt-1.5 font-semibold text-[#38BDF8] flex items-center justify-center gap-1 text-[11px]">
                    <Send className="w-3 h-3" />
                    <span>Telegram</span>
                  </p>
                  <p className="font-mono text-[10px] text-[#F5F2EB]/75">
                    {ORBIT_CONTACT_INFO.telegramDisplay}
                  </p>
                </a>
              </div>

              <button
                type="button"
                onClick={onScrollToTop}
                className="text-[#F5F2EB]/70 hover:text-white cursor-pointer pt-1"
              >
                Back to 3D Universe ↑
              </button>
            </div>
          </div>

          <div className="pt-5 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#F5F2EB]/55">
            <span>
              © {new Date().getFullYear()} ORBIT Natural Foods · Ballia, Uttar
              Pradesh 277001, India.
            </span>
            <span>
              DGFT IEC · FSSAI Export · APEDA · ISO 22000 · HACCP Framework
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
