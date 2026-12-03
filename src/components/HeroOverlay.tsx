import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  EyeOff,
  Globe,
  Leaf,
  Minus,
  Play,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { UIStrings } from '../data/translations';
import {
  isUiAudioMuted,
  playHoverChime,
  playPlanetClickChime,
  setUiAudioMuted,
} from '../utils/uiAudio';

interface HeroOverlayProps {
  strings: UIStrings['hero'];
  isExploring: boolean;
  reducedMotion: boolean;
  onExploreUniverse: () => void;
  onScrollToSections: () => void;
  onDiscoverStory: () => void;
  onResetView: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onToggleReducedMotion: () => void;
}

export function HeroOverlay({
  strings,
  isExploring,
  reducedMotion,
  onExploreUniverse,
  onScrollToSections,
  onDiscoverStory,
  onResetView,
  onZoomIn,
  onZoomOut,
  onToggleReducedMotion,
}: HeroOverlayProps) {
  const [muted, setMuted] = useState<boolean>(() => isUiAudioMuted());

  const toggleAudio = () => {
    const next = !muted;
    setMuted(next);
    setUiAudioMuted(next);
    if (!next) playHoverChime();
  };

  return (
    <>
      {/* Responsive Hero Copy: cleanly stacked BELOW 3D planets on mobile (< lg), left-aligned over empty cosmic space on desktop (lg+) */}
      {!isExploring && (
        <section
          aria-label="Hero Introduction"
          className="relative lg:pointer-events-none lg:absolute lg:left-8 xl:left-11 lg:top-24 z-20 w-full lg:max-w-[395px] px-4 pt-3 pb-5 lg:p-0 bg-gradient-to-b from-[#040817] via-[#050A1E] to-[#040817] lg:bg-none border-t border-[#F2C464]/15 lg:border-t-0"
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#F2C464]/95 font-semibold mb-1.5">
            {strings.eyebrow}
          </p>

          <div className="relative inline-block">
            <h1 className="font-serif italic text-[clamp(2.35rem,4.4vw,4.25rem)] leading-[0.95] font-semibold text-[#F4D38B] tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
              {strings.titleLine1}
              <br />
              <span className="inline-flex items-center gap-2">
                {strings.titleLine2}
                <Leaf
                  className="w-5 h-5 sm:w-6 sm:h-6 text-[#F2C464] rotate-12 inline-block"
                  aria-hidden="true"
                />
              </span>
            </h1>

            <svg
              width="230"
              height="18"
              viewBox="0 0 255 20"
              fill="none"
              aria-hidden="true"
              className="mt-1.5 max-w-full"
            >
              <path
                d="M2 14C65 4 155 3 250 11"
                stroke="#F2C464"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p className="text-sm sm:text-base lg:text-[17px] text-[#F5F2EB]/92 font-normal leading-snug mt-2.5 max-w-md">
            {strings.subheadline}
          </p>

          {/* 3 Trust Pillars */}
          <div className="mt-4 sm:mt-5 pt-3.5 border-t border-white/14 grid grid-cols-3 gap-2 max-w-[340px]">
            <div className="flex flex-col items-center text-center px-1 border-r border-white/14">
              <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#F2C464]/75 bg-[#071026]/75 flex items-center justify-center text-[#F4D38B] mb-1">
                <Leaf className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </span>
              <span className="text-[10.5px] leading-tight text-[#F5F2EB]/90">
                {strings.pillar1}
              </span>
            </div>

            <div className="flex flex-col items-center text-center px-1 border-r border-white/14">
              <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#F2C464]/75 bg-[#071026]/75 flex items-center justify-center text-[#F4D38B] mb-1">
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </span>
              <span className="text-[10.5px] leading-tight text-[#F5F2EB]/90">
                {strings.pillar2}
              </span>
            </div>

            <div className="flex flex-col items-center text-center px-1">
              <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#F2C464]/75 bg-[#071026]/75 flex items-center justify-center text-[#F4D38B] mb-1">
                <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </span>
              <span className="text-[10.5px] leading-tight text-[#F5F2EB]/90">
                {strings.pillar3}
              </span>
            </div>
          </div>

          {/* Glossy Gold Primary CTA & Illuminated Glass Watch-Story Pill */}
          <div className="pointer-events-auto flex flex-wrap lg:flex-col items-start gap-2.5 mt-5">
            <button
              type="button"
              onMouseEnter={() => playHoverChime()}
              onClick={() => {
                playPlanetClickChime();
                onExploreUniverse();
              }}
              className="orbit-btn-gold px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold tracking-wide flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{strings.exploreCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onMouseEnter={() => playHoverChime()}
              onClick={() => {
                playPlanetClickChime();
                onDiscoverStory();
              }}
              className="orbit-btn-glass px-4 sm:px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{strings.watchStoryCta}</span>
              <span className="w-5 h-5 rounded-full border border-[#F2C464]/80 bg-[#F2C464]/12 flex items-center justify-center">
                <Play className="w-2.5 h-2.5 fill-current text-[#FFE6A3] ml-0.5" />
              </span>
            </button>
          </div>
        </section>
      )}

      {/* Smooth Bottom-Center Scroll Prompt */}
      <button
        type="button"
        onClick={() => {
          playPlanetClickChime();
          onScrollToSections();
        }}
        className="pointer-events-auto mx-auto mb-3 lg:mb-0 flex lg:absolute lg:bottom-5 lg:left-1/2 lg:-translate-x-1/2 z-20 items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#060E23]/85 border border-[#F2C464]/35 hover:border-[#FFE39D] text-[11px] font-medium tracking-wide text-[#F4D38B] hover:text-white transition-all cursor-pointer shadow-lg"
      >
        <span>{strings.scrollPrompt}</span>
        <ChevronDown className="w-3.5 h-3.5 animate-bounce text-[#F2C464]" />
      </button>

      {/* Compact View-Adjustment Pill (bottom-right of 3D stage on mobile, bottom-right on desktop) */}
      <div className="pointer-events-auto absolute top-[calc(max(46vh,300px)+14px)] lg:top-auto lg:bottom-4 right-3 lg:right-4 z-20 flex items-center gap-1 bg-[#060E23]/92 border border-[#F2C464]/35 rounded-full px-2 py-1 shadow-xl">
        <button
          type="button"
          onClick={onZoomOut}
          title="Zoom Out 3D View"
          aria-label="Zoom Out"
          className="p-1.5 rounded-full text-[#F5F2EB]/75 hover:text-[#F4D38B] hover:bg-white/8 transition-colors cursor-pointer"
        >
          <Minus className="w-3 h-3" />
        </button>

        <button
          type="button"
          onClick={onZoomIn}
          title="Zoom In 3D View"
          aria-label="Zoom In"
          className="p-1.5 rounded-full text-[#F5F2EB]/75 hover:text-[#F4D38B] hover:bg-white/8 transition-colors cursor-pointer"
        >
          <Plus className="w-3 h-3" />
        </button>

        <span className="w-px h-3.5 bg-white/15" aria-hidden="true" />

        <button
          type="button"
          onClick={() => {
            playPlanetClickChime();
            onResetView();
          }}
          title="Reset 3D Orbit View"
          className="px-2 py-1 rounded-full text-[11px] font-medium text-[#F4D38B] hover:bg-white/8 flex items-center gap-1 transition-colors whitespace-nowrap cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>{strings.resetView}</span>
        </button>

        <button
          type="button"
          onClick={toggleAudio}
          aria-pressed={!muted}
          title={muted ? 'Unmute Click Sounds' : 'Mute Click Sounds'}
          className="p-1.5 rounded-full text-[#F5F2EB]/75 hover:text-[#F4D38B] hover:bg-white/8 transition-colors cursor-pointer"
        >
          {muted ? (
            <VolumeX className="w-3.5 h-3.5" />
          ) : (
            <Volume2 className="w-3.5 h-3.5 text-[#F2C464]" />
          )}
        </button>

        <button
          type="button"
          onClick={onToggleReducedMotion}
          aria-pressed={reducedMotion}
          title={reducedMotion ? 'Switch to 3D Universe' : 'Switch to 2D Atlas'}
          className="px-2 py-1 rounded-full text-[11px] font-medium text-[#F5F2EB]/80 hover:text-[#F4D38B] hover:bg-white/8 flex items-center gap-1 transition-colors whitespace-nowrap cursor-pointer"
        >
          {reducedMotion ? (
            <Sparkles className="w-3 h-3 text-[#F2C464]" />
          ) : (
            <EyeOff className="w-3 h-3" />
          )}
          <span>{reducedMotion ? '3D' : '2D'}</span>
        </button>
      </div>
    </>
  );
}
