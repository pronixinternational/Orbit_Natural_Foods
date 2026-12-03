import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileCheck2,
  Globe,
  Layers,
  Orbit,
  Package,
  ShieldCheck,
} from 'lucide-react';
import { PLANET_PRODUCTS, PlanetProduct, ProductVariant } from '../data/products';
import {
  getRawPlanetAssetPath,
  loadProcessedCosmicAssets,
} from '../utils/cosmicAssets';
import {
  getProductCardVisual,
  loadPhotorealisticCardVisual,
} from '../utils/productArtwork';
import { ExportCalculatorWidget } from './ExportCalculatorWidget';
import { playHoverChime, playPlanetClickChime } from '../utils/uiAudio';

interface ProductFullPageProps {
  planet: PlanetProduct;
  initialVariant?: ProductVariant | null;
  onBackToProducts: () => void;
  onSelectProduct: (planet: PlanetProduct) => void;
  onViewIn3DUniverse: (planet: PlanetProduct, variant: ProductVariant) => void;
  onRequestQuote: (
    planet: PlanetProduct,
    variant: ProductVariant,
    extra?: { volume?: string; notes?: string; source?: 'calculator' | 'quote-modal' }
  ) => void;
}

export function ProductFullPage({
  planet,
  initialVariant,
  onBackToProducts,
  onSelectProduct,
  onViewIn3DUniverse,
  onRequestQuote,
}: ProductFullPageProps) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    initialVariant && planet.variants.some((v) => v.id === initialVariant.id)
      ? initialVariant
      : planet.variants[0]
  );
  const [channelMode, setChannelMode] = useState<'b2b' | 'retail'>('b2b');
  const [planetDataUrls, setPlanetDataUrls] = useState<
    Partial<Record<PlanetProduct['id'], string>>
  >({});
  const [heroPhotoUrl, setHeroPhotoUrl] = useState<string | null>(null);

  useEffect(() => {
    setSelectedVariant(
      initialVariant && planet.variants.some((v) => v.id === initialVariant.id)
        ? initialVariant
        : planet.variants[0]
    );
  }, [planet.id, initialVariant, planet.variants]);

  useEffect(() => {
    let mounted = true;
    loadProcessedCosmicAssets()
      .then((assets) => {
        if (mounted) setPlanetDataUrls(assets.planetDataUrls);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    setHeroPhotoUrl(null);
    loadPhotorealisticCardVisual(planet)
      .then((url) => {
        if (mounted) setHeroPhotoUrl(url);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [planet]);

  const activeVariant =
    planet.variants.find((v) => v.id === selectedVariant.id) ??
    planet.variants[0];

  const visualUrl = heroPhotoUrl ?? getProductCardVisual(planet);
  const orbIconUrl =
    planetDataUrls[planet.id] ?? getRawPlanetAssetPath(planet.id);
  const otherProducts = PLANET_PRODUCTS.filter((p) => p.id !== planet.id);

  const isSpiceAllium = planet.id === 'onion' || planet.id === 'garlic';
  const productComplianceDocs = [
    'DGFT Importer-Exporter Code (IEC)',
    'FSSAI Central Export License',
    isSpiceAllium
      ? 'APEDA & Spices Board RCMC Registration'
      : 'APEDA Scheduled Product RCMC',
    'PQMS Plant Quarantine Phytosanitary Certificate',
    'DGFT e-Certificate of Origin (FTA / CEPA Duty)',
    'NABL / ISO-17025 COA · EU MRL/ETO-Free & US FDA Notice Ready',
  ];

  return (
    <div className="w-full h-screen overflow-y-auto orbit-scroll bg-[#FAF7F0] text-[#0B152B] pt-[62px] sm:pt-[70px]">
      {/* Dark Navy Product Hero Header */}
      <section className="relative bg-[#071128] text-[#F5F2EB] overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-6 pb-12">
          {/* Breadcrumbs & 3D Jump */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-2 text-xs text-[#F5F2EB]/70">
              <button
                type="button"
                onClick={onBackToProducts}
                className="flex items-center gap-1.5 text-[#EAD19E] hover:text-white transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Village Shop Showcase</span>
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-[#F5F2EB] font-medium">{planet.name}</span>
            </div>

            <button
              type="button"
              onClick={() => onViewIn3DUniverse(planet, activeVariant)}
              className="px-4 py-1.5 rounded-full border border-[#D4AF6A]/55 hover:border-[#EAD19E] text-xs font-medium text-[#EAD19E] flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Orbit className="w-3.5 h-3.5" />
              <span>Explore {planet.name} in 3D</span>
            </button>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs uppercase tracking-[0.22em] text-[#D4AF6A] font-medium tabular-nums">
                {planet.cardSubtitle} · ITC-HS {activeVariant.hsCode}
              </p>
              <h1 className="font-serif italic text-4xl sm:text-5xl font-semibold text-[#EAD19E] mt-1.5">
                {planet.name}
              </h1>
              <p className="text-sm sm:text-base text-[#F5F2EB]/85 leading-relaxed mt-3 max-w-2xl">
                {planet.categoryDescription}
              </p>

              {/* Variant Selector Tabs */}
              <div className="mt-6">
                <p className="text-xs font-medium text-[#F5F2EB]/60 mb-2 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#D4AF6A]" />
                  <span>Select Product Variant ({planet.variants.length})</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {planet.variants.map((v) => {
                    const isActive = v.id === activeVariant.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVariant(v)}
                        className={`px-4 py-2 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#D4AF6A] border-[#EAD19E] text-[#050814]'
                            : 'bg-[#0D1936] border-white/15 text-[#F5F2EB]/85 hover:border-[#D4AF6A]/60'
                        }`}
                      >
                        {v.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#F2C464]/45 shadow-2xl bg-[#0D152E]">
                <img
                  src={visualUrl}
                  alt={`${planet.name} — ${activeVariant.name}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 right-3 w-16 h-16 rounded-full bg-[#040817]/80 border border-[#F2C464]/50 p-0.5 shadow-xl">
                  <img
                    src={orbIconUrl}
                    alt={`${planet.name} orb`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Smooth wave into ivory specification sheet */}
        <svg
          className="block w-full h-7 sm:h-10 text-[#FAF7F0]"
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

      {/* Main Warm Ivory Technical Specification & Packaging Body */}
      <main className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-6 pb-16 space-y-12">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Detailed Overview, Origin & Compliance */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#8E6A28] font-semibold">
                Selected Variant Specification
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#09132B] mt-1">
                {activeVariant.name}
              </h2>
              <p className="text-sm font-medium text-[#1E7A55] mt-0.5">
                {activeVariant.subtitle}
              </p>
              <p className="text-sm sm:text-base text-[#2D3648] leading-relaxed mt-3">
                {activeVariant.description}
              </p>
            </div>

            {/* Applications */}
            <div className="p-5 rounded-2xl bg-white border border-[#E6DFD1]">
              <h3 className="text-sm font-semibold text-[#09132B] mb-3">
                Culinary & Industrial Applications
              </h3>
              <ul className="grid sm:grid-cols-2 gap-2.5">
                {activeVariant.applications.map((app) => (
                  <li
                    key={app}
                    className="flex items-center gap-2 text-xs sm:text-sm text-[#2D3648]"
                  >
                    <Check className="w-4 h-4 text-[#1E7A55] shrink-0" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Origin & Sourcing */}
            <div className="p-5 rounded-2xl bg-white border border-[#E6DFD1]">
              <h3 className="text-sm font-semibold text-[#09132B] mb-1.5">
                Indian Origin & Sourcing Standard
              </h3>
              <p className="text-xs sm:text-sm text-[#2D3648] leading-relaxed">
                {planet.originStory}
              </p>
              <p className="text-xs font-mono text-[#8E6A28] mt-3">
                Primary Harvest Belt: {activeVariant.originRegion}
              </p>
            </div>

            {/* Verified Export Regulatory Readiness */}
            <div className="p-5 rounded-2xl bg-white border border-[#D4AF6A]/45">
              <h3 className="text-sm font-semibold text-[#09132B] mb-2.5 flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-[#1E7A55]" />
                <span>
                  Applicable Export Compliance & Customs Documentation (HS{' '}
                  {activeVariant.hsCode})
                </span>
              </h3>
              <ul className="grid sm:grid-cols-2 gap-2 text-xs text-[#2D3648]">
                {productComplianceDocs.map((docItem) => (
                  <li key={docItem} className="flex items-start gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#1E7A55] shrink-0 mt-0.5" />
                    <span>{docItem}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Sticky Technical Datasheet & Channel Packaging */}
          <div className="lg:col-span-5 bg-white border border-[#D4AF6A]/45 rounded-2xl shadow-sm p-6 space-y-5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#EFEAE0]">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#09132B]">
                Technical Datasheet
              </span>
              <span className="font-mono text-xs text-[#8E6A28] tabular-nums">
                ITC-HS {activeVariant.hsCode}
              </span>
            </div>

            {/* B2B vs Retail Toggle */}
            <div className="grid grid-cols-2 p-1 rounded-xl bg-[#FAF7F0] border border-[#E6DFD1]">
              <button
                type="button"
                onClick={() => setChannelMode('b2b')}
                className={`py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  channelMode === 'b2b'
                    ? 'bg-[#09132B] text-[#F5F2EB]'
                    : 'text-[#3C4659] hover:text-[#09132B]'
                }`}
              >
                B2B Bulk Supply
              </button>
              <button
                type="button"
                onClick={() => setChannelMode('retail')}
                className={`py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  channelMode === 'retail'
                    ? 'bg-[#09132B] text-[#F5F2EB]'
                    : 'text-[#3C4659] hover:text-[#09132B]'
                }`}
              >
                Retail Packaging
              </button>
            </div>

            <dl className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <dt className="text-[#5F687B]">Physical Form</dt>
                <dd className="text-[#09132B] font-semibold mt-1">
                  {activeVariant.form}
                </dd>
              </div>
              <div>
                <dt className="text-[#5F687B]">Mesh / Calibration</dt>
                <dd className="text-[#09132B] font-semibold mt-1">
                  {activeVariant.meshOrGrade}
                </dd>
              </div>
              <div>
                <dt className="text-[#5F687B]">Moisture Tolerance</dt>
                <dd className="text-[#09132B] font-mono tabular-nums font-semibold mt-1">
                  {activeVariant.moistureMax}
                </dd>
              </div>
              <div>
                <dt className="text-[#5F687B]">Shelf Life</dt>
                <dd className="text-[#09132B] font-semibold mt-1">
                  {activeVariant.shelfLife}
                </dd>
              </div>
              <div className="col-span-2 p-3 rounded-xl bg-[#FAF7F0] border border-[#E6DFD1]">
                <dt className="text-[#5F687B]">
                  {channelMode === 'b2b'
                    ? 'Bulk Export Packaging'
                    : 'Consumer Matte-Black & Gold Packaging'}
                </dt>
                <dd className="text-[#09132B] font-semibold mt-1">
                  {channelMode === 'b2b'
                    ? activeVariant.bulkPack
                    : activeVariant.retailPack}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-[#5F687B]">Minimum Order Quantity</dt>
                <dd className="text-[#09132B] font-semibold mt-1">
                  {activeVariant.moq}
                </dd>
              </div>
            </dl>

            <div className="pt-2 space-y-2 text-[11px] text-[#4C566A]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#1E7A55]" />
                <span>ISO 22000, HACCP & Batch Lab COA Supplied</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#8E6A28]" />
                <span>FOB / CIF Dispatch · Worldwide Export Ready</span>
              </div>
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4 text-[#8E6A28]" />
                <span>OEM / Private-Label Customization Supported</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onRequestQuote(planet, activeVariant, { source: 'quote-modal' })
              }
              className="orbit-btn-gold w-full py-3 rounded-full text-xs font-bold tracking-wide flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Request Quote for {activeVariant.name}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Pre-loaded Cargo Estimator for this Product */}
        <ExportCalculatorWidget
          key={planet.id}
          initialPlanetId={planet.id}
          title={`${planet.name} Container & Pallet Estimator`}
          onRequestQuoteWithSpec={(spec) =>
            onRequestQuote(planet, activeVariant, {
              volume: spec.volume,
              notes: spec.notes,
              source: 'calculator',
            })
          }
        />

        {/* Explore Other ORBIT Ingredients Strip */}
        <section className="pt-6 border-t border-[#E6DFD1]">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="font-serif text-2xl font-semibold text-[#09132B]">
              Explore More Products in the Universe
            </h2>
            <button
              type="button"
              onClick={onBackToProducts}
              className="text-xs font-semibold text-[#8E6A28] hover:text-[#09132B] flex items-center gap-1 cursor-pointer"
            >
              <span>All 8 Village Stalls</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {otherProducts.map((p) => {
              const pOrb =
                planetDataUrls[p.id] ?? getRawPlanetAssetPath(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  onMouseEnter={() => playHoverChime()}
                  onClick={() => {
                    playPlanetClickChime();
                    onSelectProduct(p);
                    if (p.variants[0]) setSelectedVariant(p.variants[0]);
                  }}
                  className="group p-3 rounded-xl bg-white border border-[#E6DFD1] hover:border-[#D4AF6A] text-left transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-full bg-[#040817] p-0.5 mb-2 overflow-hidden transition-transform group-hover:scale-110">
                    <img
                      src={pOrb}
                      alt={p.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain rounded-full"
                    />
                  </div>
                  <p className="text-xs font-bold text-[#09132B] truncate">
                    {p.name}
                  </p>
                  <p className="text-[11px] font-mono text-[#8E6A28] truncate mt-0.5">
                    {p.variants[0]?.hsCode}
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
