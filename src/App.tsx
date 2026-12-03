import { useEffect, useRef, useState } from 'react';
import {
  ExperienceSectionId,
  PLANET_PRODUCTS,
  PlanetProduct,
  ProductVariant,
} from './data/products';
import { LanguageCode, TRANSLATIONS } from './data/translations';
import { NavTabId, TopNavbar } from './components/TopNavbar';
import { SideExperienceNav } from './components/SideExperienceNav';
import { HeroOverlay } from './components/HeroOverlay';
import { HomeScrollSections } from './components/HomeScrollSections';
import { UniverseViewport } from './components/UniverseViewport';
import { Universe2DFallback } from './components/Universe2DFallback';
import { ProductsUniversePage } from './components/ProductsUniversePage';
import { ProductFullPage } from './components/ProductFullPage';
import { BusinessExperienceDrawer } from './components/BusinessExperienceDrawer';
import { QuoteModal } from './components/QuoteModal';
import { SearchPalette } from './components/SearchPalette';
import {
  StoredVisitorProfile,
  VisitorGateModal,
} from './components/VisitorGateModal';
import { LeaderDeskPage } from './components/LeaderDeskPage';
import { LeadSource } from './services/leadService';
import { updateDynamicSeoGeo } from './utils/seoGeo';

type AppPageView =
  | 'home-universe'
  | 'products-hub'
  | 'product-detail'
  | 'leader-desk';

interface QuoteContextState {
  category?: string;
  variant?: string;
  hsCode?: string;
  volume?: string;
  notes?: string;
  source?: LeadSource;
}

