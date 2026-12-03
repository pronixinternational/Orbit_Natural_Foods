import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Globe,
  Menu,
  Search,
  ShieldAlert,
  X,
} from 'lucide-react';
import {
  ExperienceSectionId,
  PLANET_PRODUCTS,
  PlanetProduct,
} from '../data/products';
import {
  LANGUAGE_OPTIONS,
  LanguageCode,
  UIStrings,
} from '../data/translations';
import { loadProcessedCosmicAssets } from '../utils/cosmicAssets';
import { playHoverChime, playPlanetClickChime } from '../utils/uiAudio';

export type NavTabId =
  | 'home'
  | 'our-products'
  | 'our-story'
  | 'quality-assurance'
  | 'global-export'
  | 'contact'
  | 'leader-desk';

interface TopNavbarProps {
  activeTab: NavTabId;
  language: LanguageCode;
  strings: UIStrings['nav'];
  onSelectHome: () => void;
  onOpenProductsUniverse: () => void;
  onOpenProductPage: (planet: PlanetProduct) => void;
  onOpenSection: (section: ExperienceSectionId, tab: NavTabId) => void;
  onOpenLeaderDesk: () => void;
  onOpenSearch: () => void;
  onChangeLanguage: (lang: LanguageCode) => void;
  onOpenQuote: () => void;
}

