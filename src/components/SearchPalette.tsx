import { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { PLANET_PRODUCTS, PlanetProduct } from '../data/products';

interface SearchPaletteProps {
  placeholder: string;
  onClose: () => void;
  onSelectResult: (planetId: PlanetProduct['id'], variantId?: string) => void;
}

export function SearchPalette({
  placeholder,
  onClose,
  onSelectResult,
}: SearchPaletteProps) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const entries: {
      planet: PlanetProduct;
      variantId?: string;
      title: string;
      subtitle: string;
      meta: string;
    }[] = [];

    PLANET_PRODUCTS.forEach((planet) => {
      if (
        !q ||
        planet.name.toLowerCase().includes(q) ||
        planet.shortTagline.toLowerCase().includes(q)
      ) {
        entries.push({
          planet,
          title: planet.name,
          subtitle: planet.shortTagline,
          meta: `${planet.variants.length} Variants`,
        });
      }

      planet.variants.forEach((v) => {
        if (
          !q ||
          v.name.toLowerCase().includes(q) ||
          v.hsCode.includes(q) ||
          v.originRegion.toLowerCase().includes(q) ||
          v.meshOrGrade.toLowerCase().includes(q)
        ) {
          entries.push({
            planet,
            variantId: v.id,
            title: v.name,
            subtitle: `${planet.name} · ${v.originRegion}`,
            meta: `HS ${v.hsCode}`,
          });
        }
      });
    });

    return entries.slice(0, 12);
  }, [query]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search ORBIT Ingredients"
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-24 px-4 bg-black/75"
    >
      <div className="w-full max-w-xl bg-[#070C1D] border border-[#D4AF6A]/45 rounded-2xl shadow-2xl overflow-hidden">
        <div className="px-4 py-3 border-b border-white/10 flex items-center gap-3 bg-[#050814]">
          <Search className="w-4 h-4 text-[#D4AF6A] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="flex-1 bg-transparent text-sm text-[#F5F2EB] placeholder:text-[#F5F2EB]/45 outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Search"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#F5F2EB]/70 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto orbit-scroll p-2">
          {results.length === 0 ? (
            <p className="text-xs text-[#F5F2EB]/60 text-center py-8">
              No matching ingredients or HS codes found.
            </p>
          ) : (
            results.map((r, i) => (
              <button
                key={`${r.planet.id}-${r.variantId || 'cat'}-${i}`}
                type="button"
                onClick={() => {
                  onSelectResult(r.planet.id, r.variantId);
                  onClose();
                }}
                className="w-full px-3.5 py-2.5 rounded-xl hover:bg-white/5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="w-3.5 h-3.5 rounded-full shrink-0"
                    style={{ backgroundColor: r.planet.primaryColor }}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#F5F2EB] truncate">
                      {r.title}
                    </p>
                    <p className="text-xs text-[#F5F2EB]/60 truncate">
                      {r.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[11px] font-mono text-[#D4AF6A] tabular-nums">
                    {r.meta}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#F5F2EB]/50" />
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