function readStoredVisitorProfile(): StoredVisitorProfile | null {
  try {
    const raw = localStorage.getItem('orbit_visitor_registered');
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredVisitorProfile;
    if (parsed && parsed.visitorId && parsed.email) return parsed;
    return null;
  } catch {
    return null;
  }
}

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>('EN');
  const [pageView, setPageView] = useState<AppPageView>('home-universe');
  const [activeTab, setActiveTab] = useState<NavTabId>('home');
  const [highlightedPlanetId, setHighlightedPlanetId] =
    useState<PlanetProduct['id'] | null>(null);
  const [isExploring, setIsExploring] = useState(false);
  const [exploreTrigger, setExploreTrigger] = useState(0);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [zoomCommand, setZoomCommand] = useState<{
    seq: number;
    dir: 'in' | 'out';
  } | null>(null);

  const [visitorProfile, setVisitorProfile] =
    useState<StoredVisitorProfile | null>(() => readStoredVisitorProfile());

  const homeScrollRef = useRef<HTMLDivElement | null>(null);

  const [activeExperience, setActiveExperience] =
    useState<ExperienceSectionId | null>(null);
  const [productPageTarget, setProductPageTarget] = useState<{
    planet: PlanetProduct;
    variant?: ProductVariant | null;
  } | null>(null);
  const [quoteContext, setQuoteContext] = useState<QuoteContextState | null>(
    null
  );
  const [searchOpen, setSearchOpen] = useState(false);

  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const strings = TRANSLATIONS[language];

  // Sync URL hash navigation for clean multi-page flow & browser Back button
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash === '#/leader-desk') {
        setPageView('leader-desk');
        setActiveTab('leader-desk');
      } else if (hash === '#/products') {
        setPageView('products-hub');
        setActiveTab('our-products');
      } else if (hash.startsWith('#/products/')) {
        const pid = hash.replace('#/products/', '') as PlanetProduct['id'];
        const found = PLANET_PRODUCTS.find((p) => p.id === pid);
        if (found) {
          setProductPageTarget({ planet: found, variant: found.variants[0] });
          setPageView('product-detail');
          setActiveTab('our-products');
        }
      } else {
        setPageView('home-universe');
        setActiveTab('home');
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  // Update SEO & GEO Schema.org / meta tags dynamically on page/product navigation
  useEffect(() => {
    updateDynamicSeoGeo(pageView, productPageTarget?.planet);
  }, [pageView, productPageTarget?.planet]);

  // Global Escape key handler
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (quoteContext) setQuoteContext(null);
      else if (searchOpen) setSearchOpen(false);
      else if (activeExperience) {
        setActiveExperience(null);
        setActiveTab(
          pageView === 'home-universe'
            ? 'home'
            : pageView === 'leader-desk'
              ? 'leader-desk'
              : 'our-products'
        );
      } else if (highlightedPlanetId || isExploring) {
        setHighlightedPlanetId(null);
        setIsExploring(false);
        setResetTrigger((c) => c + 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    quoteContext,
    searchOpen,
    activeExperience,
    highlightedPlanetId,
    isExploring,
    pageView,
  ]);

  const scrollHomeToTop = () => {
    homeScrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollHomeToSections = () => {
    const el = document.getElementById('section-product-universe');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const goHomeUniverse = () => {
    window.location.hash = '#/';
    setPageView('home-universe');
    setActiveTab('home');
    setActiveExperience(null);
    setHighlightedPlanetId(null);
    setIsExploring(false);
    setResetTrigger((c) => c + 1);
    requestAnimationFrame(scrollHomeToTop);
  };

  const openProductsUniversePage = () => {
    window.location.hash = '#/products';
    setPageView('products-hub');
    setActiveTab('our-products');
    setActiveExperience(null);
  };

  const openLeaderDesk = () => {
    window.location.hash = '#/leader-desk';
    setPageView('leader-desk');
    setActiveTab('leader-desk');
    setActiveExperience(null);
  };

  const openDedicatedProductPage = (
    planet: PlanetProduct,
    variant?: ProductVariant | null
  ) => {
    window.location.hash = `#/products/${planet.id}`;
    setProductPageTarget({
      planet,
      variant: variant ?? planet.variants[0],
    });
    setPageView('product-detail');
    setActiveTab('our-products');
    setActiveExperience(null);
  };

  // Clicking any planet in 3D opens its dedicated Product Page directly
  const handlePlanetClick = (planetId: PlanetProduct['id']) => {
    const found = PLANET_PRODUCTS.find((p) => p.id === planetId);
    if (found) {
      openDedicatedProductPage(found, found.variants[0]);
    }
  };

  const handleJumpToPlanetIn3D = (planetId: PlanetProduct['id']) => {
    window.location.hash = '#/';
    setPageView('home-universe');
    setActiveExperience(null);
    setActiveTab('home');
    setHighlightedPlanetId(planetId);
    setIsExploring(true);
    requestAnimationFrame(scrollHomeToTop);
  };

  const handleSearchSelect = (
    planetId: PlanetProduct['id'],
    variantId?: string
  ) => {
    const found = PLANET_PRODUCTS.find((p) => p.id === planetId);
    if (!found) return;
    const matchedVariant = variantId
      ? found.variants.find((v) => v.id === variantId)
      : found.variants[0];
    openDedicatedProductPage(found, matchedVariant ?? found.variants[0]);
  };

  const handleExploreUniverse = () => {
    setIsExploring(true);
    setExploreTrigger((c) => c + 1);
  };

  const triggerZoom = (dir: 'in' | 'out') => {
    setZoomCommand((prev) => ({ seq: (prev?.seq ?? 0) + 1, dir }));
  };

  const showFallback = webglUnavailable || reducedMotion;

  return (
    <div
      dir={language === 'AR' ? 'rtl' : 'ltr'}
      className="relative w-full h-screen overflow-hidden bg-[#040817] text-[#F5F2EB]"
    >
      {/* Persistent Top Navigation */}
      <TopNavbar
        activeTab={activeTab}
        language={language}
        strings={strings.nav}
        onSelectHome={goHomeUniverse}
        onOpenProductsUniverse={openProductsUniversePage}
        onOpenProductPage={(planet) => openDedicatedProductPage(planet)}
        onOpenSection={(section, tab) => {
          setActiveExperience(section);
          setActiveTab(tab);
        }}
        onOpenLeaderDesk={openLeaderDesk}
        onOpenSearch={() => setSearchOpen(true)}
        onChangeLanguage={setLanguage}
        onOpenQuote={() => setQuoteContext({ source: 'quote-modal' })}
      />

      {/* PAGE 1: Full Scrollable Interactive Homepage (3D Universe Hero + Multi-Chapter Sections) */}
      {pageView === 'home-universe' && (
        <div
          ref={homeScrollRef}
          className="w-full h-screen overflow-y-auto orbit-scroll"
        >
          {/* CHAPTER 1: Stacked Clean Mobile Layout (<lg) & Fullscreen 3D Cosmic Universe (lg+) */}
          <section className="relative w-full min-h-[100dvh] lg:h-screen lg:min-h-[660px] flex flex-col lg:block overflow-hidden bg-[#040817]">
            <main className="relative w-full h-[46vh] min-h-[300px] mt-[62px] lg:mt-0 lg:h-full shrink-0">
              {showFallback ? (
                <Universe2DFallback
                  onSelectPlanet={handlePlanetClick}
                  reason={reducedMotion ? 'reduced-motion' : 'webgl-fallback'}
                />
              ) : (
                <UniverseViewport
                  highlightedPlanetId={highlightedPlanetId}
                  exploreTrigger={exploreTrigger}
                  resetTrigger={resetTrigger}
                  zoomCommand={zoomCommand}
                  onSelectPlanet={handlePlanetClick}
                  onWebGLUnavailable={() => setWebglUnavailable(true)}
                />
              )}
            </main>

            <HeroOverlay
              strings={strings.hero}
              isExploring={isExploring}
              reducedMotion={reducedMotion}
              onExploreUniverse={handleExploreUniverse}
              onScrollToSections={scrollHomeToSections}
              onDiscoverStory={() => {
                setActiveExperience('our-story');
                setActiveTab('our-story');
              }}
              onResetView={goHomeUniverse}
              onZoomIn={() => triggerZoom('in')}
              onZoomOut={() => triggerZoom('out')}
              onToggleReducedMotion={() => setReducedMotion((v) => !v)}
            />

            <SideExperienceNav
              activeSection={activeExperience}
              strings={strings.sideNav}
              onSelectSection={(sec) => {
                setActiveExperience(sec);
                if (sec === 'global-export') setActiveTab('global-export');
                else if (sec === 'quality-assurance')
                  setActiveTab('quality-assurance');
                else setActiveTab('home');
              }}
            />
          </section>

          {/* CHAPTERS 2–7: Village Cards, Calculator, B2B/Retail, Certifications, CTA, Ballia Footer */}
          <HomeScrollSections
            strings={strings.sections}
            onSelectProduct={(planet) => openDedicatedProductPage(planet)}
            onOpenProductsPage={openProductsUniversePage}
            onOpenExperience={(sec) => {
              setActiveExperience(sec);
              if (sec === 'global-export') setActiveTab('global-export');
              else if (sec === 'quality-assurance')
                setActiveTab('quality-assurance');
              else setActiveTab('home');
            }}
            onOpenQuote={(ctx) =>
              setQuoteContext({
                ...ctx,
                source: ctx?.notes ? 'calculator' : 'quote-modal',
              })
            }
            onOpenLeaderDesk={openLeaderDesk}
            onScrollToTop={scrollHomeToTop}
          />
        </div>
      )}

      {/* PAGE 2: ORBIT Village Shop / Gramin Haat Showcase */}
      {pageView === 'products-hub' && (
        <ProductsUniversePage
          onSelectProduct={(planet) => openDedicatedProductPage(planet)}
          onBackToUniverse3D={goHomeUniverse}
          onOpenLeaderDesk={openLeaderDesk}
          onOpenQuote={(ctx) =>
            setQuoteContext({ ...ctx, source: 'village-shop' })
          }
        />
      )}

      {/* DEDICATED PRODUCT PAGES (8 Product Pages) */}
      {pageView === 'product-detail' && productPageTarget && (
        <ProductFullPage
          planet={productPageTarget.planet}
          initialVariant={productPageTarget.variant}
          onBackToProducts={openProductsUniversePage}
          onSelectProduct={(planet) => openDedicatedProductPage(planet)}
          onViewIn3DUniverse={(planet) => handleJumpToPlanetIn3D(planet.id)}
          onRequestQuote={(planet, variant, extra) =>
            setQuoteContext({
              category: planet.name,
              variant: variant.name,
              hsCode: variant.hsCode,
              volume: extra?.volume,
              notes: extra?.notes,
              source: extra?.source ?? 'quote-modal',
            })
          }
        />
      )}

      {/* AUTHENTICATED LEADER DESK PAGE */}
      {pageView === 'leader-desk' && (
        <LeaderDeskPage onBackHome={goHomeUniverse} />
      )}

      {/* Business Experience Drawer (Story, Quality, Export, B2B, Retail, Clean & Natural, Contact) */}
      {activeExperience && (
        <BusinessExperienceDrawer
          sectionId={activeExperience}
          onClose={() => {
            setActiveExperience(null);
            setActiveTab(
              pageView === 'home-universe'
                ? 'home'
                : pageView === 'leader-desk'
                  ? 'leader-desk'
                  : 'our-products'
            );
          }}
          onJumpToPlanet={(pid) => handleJumpToPlanetIn3D(pid)}
          onOpenProductPage={(planet, variant) =>
            openDedicatedProductPage(planet, variant)
          }
          onOpenQuote={() => {
            setActiveExperience(null);
            setQuoteContext({ source: 'direct-contact' });
          }}
        />
      )}

      {/* Global Search Palette */}
      {searchOpen && (
        <SearchPalette
          placeholder={strings.nav.searchPlaceholder}
          onClose={() => setSearchOpen(false)}
          onSelectResult={handleSearchSelect}
        />
      )}

      {/* Mandatory Visitor Data Capture Upon Initial Landing */}
      {!visitorProfile && pageView !== 'leader-desk' && (
        <VisitorGateModal
          language={language}
          onComplete={(profile) => setVisitorProfile(profile)}
          onOpenLeaderDesk={openLeaderDesk}
        />
      )}

      {/* Commercial Quotation Modal */}
      {quoteContext && (
        <QuoteModal
          initialCategory={quoteContext.category}
          initialVariant={quoteContext.variant}
          initialHsCode={quoteContext.hsCode}
          initialVolume={quoteContext.volume}
          initialNotes={quoteContext.notes}
          source={quoteContext.source}
          onClose={() => setQuoteContext(null)}
        />
      )}
    </div>
  );
}
