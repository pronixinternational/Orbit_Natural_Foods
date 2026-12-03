import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PlanetProduct } from '../data/products';
import { ProjectedPlanetHint, UniverseEngine } from '../three/UniverseScene';
import { playHoverChime, playPlanetClickChime } from '../utils/uiAudio';

interface UniverseViewportProps {
  highlightedPlanetId: PlanetProduct['id'] | null;
  exploreTrigger: number;
  resetTrigger: number;
  zoomCommand: { seq: number; dir: 'in' | 'out' } | null;
  onSelectPlanet: (planetId: PlanetProduct['id']) => void;
  onWebGLUnavailable: () => void;
}

export function UniverseViewport({
  highlightedPlanetId,
  exploreTrigger,
  resetTrigger,
  zoomCommand,
  onSelectPlanet,
  onWebGLUnavailable,
}: UniverseViewportProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<UniverseEngine | null>(null);

  const [hoverHint, setHoverHint] = useState<ProjectedPlanetHint | null>(null);

  const callbacksRef = useRef({
    onSelectPlanet,
    onWebGLUnavailable,
  });
  callbacksRef.current = {
    onSelectPlanet,
    onWebGLUnavailable,
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    try {
      const testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
      if (!gl) {
        callbacksRef.current.onWebGLUnavailable();
        return;
      }
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    } catch {
      callbacksRef.current.onWebGLUnavailable();
      return;
    }

    let engine: UniverseEngine | null = null;
    try {
      engine = new UniverseEngine(container, {
        onSelectPlanet: (pid) => callbacksRef.current.onSelectPlanet(pid),
        onHoverChange: (hint) => setHoverHint(hint),
        onContextLost: () => callbacksRef.current.onWebGLUnavailable(),
      });
      engineRef.current = engine;
    } catch {
      callbacksRef.current.onWebGLUnavailable();
    }

    return () => {
      engine?.dispose();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!engineRef.current) return;
    engineRef.current.highlightPlanet(highlightedPlanetId);
  }, [highlightedPlanetId]);

  useEffect(() => {
    if (exploreTrigger > 0 && engineRef.current) {
      engineRef.current.enterExploreView();
    }
  }, [exploreTrigger]);

  useEffect(() => {
    if (resetTrigger > 0 && engineRef.current) {
      engineRef.current.resetView();
      setHoverHint(null);
    }
  }, [resetTrigger]);

  useEffect(() => {
    if (zoomCommand && engineRef.current) {
      engineRef.current.zoomStep(zoomCommand.dir);
    }
  }, [zoomCommand]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#040817]">
      <div
        ref={mountRef}
        className="w-full h-full touch-pan-y select-none"
        aria-label="Interactive 3D ORBIT Natural Foods Solar System"
      />

      {/* Interactive Floating Badge when hovering or spotlighting a planet */}
      {hoverHint && (
        <button
          type="button"
          onClick={() => {
            playPlanetClickChime();
            onSelectPlanet(hoverHint.planetId);
          }}
          onMouseEnter={() => playHoverChime()}
          className="absolute z-20 -translate-x-1/2 -translate-y-full pb-2 group cursor-pointer focus-visible:outline-none"
          style={{
            transform: `translate3d(${hoverHint.x}px, ${hoverHint.y}px, 0) translate(-50%, -100%)`,
          }}
        >
          <div className="bg-[#070E24]/95 border border-[#F2C464]/70 group-hover:border-[#FFE199] px-3.5 py-2 rounded-xl shadow-2xl text-center min-w-[180px] transition-transform group-hover:scale-105">
            <p className="font-serif text-base font-semibold tracking-wide text-[#F4D38B] whitespace-nowrap">
              {hoverHint.name}
            </p>
            <p className="text-[11px] text-[#F5F2EB]/80 whitespace-nowrap mt-0.5">
              {hoverHint.cardSubtitle}
            </p>
            <p className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F2C464]">
              <span>
                Open Product ({hoverHint.variantCount}{' '}
                {hoverHint.variantCount === 1 ? 'Variant' : 'Variants'})
              </span>
              <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
            </p>
          </div>
        </button>
      )}
    </div>
  );
}
