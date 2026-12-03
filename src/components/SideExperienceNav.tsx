import { Factory, Globe, Leaf, ShieldCheck, ShoppingBag } from 'lucide-react';
import { ExperienceSectionId } from '../data/products';
import { UIStrings } from '../data/translations';
import { playHoverChime, playPlanetClickChime } from '../utils/uiAudio';

interface SideExperienceNavProps {
  activeSection: ExperienceSectionId | null;
  strings: UIStrings['sideNav'];
  onSelectSection: (section: ExperienceSectionId) => void;
}

export function SideExperienceNav({
  activeSection,
  strings,
  onSelectSection,
}: SideExperienceNavProps) {
  const items: {
    id: ExperienceSectionId;
    label: string;
    shortLabel: string;
    icon: typeof Globe;
  }[] = [
    {
      id: 'global-export',
      label: strings.globalExport,
      shortLabel: 'Export',
      icon: Globe,
    },
    {
      id: 'b2b-ingredients',
      label: strings.b2bIngredients,
      shortLabel: 'B2B',
      icon: Factory,
    },
    {
      id: 'retail-products',
      label: strings.retailProducts,
      shortLabel: 'Retail',
      icon: ShoppingBag,
    },
    {
      id: 'clean-natural',
      label: strings.cleanNatural,
      shortLabel: 'Natural',
      icon: Leaf,
    },
    {
      id: 'quality-assurance',
      label: strings.qualityAssurance,
      shortLabel: 'Quality',
      icon: ShieldCheck,
    },
  ];

  return (
    <>
      {/* Desktop Unified Luminous Frosted-Glass Side Dock */}
      <aside
        aria-label="Business Experiences"
        className="hidden lg:flex flex-col items-center orbit-side-dock rounded-2xl p-1.5 gap-1 absolute right-5 top-1/2 -translate-y-1/2 z-30 w-[82px]"
      >
        {items.map((item, idx) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <div key={item.id} className="w-full flex flex-col items-center">
              <button
                type="button"
                onMouseEnter={() => playHoverChime()}
                onClick={() => {
                  playPlanetClickChime();
                  onSelectSection(item.id);
                }}
                aria-label={item.label}
                className={`group w-full py-2 px-1 rounded-xl flex flex-col items-center justify-center text-center transition-all duration-180 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-b from-[#FFE6A3]/25 to-[#D49B35]/20 border border-[#F2C464]/80 shadow-[0_0_16px_rgba(242,196,100,0.3)]'
                    : 'border border-transparent hover:bg-white/7 hover:border-[#F2C464]/40'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center mb-1 transition-all duration-180 ${
                    isActive
                      ? 'bg-gradient-to-b from-[#FFF0B8] to-[#D49B35] text-[#050814] shadow-md'
                      : 'border border-[#F2C464]/55 bg-[#091533]/80 text-[#F4D38B] group-hover:border-[#FFE39D] group-hover:scale-105 group-hover:shadow-[0_0_10px_rgba(242,196,100,0.3)]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 stroke-[1.8]" />
                </span>
                <span
                  className={`text-[9.5px] leading-[1.15] font-medium tracking-wide transition-colors line-clamp-2 ${
                    isActive
                      ? 'text-[#FFE6A3]'
                      : 'text-[#F5F2EB]/82 group-hover:text-white'
                  }`}
                >
                  {item.label}
                </span>
              </button>
              {idx < items.length - 1 && (
                <span
                  aria-hidden="true"
                  className="w-9 h-px bg-gradient-to-r from-transparent via-[#F2C464]/28 to-transparent my-0.5"
                />
              )}
            </div>
          );
        })}
      </aside>

      {/* Mobile Non-Sticky In-Flow Quick Experience Strip (stays under 15% sticky cap) */}
      <nav
        aria-label="Business Experiences"
        className="lg:hidden w-full bg-[#060C1E] border-y border-[#F2C464]/22 px-3 py-2.5 grid grid-cols-5 gap-1.5"
      >
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                playPlanetClickChime();
                onSelectSection(item.id);
              }}
              className={`flex flex-col items-center justify-center py-1.5 rounded-lg transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#F2C464]/20 text-[#F4D38B]'
                  : 'text-[#F5F2EB]/80 hover:text-[#F4D38B]'
              }`}
            >
              <Icon className="w-4 h-4 text-[#F2C464] mb-0.5" />
              <span className="text-[10px] font-medium whitespace-nowrap truncate max-w-full px-0.5">
                {item.shortLabel}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
