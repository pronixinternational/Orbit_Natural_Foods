import { useState } from 'react';
import { ArrowRight, ShieldCheck, X } from 'lucide-react';
import {
  BUSINESS_EXPERIENCES,
  ExperienceSectionId,
  PLANET_PRODUCTS,
  PlanetProduct,
  ProductVariant,
} from '../data/products';
import { EXPORT_CERTIFICATION_GROUPS } from '../data/exportData';
import { ContactChannelsBlock } from './ContactChannelsBlock';

interface BusinessExperienceDrawerProps {
  sectionId: ExperienceSectionId;
  onClose: () => void;
  onJumpToPlanet: (
    planetId: PlanetProduct['id'],
    variantId?: string
  ) => void;
  onOpenProductPage: (planet: PlanetProduct, variant: ProductVariant) => void;
  onOpenQuote: (contextLabel?: string) => void;
}

export function BusinessExperienceDrawer({
  sectionId,
  onClose,
  onJumpToPlanet,
  onOpenProductPage,
  onOpenQuote,
}: BusinessExperienceDrawerProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const content = BUSINESS_EXPERIENCES[sectionId];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={content.title}
      className="fixed inset-0 z-50 flex justify-end bg-black/75"
    >
      <div className="relative w-full max-w-3xl h-full bg-[#070C1D] border-l border-[#D4AF6A]/35 shadow-2xl flex flex-col overflow-hidden">
        {/* Drawer Header */}
        <div className="px-5 sm:px-7 py-4 border-b border-white/10 bg-[#050814] flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF6A]">
              {content.kicker}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5F2EB]">
              {content.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${content.title}`}
            className="w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center text-[#F5F2EB]/80 hover:text-white hover:border-[#D4AF6A] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto orbit-scroll p-5 sm:p-7 space-y-6">
          {sectionId === 'our-products' ? (
            <>
              <div>
                <h3 className="font-serif text-2xl text-[#EAD19E]">
                  {content.headline}
                </h3>
                <p className="text-sm text-[#F5F2EB]/80 mt-2 leading-relaxed">
                  {content.summary}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {PLANET_PRODUCTS.map((planet) => (
                  <div
                    key={planet.id}
                    className="p-4 rounded-xl bg-[#050814]/85 border border-white/12 hover:border-[#D4AF6A]/55 transition-colors flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className="w-5 h-5 rounded-full shrink-0 border border-white/25"
                            style={{
                              background: `radial-gradient(circle at 30% 30%, ${planet.secondaryColor}, ${planet.primaryColor})`,
                            }}
                          />
                          <h4 className="font-serif text-xl font-semibold text-[#F5F2EB]">
                            {planet.name}
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => onJumpToPlanet(planet.id)}
                          className="text-[11px] font-medium text-[#D4AF6A] hover:text-[#EAD19E] flex items-center gap-1 cursor-pointer whitespace-nowrap"
                        >
                          <span>3D View</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>

                      <p className="text-xs text-[#F5F2EB]/70 mt-2 leading-relaxed">
                        {planet.categoryDescription}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
                      {planet.variants.map((variant) => (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => onOpenProductPage(planet, variant)}
                          className="px-2.5 py-1 rounded bg-[#0D152E] hover:bg-[#D4AF6A] text-[#F5F2EB]/85 hover:text-[#050814] text-[11px] font-medium transition-colors cursor-pointer"
                        >
                          {variant.name} · {variant.hsCode}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-white/12 bg-[#0D152E]">
                {!imgFailed ? (
                  <img
                    src={content.image}
                    alt={content.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0D152E] to-[#050814] p-6">
                    <p className="font-serif text-2xl text-[#EAD19E]">
                      {content.headline}
                    </p>
                  </div>
                )}
              </div>

              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#EAD19E]">
                  {content.headline}
                </h3>
                <p className="text-sm text-[#F5F2EB]/82 leading-relaxed mt-2.5">
                  {content.summary}
                </p>
              </div>

              {content.metrics.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {content.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="p-3.5 rounded-xl bg-[#050814]/85 border border-[#D4AF6A]/22"
                    >
                      <p className="font-serif text-lg sm:text-xl font-semibold text-[#EAD19E] tabular-nums">
                        {m.value}
                      </p>
                      <p className="text-[11px] text-[#F5F2EB]/70 mt-1">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <div className="space-y-3 pt-2">
                {content.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="p-4 rounded-xl bg-[#050814]/75 border border-white/10"
                  >
                    <h4 className="text-sm font-semibold text-[#F5F2EB]">
                      {h.label}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#F5F2EB]/75 mt-1 leading-relaxed">
                      {h.detail}
                    </p>
                  </div>
                ))}
              </div>

              {sectionId === 'quality-assurance' && (
                <div className="space-y-4 pt-2">
                  {EXPORT_CERTIFICATION_GROUPS.map((g) => (
                    <div
                      key={g.groupTitle}
                      className="p-4 rounded-xl bg-[#050814] border border-[#1E7A55]/45 space-y-2.5"
                    >
                      <p className="text-xs font-bold text-[#F4D38B] flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-[#48A97B]" />
                        <span>{g.groupTitle}</span>
                      </p>
                      <div className="space-y-2 divide-y divide-white/10">
                        {g.items.map((item) => (
                          <div key={item.code} className="pt-2 first:pt-0">
                            <p className="text-xs font-semibold text-white">
                              {item.code}
                            </p>
                            <p className="text-[11px] text-[#F5F2EB]/70 mt-0.5">
                              {item.scope}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {sectionId === 'contact' && (
                <div className="pt-2">
                  <ContactChannelsBlock compact={false} />
                </div>
              )}
            </>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="px-5 sm:px-7 py-4 border-t border-white/10 bg-[#050814] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-white/15 text-xs font-medium text-[#F5F2EB]/80 hover:text-white cursor-pointer"
          >
            Back to 3D Universe
          </button>

          <button
            type="button"
            onClick={() => onOpenQuote(content.title)}
            className="orbit-btn-gold px-5 py-2.5 rounded-full text-xs font-bold tracking-wide cursor-pointer whitespace-nowrap"
          >
            {content.ctaLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