export function TopNavbar({
  activeTab,
  language,
  strings,
  onSelectHome,
  onOpenProductsUniverse,
  onOpenProductPage,
  onOpenSection,
  onOpenLeaderDesk,
  onOpenSearch,
  onChangeLanguage,
  onOpenQuote,
}: TopNavbarProps) {
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [maskedLogoUrl, setMaskedLogoUrl] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    loadProcessedCosmicAssets()
      .then((assets) => {
        if (mounted) setMaskedLogoUrl(assets.logoDataUrl);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-[#040817]/96 via-[#050A1C]/92 to-[#050A1C]/80 border-b border-[#F2C464]/18">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-[62px] sm:h-[70px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
        {/* Zone 1: Brand Wordmark / Cosmic Orbit® Logo */}
        <button
          type="button"
          onClick={() => {
            playPlanetClickChime();
            onSelectHome();
          }}
          aria-label="ORBIT Natural Foods Home"
          className="relative flex items-center text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F2C464] rounded px-0.5"
        >
          {maskedLogoUrl ? (
            <img
              src={maskedLogoUrl}
              alt="Orbit® Natural Foods"
              referrerPolicy="no-referrer"
              className="h-9 sm:h-11 w-auto object-contain select-none"
            />
          ) : (
            <span className="font-sans italic text-xl sm:text-2xl font-bold tracking-tight text-white">
              Orbit<span className="text-[#F2C464] text-xs align-super">®</span>
            </span>
          )}
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 text-[13px] font-medium"
        >
          <button
            type="button"
            onClick={() => {
              playPlanetClickChime();
              onSelectHome();
            }}
            className={`relative py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeTab === 'home'
                ? 'text-[#F4D38B]'
                : 'text-[#F5F2EB]/82 hover:text-white'
            }`}
          >
            {strings.home}
            {activeTab === 'home' && (
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 bottom-0 h-[2px] bg-gradient-to-r from-[#F2C464] via-[#FFE29A] to-[#F2C464]"
              />
            )}
          </button>

          {/* Village Shop Showcase Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setProductsMenuOpen(true)}
            onMouseLeave={() => setProductsMenuOpen(false)}
          >
            <button
              type="button"
              onClick={() => {
                playPlanetClickChime();
                setProductsMenuOpen(false);
                onOpenProductsUniverse();
              }}
              className={`relative py-2 flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeTab === 'our-products'
                  ? 'text-[#F4D38B]'
                  : 'text-[#F5F2EB]/82 hover:text-white'
              }`}
            >
              <span>{strings.products}</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-75" />
              {activeTab === 'our-products' && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#F2C464]"
                />
              )}
            </button>

            {productsMenuOpen && (
              <div className="absolute left-0 top-full pt-1 w-72 z-50">
                <div className="bg-[#081025] border border-[#F2C464]/35 rounded-xl shadow-2xl p-2">
                  <button
                    type="button"
                    onClick={() => {
                      playPlanetClickChime();
                      setProductsMenuOpen(false);
                      onOpenProductsUniverse();
                    }}
                    className="w-full px-3 py-2 rounded-lg bg-[#F2C464]/16 hover:bg-[#F2C464]/28 text-left text-xs font-semibold text-[#F4D38B] flex items-center justify-between mb-1.5 cursor-pointer"
                  >
                    <span>ORBIT Village Bazaar (All 8)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <div className="grid grid-cols-1 gap-0.5">
                    {PLANET_PRODUCTS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onMouseEnter={() => playHoverChime()}
                        onClick={() => {
                          playPlanetClickChime();
                          setProductsMenuOpen(false);
                          onOpenProductPage(p);
                        }}
                        className="w-full px-3 py-1.5 rounded-lg hover:bg-white/6 text-left flex items-center justify-between text-xs text-[#F5F2EB]/88 hover:text-[#F4D38B] cursor-pointer"
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: p.primaryColor }}
                          />
                          {p.name}
                        </span>
                        <span className="font-mono text-[10px] text-[#F2C464]/75">
                          {p.variants[0]?.hsCode}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {(
            [
              { id: 'our-story', label: strings.story },
              { id: 'quality-assurance', label: strings.quality },
              { id: 'global-export', label: strings.export },
              { id: 'contact', label: strings.contact },
            ] as const
          ).map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  playPlanetClickChime();
                  onOpenSection(item.id, item.id);
                }}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#F4D38B]'
                    : 'text-[#F5F2EB]/82 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#F2C464]"
                  />
                )}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => {
              playPlanetClickChime();
              onOpenLeaderDesk();
            }}
            className={`relative py-2 flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeTab === 'leader-desk'
                ? 'text-[#F4D38B]'
                : 'text-[#F2C464]/85 hover:text-[#FFE39D]'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>{strings.leaderDesk}</span>
            {activeTab === 'leader-desk' && (
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#F2C464]"
              />
            )}
          </button>
        </nav>

        {/* Zone 3: Search, 10-Language Selector, Primary Quote CTA & Mobile Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search products and HS codes"
            className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-lg border border-white/15 text-[#F5F2EB]/85 hover:text-[#F4D38B] hover:border-[#F2C464]/55 transition-colors cursor-pointer shrink-0"
          >
            <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>

          {/* 10 Global Trade Languages Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen((v) => !v)}
              aria-haspopup="listbox"
              aria-expanded={langMenuOpen}
              className="h-8 sm:h-9 px-2 sm:px-2.5 flex items-center gap-1 sm:gap-1.5 rounded-lg border border-white/15 text-[11px] sm:text-xs font-medium text-[#F5F2EB]/90 hover:border-[#F2C464]/55 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#F2C464]" />
              <span>{language}</span>
              <ChevronDown className="w-3 h-3 opacity-70" />
            </button>

            {langMenuOpen && (
              <div
                role="listbox"
                aria-label="Select Global Language"
                className="absolute right-0 mt-2 w-52 max-h-80 overflow-y-auto orbit-scroll bg-[#081025] border border-[#F2C464]/35 rounded-xl shadow-2xl py-1.5 z-50"
              >
                {LANGUAGE_OPTIONS.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    role="option"
                    aria-selected={language === l.code}
                    onClick={() => {
                      onChangeLanguage(l.code);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full px-3 py-2 text-left text-xs flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                      language === l.code
                        ? 'bg-[#F2C464]/18 text-[#F4D38B]'
                        : 'text-[#F5F2EB]/85 hover:bg-white/6'
                    }`}
                  >
                    <span className="truncate font-medium">{l.nativeName}</span>
                    <span className="font-mono text-[10px] opacity-65 shrink-0">
                      {l.code}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              playPlanetClickChime();
              onOpenQuote();
            }}
            className="orbit-btn-gold px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-[11px] sm:text-xs font-bold tracking-wide flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="sm:hidden">{strings.quoteShort}</span>
            <span className="hidden sm:inline">{strings.getQuote}</span>
            <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="lg:hidden w-8 h-8 flex items-center justify-center rounded-lg border border-white/15 text-[#F5F2EB] cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden bg-[#060C1E] border-t border-[#F2C464]/20 px-4 py-3 flex flex-col gap-1 max-h-[75vh] overflow-y-auto"
        >
          <button
            type="button"
            onClick={() => {
              onSelectHome();
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer ${
              activeTab === 'home'
                ? 'bg-[#F2C464]/15 text-[#F4D38B]'
                : 'text-[#F5F2EB]/85'
            }`}
          >
            {strings.home}
          </button>
          <button
            type="button"
            onClick={() => {
              onOpenProductsUniverse();
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer ${
              activeTab === 'our-products'
                ? 'bg-[#F2C464]/15 text-[#F4D38B]'
                : 'text-[#F5F2EB]/85'
            }`}
          >
            {strings.products}
          </button>
          {(
            [
              { id: 'our-story', label: strings.story },
              { id: 'quality-assurance', label: strings.quality },
              { id: 'global-export', label: strings.export },
              { id: 'contact', label: strings.contact },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onOpenSection(item.id, item.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium cursor-pointer ${
                activeTab === item.id
                  ? 'bg-[#F2C464]/15 text-[#F4D38B]'
                  : 'text-[#F5F2EB]/85'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              onOpenLeaderDesk();
              setMobileMenuOpen(false);
            }}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 cursor-pointer ${
              activeTab === 'leader-desk'
                ? 'bg-[#F2C464]/20 text-[#F4D38B]'
                : 'text-[#F2C464]'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>{strings.leaderDesk}</span>
          </button>
        </nav>
      )}
    </header>
  );
}
