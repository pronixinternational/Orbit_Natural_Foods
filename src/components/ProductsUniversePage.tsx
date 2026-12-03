import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  FlaskConical,
  Globe,
  Grid2X2,
  Leaf,
  MapPin,
  Orbit,
  Package,
  ShieldAlert,
  Sprout,
  Store,
  Wheat,
} from 'lucide-react';
import {
  PLANET_PRODUCTS,
  PlanetProduct,
  ProductCategoryGroup,
} from '../data/products';
import {
  getEarthNetworkBannerDataUrl,
  getProductCardVisual,
  loadAllPhotorealisticCardVisuals,
} from '../utils/productArtwork';
import { loadProcessedCosmicAssets } from '../utils/cosmicAssets';
import { ContactChannelsBlock } from './ContactChannelsBlock';
import { playHoverChime, playPlanetClickChime } from '../utils/uiAudio';

interface ProductsUniversePageProps {
  onSelectProduct: (planet: PlanetProduct) => void;
  onBackToUniverse3D: () => void;
  onOpenLeaderDesk: () => void;
  onOpenQuote: (context?: {
    category?: string;
    variant?: string;
    hsCode?: string;
    source?: 'village-shop';
  }) => void;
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
  { id: 'all', label: 'All 8 Village Stalls', icon: Grid2X2 },
  { id: 'plant-based', label: 'Plant Based', icon: Sprout },
  { id: 'grains-cereals', label: 'Grains & Cereals', icon: Wheat },
  { id: 'dehydrated-veg', label: 'Dehydrated Veg', icon: Leaf },
  { id: 'traditional-foods', label: 'Traditional Foods', icon: Package },
];

