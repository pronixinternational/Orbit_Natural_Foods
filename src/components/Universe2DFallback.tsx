import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PLANET_PRODUCTS, PlanetProduct } from '../data/products';
import {
  getRawPlanetAssetPath,
  loadProcessedCosmicAssets,
} from '../utils/cosmicAssets';
import { playHoverChime, playPlanetClickChime } from '../utils/uiAudio';

interface Universe2DFallbackProps {
  onSelectPlanet: (planetId: PlanetProduct['id']) => void;
  reason: 'reduced-motion' | 'webgl-fallback';
}

export function Universe2DFallback({
  onSelectPlanet,
  reason,
}: Universe2DFallbackProps) {
  const [planetDataUrls, setPlanetDataUrls] = useState<
    Partial<Record<PlanetProduct['id'], string>>
  >({});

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

  return (
    <div className="relative w-full h-full bg-[#040817] flex items-center justify-center overflow-y-auto orbit-scroll px-4 pt-24 pb-28">
      <svg
        className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="cosmicGlow2d" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F2C464" stopOpacity="0.32" />
            <stop offset="55%" stopColor="#12224F" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#040817" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1200" height="800" fill="url(#cosmicGlow2d)" />
        <circle
          cx="600"
          cy="400"
          r="150"
          fill="none"
          stroke="#F2C464"
          strokeWidth="0.8"
        />
        <circle
          cx="600"
          cy="400"
          r="245"
          fill="none"
          stroke="#F2C464"
          strokeWidth="0.6"
        />
        <circle
          cx="600"
          cy="400"
          r="340"
          fill="none"
          stroke="#F2C464"
          strokeWidth="0.5"
        />
      </svg>

      <div className="relative z-10 max-w-5xl w-full">
        <div className="text-center mb-6">
          <p className="text-xs uppercase tracking-[0.22em] text-[#F2C464]">
            {reason === 'reduced-motion'
              ? 'Reduced Motion Orbital View'
              : 'Interactive Orbital Atlas'}
          </p>
          <h2 className="font-serif italic text-2xl sm:text-4xl text-[#F4D38B] mt-1">
            ORBIT Eight-Ingredient Universe
          </h2>
          <p className="text-xs text-[#F5F2EB]/70 mt-1">
            Click any product planet below to open its dedicated specification page
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-5">
          {PLANET_PRODUCTS.map((planet) => {
            const imgSrc =
              planetDataUrls[planet.id] ?? getRawPlanetAssetPath(planet.id);
            return (
              <button
                key={planet.id}
                type="button"
                onMouseEnter={() => playHoverChime()}
                onClick={() => {
                  playPlanetClickChime();
                  onSelectPlanet(planet.id);
                }}
                className="group text-center bg-[#071026]/85 border border-[#F2C464]/25 hover:border-[#F2C464] rounded-2xl p-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl cursor-pointer flex flex-col items-center"
              >
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden mb-3 transition-transform duration-200 group-hover:scale-108">
                  <img
                    src={imgSrc}
                    alt={planet.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="font-serif text-lg font-semibold text-[#F5F2EB] group-hover:text-[#F4D38B] transition-colors">
                  {planet.name}
                </span>
                <p className="text-[11px] text-[#F5F2EB]/70 line-clamp-1 mt-0.5">
                  {planet.cardSubtitle}
                </p>
                <span className="mt-2.5 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#F2C464] group-hover:text-[#FFE39C]">
                  <span>View Product</span>
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
