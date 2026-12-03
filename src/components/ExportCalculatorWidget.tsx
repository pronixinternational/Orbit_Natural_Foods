import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calculator,
  Container,
  FileCheck2,
  Ship,
} from 'lucide-react';
import { PLANET_PRODUCTS, PlanetProduct, ProductVariant } from '../data/products';
import { EXPORT_DESTINATIONS } from '../data/exportData';
import { playPlanetClickChime } from '../utils/uiAudio';

interface ExportCalculatorWidgetProps {
  title?: string;
  initialPlanetId?: PlanetProduct['id'];
  onRequestQuoteWithSpec: (spec: {
    category: string;
    variant: string;
    hsCode: string;
    volume: string;
    notes: string;
  }) => void;
}

type LoadMode = 'lcl' | '20fcl' | '40fcl';

function parseBulkUnitKg(bulkPack: string): number {
  const m = bulkPack.match(/(\d+(?:\.\d+)?)\s*kg/i);
  if (m) {
    const val = parseFloat(m[1]);
    if (val > 0 && val <= 50) return val;
  }
  return 25;
}

export function ExportCalculatorWidget({
  title = 'Export Container & Logistics Estimator',
  initialPlanetId,
  onRequestQuoteWithSpec,
}: ExportCalculatorWidgetProps) {
  const [selectedPlanetId, setSelectedPlanetId] = useState<PlanetProduct['id']>(
    initialPlanetId ?? PLANET_PRODUCTS[0].id
  );
  const selectedPlanet = useMemo(
    () =>
      PLANET_PRODUCTS.find((p) => p.id === selectedPlanetId) ??
      PLANET_PRODUCTS[0],
    [selectedPlanetId]
  );

  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    selectedPlanet.variants[0].id
  );
  const activeVariant: ProductVariant = useMemo(
    () =>
      selectedPlanet.variants.find((v) => v.id === selectedVariantId) ??
      selectedPlanet.variants[0],
    [selectedPlanet, selectedVariantId]
  );

  const [loadMode, setLoadMode] = useState<LoadMode>('20fcl');
  const [quantityMt, setQuantityMt] = useState<number>(12);
  const [destId, setDestId] = useState<string>(EXPORT_DESTINATIONS[0].id);
  const [incoterm, setIncoterm] = useState<'FOB India' | 'CIF Destination' | 'EXW Facility'>('CIF Destination');

  const destination = useMemo(
    () =>
      EXPORT_DESTINATIONS.find((d) => d.id === destId) ?? EXPORT_DESTINATIONS[0],
    [destId]
  );

  const calc = useMemo(() => {
    const unitKg = parseBulkUnitKg(activeVariant.bulkPack);
    const totalKg = Math.round(quantityMt * 1000);
    const bulkUnits = Math.ceil(totalKg / unitKg);
    // Typical food-grade export pallet holds ~800 kg (light bulky goods like Makhana hold ~350 kg)
    const palletCapacityKg = selectedPlanet.id === 'makhana' ? 350 : 850;
    const palletsNeeded = Math.max(1, Math.ceil(totalKg / palletCapacityKg));

    const maxContainerKg =
      loadMode === '40fcl' ? 25000 : loadMode === '20fcl' ? 16000 : 5000;
    const utilizationPct = Math.min(
      100,
      Math.round((totalKg / maxContainerKg) * 100)
    );
    const containerCount =
      loadMode === 'lcl' ? 'LCL Consol' : `${Math.max(1, Math.ceil(totalKg / maxContainerKg))} × ${loadMode === '20fcl' ? '20ft FCL' : '40ft HC'}`;

    const requiredDocs = ['DGFT IEC', 'FSSAI Central Export', 'APEDA / Origin CoO'];
    if (selectedPlanet.id === 'onion' || selectedPlanet.id === 'garlic') {
      requiredDocs.push('Spices / PQMS Phytosanitary');
    } else {
      requiredDocs.push('Phytosanitary Certificate');
    }
    if (destination.region === 'Europe' || destination.region === 'United Kingdom') {
      requiredDocs.push('EU MRL & ETO-Free COA');
    } else if (destination.region === 'North America') {
      requiredDocs.push('US FDA Prior Notice');
    }

    return {
      unitKg,
      totalKg,
      bulkUnits,
      palletsNeeded,
      utilizationPct,
      containerCount,
      requiredDocs,
    };
  }, [activeVariant, quantityMt, loadMode, selectedPlanet.id, destination.region]);

  const handleModeChange = (mode: LoadMode) => {
    setLoadMode(mode);
    if (mode === 'lcl' && quantityMt > 5) setQuantityMt(2);
    if (mode === '20fcl' && (quantityMt < 6 || quantityMt > 18)) setQuantityMt(14);
    if (mode === '40fcl' && quantityMt < 18) setQuantityMt(24);
  };

  return (
    <div className="rounded-2xl bg-[#071128] text-[#F5F2EB] border border-[#F2C464]/35 shadow-2xl overflow-hidden">
      <div className="px-6 py-5 border-b border-white/10 bg-[#050C1D] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl border border-[#F2C464]/60 bg-[#0D1A3A] flex items-center justify-center text-[#F4D38B] shrink-0">
            <Calculator className="w-5 h-5" />
          </span>
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#F2C464]">
              HS Classification & Cargo Planning
            </p>
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-white">
              {title}
            </h3>
          </div>
        </div>

        <div className="font-mono text-xs px-3 py-1.5 rounded-lg bg-[#0D1A3A] border border-[#F2C464]/40 text-[#F4D38B] tabular-nums">
          ITC-HS {activeVariant.hsCode}
        </div>
      </div>

      <div className="p-6 grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Controls */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="calc-product"
                className="block text-xs font-medium text-[#F5F2EB]/75 mb-1.5"
              >
                Ingredient Planet
              </label>
              <select
                id="calc-product"
                value={selectedPlanet.id}
                onChange={(e) => {
                  const nextId = e.target.value as PlanetProduct['id'];
                  setSelectedPlanetId(nextId);
                  const found = PLANET_PRODUCTS.find((p) => p.id === nextId);
                  if (found?.variants[0]) {
                    setSelectedVariantId(found.variants[0].id);
                  }
                }}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#040817] border border-white/15 focus:border-[#F2C464] text-sm text-[#F5F2EB] outline-none"
              >
                {PLANET_PRODUCTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="calc-variant"
                className="block text-xs font-medium text-[#F5F2EB]/75 mb-1.5"
              >
                Export Grade / Variant
              </label>
              <select
                id="calc-variant"
                value={activeVariant.id}
                onChange={(e) => setSelectedVariantId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#040817] border border-white/15 focus:border-[#F2C464] text-sm text-[#F5F2EB] outline-none"
              >
                {selectedPlanet.variants.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name} (HS {v.hsCode})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="calc-dest"
                className="block text-xs font-medium text-[#F5F2EB]/75 mb-1.5"
              >
                Destination Port
              </label>
              <select
                id="calc-dest"
                value={destId}
                onChange={(e) => setDestId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#040817] border border-white/15 focus:border-[#F2C464] text-sm text-[#F5F2EB] outline-none"
              >
                {EXPORT_DESTINATIONS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-xs font-medium text-[#F5F2EB]/75 mb-1.5">
                Preferred Incoterm
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {(['FOB India', 'CIF Destination', 'EXW Facility'] as const).map(
                  (term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setIncoterm(term)}
                      className={`py-2 px-1.5 rounded-lg border text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        incoterm === term
                          ? 'bg-[#F2C464]/20 border-[#F2C464] text-[#F4D38B]'
                          : 'bg-[#040817] border-white/12 text-[#F5F2EB]/75 hover:border-white/30'
                      }`}
                    >
                      {term.split(' ')[0]}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Load Mode */}
          <div>
            <span className="block text-xs font-medium text-[#F5F2EB]/75 mb-1.5">
              Shipment Load Mode
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'lcl', label: 'LCL (0.5–5 MT)' },
                  { id: '20fcl', label: '20ft FCL' },
                  { id: '40fcl', label: '40ft HC FCL' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleModeChange(m.id)}
                  className={`py-2 px-3 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                    loadMode === m.id
                      ? 'bg-[#F2C464] border-[#FFE39D] text-[#050814]'
                      : 'bg-[#040817] border-white/15 text-[#F5F2EB]/80 hover:border-[#F2C464]/45'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity Slider */}
          <div className="p-4 rounded-xl bg-[#040817] border border-white/10 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#F5F2EB]/75">Target Order Quantity</span>
              <span className="font-mono font-bold text-[#F4D38B] text-sm tabular-nums">
                {quantityMt} Metric Tons ({calc.totalKg.toLocaleString()} kg)
              </span>
            </div>
            <input
              type="range"
              aria-label="Target Order Quantity in Metric Tons"
              min={0.5}
              max={52}
              step={0.5}
              value={quantityMt}
              onChange={(e) => setQuantityMt(parseFloat(e.target.value))}
              className="w-full accent-[#D4AF6A] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-[#F5F2EB]/45 font-mono">
              <span>0.5 MT Trial</span>
              <span>14 MT (20ft)</span>
              <span>26 MT (40ft)</span>
              <span>52 MT (2×40ft)</span>
            </div>
          </div>
        </div>

        {/* Right Live Output Readout */}
        <div className="lg:col-span-5 rounded-xl bg-[#040817] border border-[#F2C464]/30 p-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-[#091533]/80 border border-white/10">
              <p className="text-[10px] uppercase tracking-wider text-[#F5F2EB]/60">
                Bulk Export Units
              </p>
              <p className="font-mono text-lg font-bold text-[#F4D38B] mt-0.5 tabular-nums">
                {calc.bulkUnits.toLocaleString()} × {calc.unitKg}kg
              </p>
              <p className="text-[10px] text-[#F5F2EB]/55 truncate mt-0.5">
                {activeVariant.bulkPack}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-[#091533]/80 border border-white/10">
              <p className="text-[10px] uppercase tracking-wider text-[#F5F2EB]/60">
                Pallets & Allocation
              </p>
              <p className="font-mono text-lg font-bold text-white mt-0.5 tabular-nums">
                {calc.palletsNeeded} Pallets
              </p>
              <p className="text-[10px] text-[#F2C464] mt-0.5">
                {calc.containerCount} ({calc.utilizationPct}% fill)
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs py-2 border-y border-white/10">
            <span className="flex items-center gap-1.5 text-[#F5F2EB]/75">
              <Ship className="w-4 h-4 text-[#F2C464]" />
              <span>Est. Transit ({destination.portCode})</span>
            </span>
            <span className="font-mono font-semibold text-[#F4D38B] tabular-nums">
              {destination.transitDays}
            </span>
          </div>

          <div>
            <p className="text-[11px] font-medium text-[#F5F2EB]/75 mb-1.5 flex items-center gap-1.5">
              <FileCheck2 className="w-3.5 h-3.5 text-[#1E7A55]" />
              <span>Required Compliance Pack ({destination.region})</span>
            </p>
            <p className="text-[11px] text-[#F5F2EB]/75 leading-relaxed">
              {calc.requiredDocs.join(' · ')}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              playPlanetClickChime();
              onRequestQuoteWithSpec({
                category: selectedPlanet.name,
                variant: activeVariant.name,
                hsCode: activeVariant.hsCode,
                volume: `${quantityMt} MT (${calc.containerCount})`,
                notes: `Calculated Export Load: ${calc.bulkUnits} × ${calc.unitKg}kg units (${calc.palletsNeeded} pallets) · ${incoterm} · Destination: ${destination.label} (${destination.portCode}) · Moisture ${activeVariant.moistureMax}`,
              });
            }}
            className="orbit-btn-gold w-full py-3 rounded-full text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Container className="w-4 h-4" />
            <span>Lock Spec & Request Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