export function ProductsUniversePage({
  onSelectProduct,
  onBackToUniverse3D,
  onOpenLeaderDesk,
  onOpenQuote,
}: ProductsUniversePageProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | ProductCategoryGroup>(
    'all'
  );
  const [bannerImgFailed, setBannerImgFailed] = useState(false);
  const [cardPhotos, setCardPhotos] = useState<Record<string, string>>({});
  const [logoUrl, setLogoUrl] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    loadAllPhotorealisticCardVisuals(PLANET_PRODUCTS)
      .then((map) => {
        if (mounted) setCardPhotos(map);
      })
      .catch(() => {});
    loadProcessedCosmicAssets()
      .then((assets) => {
        if (mounted) setLogoUrl(assets.logoDataUrl);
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
    <div className="w-full h-screen overflow-y-auto orbit-scroll bg-[#F4EAD5] text-[#2B1810] pt-[62px] sm:pt-[70px]">
      {/* Wooden & Sandstone Indian Village Pavilion Fascia */}
      <section className="relative bg-[#1E120A] text-[#F8EFE0] overflow-hidden border-b-4 border-[#B86B35]">
        {!bannerImgFailed && (
          <div className="absolute inset-y-0 right-0 w-full lg:w-[58%] pointer-events-none">
            <img
              src="/src/assets/images/origin_indian_farmland_1796249331676.jpg"
              alt="Golden Indian harvest farmland behind the ORBIT Village Shop"
              referrerPolicy="no-referrer"
              onError={() => setBannerImgFailed(true)}
              className="w-full h-full object-cover opacity-65"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, #1E120A 0%, rgba(30,18,10,0.92) 34%, rgba(30,18,10,0.52) 68%, rgba(30,18,10,0.38) 100%)',
              }}
            />
          </div>
        )}

        {/* Geometric Brass & Terracotta Scalloped Awning Trim */}
        <svg
          className="relative z-10 w-full h-5 sm:h-6 text-[#9C4F28]"
          viewBox="0 0 1200 28"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,0 L1200,0 L1200,12 Q1170,28 1140,12 Q1110,28 1080,12 Q1050,28 1020,12 Q990,28 960,12 Q930,28 900,12 Q870,28 840,12 Q810,28 780,12 Q750,28 720,12 Q690,28 660,12 Q630,28 600,12 Q570,28 540,12 Q510,28 480,12 Q450,28 420,12 Q390,28 360,12 Q330,28 300,12 Q270,28 240,12 Q210,28 180,12 Q150,28 120,12 Q90,28 60,12 Q30,28 0,12 Z"
            fill="currentColor"
          />
          <line
            x1="0"
            y1="2"
            x2="1200"
            y2="2"
            stroke="#D4AF6A"
            strokeWidth="2"
          />
        </svg>

        <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 pt-6 pb-10 lg:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-[#2D1B10] border border-[#D4AF6A]/45 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#EAD19E]">
              <Store className="w-3.5 h-3.5 text-[#D4AF6A]" />
              <span>ORBIT Gramin Haat · Village Showcase</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {logoUrl && (
                <img
                  src={logoUrl}
                  alt="ORBIT®"
                  referrerPolicy="no-referrer"
                  className="h-10 sm:h-12 w-auto object-contain"
                />
              )}
              <h1 className="font-serif italic text-3xl sm:text-5xl font-semibold text-[#EAD19E] tracking-tight">
                ORBIT Village Bazaar
              </h1>
            </div>

            <p className="text-sm sm:text-base text-[#F8EFE0]/88 leading-relaxed max-w-xl">
              Step into our heritage Indian village market showcase—direct
              smallholder harvests from Ballia, Kolhapur, Mithila, Mahuva,
              Coimbatore & Bikaner curated under the ORBIT® global export seal.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onBackToUniverse3D}
                className="px-4 py-2 rounded-full bg-[#2D1B10] hover:bg-[#3E2618] border border-[#D4AF6A]/55 text-xs font-semibold text-[#EAD19E] flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Orbit className="w-3.5 h-3.5 text-[#D4AF6A]" />
                <span>3D Solar Universe</span>
              </button>

              <button
                type="button"
                onClick={onOpenLeaderDesk}
                className="px-4 py-2 rounded-full bg-[#D4AF6A] hover:bg-[#EAD19E] text-[#1E120A] text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Open Leader Desk</span>
              </button>
            </div>
          </div>

          {/* 4 Brass Village-to-Global Trust Pillars */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
            {[
              { icon: Leaf, label: 'Direct Village\nHarvests' },
              { icon: FlaskConical, label: 'ITC-HS & Lab\nVerified' },
              { icon: Package, label: 'Retail Jars &\nBulk Totes' },
              { icon: Globe, label: 'Global Port\nDispatch' },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="p-3 rounded-xl bg-[#2D1B10]/85 border border-[#D4AF6A]/35 flex flex-col items-center text-center"
              >
                <span className="w-9 h-9 rounded-full border border-[#D4AF6A]/70 bg-[#1E120A] flex items-center justify-center text-[#EAD19E] mb-1.5">
                  <Icon className="w-4 h-4" />
                </span>
                <span className="text-[11px] leading-tight text-[#F8EFE0]/90 whitespace-pre-line font-medium">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Warm Raw-Khadi Marketplace Floor */}
      <main className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-8 pb-16 space-y-10">
        {/* Category Stall Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter village shop stalls"
          className="flex flex-wrap items-center justify-center gap-2.5"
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
                className={`px-4 py-2 rounded-full border text-xs sm:text-sm font-medium flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#2B1810] border-[#2B1810] text-[#EAD19E] shadow-sm'
                    : 'bg-[#FBF6EC] border-[#CBB591] text-[#3B2316] hover:border-[#9C4F28]'
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 ${isActive ? 'text-[#D4AF6A]' : 'text-[#7A4B2B]'}`}
                />
                <span>{f.label}</span>
              </button>
            );
          })}
        </div>

        {/* 8 Timber-Framed Village Shop Stall Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {orderedProducts.map((planet) => {
            const visualUrl =
              cardPhotos[planet.id] ?? getProductCardVisual(planet);
            const primaryVariant = planet.variants[0];
            return (
              <article
                key={planet.id}
                className="group rounded-2xl overflow-hidden bg-[#FBF6EC] border-2 border-[#7A4B2B]/55 shadow-[0_10px_28px_rgba(43,24,16,0.12)] hover:shadow-[0_18px_36px_rgba(43,24,16,0.22)] hover:-translate-y-1 transition-all duration-200 flex flex-col"
              >
                {/* Pitched Terracotta & Brass Shop Stall Signboard */}
                <div className="bg-gradient-to-r from-[#2B1810] via-[#3E2416] to-[#2B1810] px-3.5 py-2 border-b-2 border-[#D4AF6A] flex items-center justify-between gap-2 text-[10px]">
                  <span className="font-semibold tracking-wider uppercase text-[#EAD19E] flex items-center gap-1 truncate">
                    <MapPin className="w-3 h-3 text-[#D4AF6A] shrink-0" />
                    <span className="truncate">
                      {primaryVariant?.originRegion.split(',')[0] ?? 'India'}
                    </span>
                  </span>
                  <span className="font-mono font-semibold text-[#F4D38B] bg-[#1E120A] px-2 py-0.5 rounded border border-[#D4AF6A]/45 shrink-0 tabular-nums">
                    HS {primaryVariant?.hsCode}
                  </span>
                </div>

                {/* Product Jar / Sack Showcase Window */}
                <button
                  type="button"
                  onMouseEnter={() => playHoverChime()}
                  onClick={() => {
                    playPlanetClickChime();
                    onSelectProduct(planet);
                  }}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#1E120A] block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#9C4F28]"
                >
                  <img
                    src={visualUrl}
                    alt={`ORBIT Village Shop — ${planet.name}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(30,18,10,0.06) 35%, rgba(30,18,10,0.82) 100%)',
                    }}
                  />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-[#1E120A]/85 border border-[#D4AF6A]/65 font-serif italic text-[11px] font-bold text-[#EAD19E]">
                    ORBIT®
                  </span>
                  <div className="absolute inset-x-3 bottom-2.5">
                    <h2 className="font-serif text-xl font-bold text-white leading-tight truncate">
                      {planet.name}
                    </h2>
                    <p className="text-[11px] text-[#EAD19E]/90 truncate">
                      {planet.cardSubtitle}
                    </p>
                  </div>
                </button>

                {/* Wooden Counter Body */}
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <p className="text-xs text-[#4B3123] leading-relaxed line-clamp-2">
                      {planet.shortTagline} · {planet.variants.length}{' '}
                      {planet.variants.length === 1 ? 'Export Grade' : 'Export Grades'}
                    </p>
                    <p className="text-[11px] font-mono text-[#7A4B2B]">
                      Moisture {primaryVariant?.moistureMax} · {primaryVariant?.shelfLife.split('(')[0].trim()}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#E1D0B3] flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        playPlanetClickChime();
                        onSelectProduct(planet);
                      }}
                      className="flex-1 py-2 px-3 rounded-lg bg-[#2B1810] hover:bg-[#3F2418] text-[#EAD19E] text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                    >
                      <span>Inspect Spec</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        playPlanetClickChime();
                        onOpenQuote({
                          category: planet.name,
                          variant: primaryVariant?.name,
                          hsCode: primaryVariant?.hsCode,
                          source: 'village-shop',
                        });
                      }}
                      className="py-2 px-3 rounded-lg border border-[#9C4F28]/60 hover:bg-[#9C4F28] text-[#7A3516] hover:text-white text-xs font-bold cursor-pointer transition-colors whitespace-nowrap"
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Village Shop Trade Counter, Ballia Office, WhatsApp/Telegram & Leader Desk */}
        <section className="rounded-2xl bg-[#071128] text-[#F5F2EB] border-2 border-[#D4AF6A]/40 overflow-hidden shadow-xl p-6 sm:p-8 space-y-6">
          <div className="grid lg:grid-cols-12 gap-6 items-center pb-6 border-b border-white/10">
            <div className="lg:col-span-3 h-28 lg:h-36 rounded-xl overflow-hidden hidden sm:block border border-[#D4AF6A]/35">
              <img
                src={earthBanner}
                alt="Global trade routes from rural Indian villages"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-1.5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF6A] font-semibold">
                Village Origin · Global Standards
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#EAD19E]">
                Direct Stall Enquiry & Sample Dispatch
              </h2>
              <p className="text-xs sm:text-sm text-[#F5F2EB]/82 leading-relaxed">
                Every enquiry submitted from the ORBIT Village Shop goes directly
                to our Ballia headquarters & Leader Desk with your selected
                ingredient HS code and destination compliance requirements.
              </p>
            </div>

            <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col gap-2.5">
              <button
                type="button"
                onClick={() => onOpenQuote({ source: 'village-shop' })}
                className="orbit-btn-gold px-5 py-2.5 rounded-full text-xs font-bold flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <span>Request Bulk / Retail Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onOpenLeaderDesk}
                className="orbit-btn-glass px-5 py-2.5 rounded-full text-xs font-semibold flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <ShieldAlert className="w-3.5 h-3.5 text-[#F2C464]" />
                <span>Leader Desk Sign-In</span>
              </button>
            </div>
          </div>

          <ContactChannelsBlock />
        </section>
      </main>
    </div>
  );
}
