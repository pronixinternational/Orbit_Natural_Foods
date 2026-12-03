import * as THREE from 'three';
import { PlanetProduct } from '../data/products';

export const USER_COSMIC_PATHS = {
  logo: '/assets/aistudio/Orbit_Natural_Foods__Golden_Cosmic_Logo_56506d05.png',
  earth: '/assets/aistudio/Orbit_Natural_Foods_Earth_Emblem_1f7fcdb3.png',
  jaggery: '/assets/aistudio/Golden_Jaggery_Planet_with_Sugarcane_78a541f4.png',
  moringa: '/assets/aistudio/Moringa__The_Verdant_Wellness_Planet_7dc13ab3.png',
  rice: '/assets/aistudio/Golden_Rice_World_Globe_37fb4e9c.png',
  corn: '/assets/aistudio/Golden_Corn_Cosmic_Emblem_74ac8776.png',
  onion: '/assets/aistudio/Cosmic_Dehydrated_Onion_Showcase_1b6af322.png',
  garlic: '/assets/aistudio/Cosmic_Dehydrated_Garlic_Showcase_e74a93d6.png',
  makhana: '/assets/aistudio/Makhana_Lotus_Glow_Orb_16df7c18.png',
  ghee: '/assets/aistudio/Desi_Cow_Ghee_Golden_Orbit_48e90ab3.png',
} as const;

export type CosmicAssetKey = keyof typeof USER_COSMIC_PATHS;

export function getRawPlanetAssetPath(id: PlanetProduct['id']): string {
  return USER_COSMIC_PATHS[id];
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Strips outer dark space & gray checkerboard edges from a planet PNG using
 * an elliptical orb mask + optional low-saturation neutral-checkerboard keying
 * outside the central planet sphere so it floats cleanly in 3D/2D cosmic space.
 */
function maskPlanetToCanvas(
  img: HTMLImageElement,
  size: number,
  options: { stripCheckerboard: boolean }
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(img, 0, 0, size, size);

  const imageData = ctx.getImageData(0, 0, size, size);
  const data = imageData.data;
  const half = size * 0.5;

  for (let y = 0; y < size; y++) {
    const dy = (y - half) / half;
    for (let x = 0; x < size; x++) {
      const dx = (x - half) / half;
      const idx = (y * size + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      // Circular radius for the core sphere and slightly wider horizontal ellipse for Saturn ring glow
      const rCirc = Math.hypot(dx, dy);
      const rEllip = Math.hypot(dx / 0.96, dy / 0.86);

      // Core orb inside r <= 0.77; outer ring halo extends up to 0.94
      const coreMask = 1 - smoothstep(0.75, 0.84, rCirc);
      const haloMask = 1 - smoothstep(0.79, 0.95, rEllip);

      // Detect glowing gold/emerald/magenta/amber pixels vs dark space or gray checkerboard
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const chroma = maxC - minC;
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;

      let alpha = 1;

      if (rCirc > 0.76) {
        // Outside the main sphere boundary: keep only colored ring luminance, strip dark navy or gray checkerboard
        if (options.stripCheckerboard && chroma < 24 && luma > 28) {
          alpha = 0;
        } else {
          // Only bright saturated ring glow survives in the outer halo region
          const glowStrength = smoothstep(32, 130, luma + chroma * 0.85);
          alpha = Math.max(coreMask, haloMask * glowStrength);
        }
      } else if (options.stripCheckerboard && rCirc > 0.66) {
        // Gentle transition on the inner edge of checkerboard-affected Jaggery orb
        if (chroma < 18 && luma > 48) {
          alpha *= 1 - smoothstep(0.66, 0.78, rCirc);
        }
      }

      // Soften deep dark navy space pixels inside outer margin of orb edge
      if (rCirc > 0.68 && luma < 26 && chroma < 24) {
        alpha *= smoothstep(10, 28, luma);
      }

      data[idx + 3] = Math.round(data[idx + 3] * Math.max(0, Math.min(1, alpha)));
    }
  }

  ctx.putImageData(imageData, 0, 0);
  return canvas;
}

/**
 * Masks the Orbit® Natural Foods Cosmic Logo PNG so the white italic logotype,
 * gold swoosh, yellow leaf, NATURAL FOODS subtitle, and glowing golden elliptical
 * orbit ring remain razor sharp while all outer gray/white checkerboard vanishes.
 */
function maskLogoToCanvas(img: HTMLImageElement): HTMLCanvasElement {
  const w = 640;
  const h = Math.round((img.height / img.width) * w);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(img, 0, 0, w, h);

  const imageData = ctx.getImageData(0, 0, w, h);
  const data = imageData.data;
  const cx = w * 0.5;
  const cy = h * 0.52;

  for (let y = 0; y < h; y++) {
    const ny = (y - cy) / (h * 0.44);
    for (let x = 0; x < w; x++) {
      const nx = (x - cx) / (w * 0.47);
      // Slight counter-clockwise tilt matching the elliptical orbit angle
      const rx = nx * 0.985 + ny * 0.14;
      const ry = -nx * 0.14 + ny * 0.985;
      const rEllip = Math.hypot(rx, ry);

      const idx = (y * w + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const chroma = maxC - minC;
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;

      // Keep crisp interior elliptical zone where the "Orbit NATURAL FOODS" text + golden ellipse sit
      let alpha = 1;

      if (rEllip > 0.72) {
        // Outer halo + checkerboard corners: keep ONLY warm golden glow, drop neutral gray/white/blue checkerboard
        const isWarmGold = r > b + 28 && chroma > 24;
        if (!isWarmGold) {
          alpha = 0;
        } else {
          alpha = (1 - smoothstep(0.78, 1.0, rEllip)) * smoothstep(35, 130, luma);
        }
      } else {
        // Inside the black dark elliptical halo backing the white Orbit letters:
        // make near-black background transparent so the navbar shows smoothly behind the crisp logo,
        // while keeping white letters (high luma), yellow leaf/ring (high chroma + warm), and gentle halo!
        const isForeground = luma > 55 || (r > b + 25 && luma > 28);
        if (!isForeground) {
          // Subtle soft vignette dark backing just behind text, fading out smoothly
          alpha = (1 - smoothstep(0.35, 0.72, rEllip)) * 0.45;
        } else if (chroma < 20 && luma < 145 && rEllip > 0.58) {
          // Strip subtle gray checkerboard bleed near ring perimeter
          alpha = 0;
        }
      }

      data[idx + 3] = Math.round(data[idx + 3] * Math.max(0, Math.min(1, alpha)));
    }
  }

  ctx.putImageData(imageData, 0, 0);
  return canvas;
}

/**
 * Extracts clean masked elements from the Earth Emblem image:
 * - Central Earth Globe + Orbit® text + glowing golden rings (no gray checkerboard edges)
 * - Upper-right spiral galaxy sprite (for 3D skybox depth)
 * - Bottom sunlit agricultural Earth horizon banner (for 3D lower horizon)
 */
function extractEarthParts(img: HTMLImageElement): {
  earthOrbCanvas: HTMLCanvasElement;
  horizonCanvas: HTMLCanvasElement;
  galaxyCanvas: HTMLCanvasElement;
} {
  const w = 1024;
  const h = Math.round((img.height / img.width) * w);
  const srcCanvas = document.createElement('canvas');
  srcCanvas.width = w;
  srcCanvas.height = h;
  const srcCtx = srcCanvas.getContext('2d')!;
  srcCtx.drawImage(img, 0, 0, w, h);

  // 1. Central Earth + Rings (square 768x768)
  const orbSize = 768;
  const earthOrbCanvas = document.createElement('canvas');
  earthOrbCanvas.width = orbSize;
  earthOrbCanvas.height = orbSize;
  const orbCtx = earthOrbCanvas.getContext('2d')!;
  // Crop around center Earth orb (x ~ 0.50w, y ~ 0.43h)
  const cropW = w * 0.86;
  const cropH = cropW;
  const sx = (w - cropW) * 0.5;
  const sy = h * 0.43 - cropH * 0.5;
  orbCtx.drawImage(srcCanvas, sx, sy, cropW, cropH, 0, 0, orbSize, orbSize);

  const orbData = orbCtx.getImageData(0, 0, orbSize, orbSize);
  const od = orbData.data;
  const half = orbSize * 0.5;
  for (let y = 0; y < orbSize; y++) {
    const dy = (y - half) / half;
    for (let x = 0; x < orbSize; x++) {
      const dx = (x - half) / half;
      const idx = (y * orbSize + x) * 4;
      const r = od[idx];
      const g = od[idx + 1];
      const b = od[idx + 2];
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const chroma = maxC - minC;
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;

      const rCirc = Math.hypot(dx, dy);
      // Elliptical region covering the sweeping golden Saturn rings around Earth
      const rx = dx * 0.99 + dy * 0.12;
      const ry = -dx * 0.12 + dy * 0.99;
      const rRing = Math.hypot(rx / 0.98, ry / 0.56);

      const coreAlpha = 1 - smoothstep(0.55, 0.63, rCirc);
      let ringAlpha = 0;
      if (rRing < 0.99 && rCirc > 0.52) {
        const isWarmGold = r > b + 20 && luma > 40;
        if (isWarmGold) {
          ringAlpha =
            (1 - smoothstep(0.78, 0.99, rRing)) * smoothstep(34, 135, luma);
        }
      }

      let alpha = Math.max(coreAlpha, ringAlpha);
      // Strip neutral gray checkerboard anywhere outside core
      if (rCirc > 0.58 && chroma < 24 && luma > 35 && r > b - 10) {
        alpha = 0;
      }
      od[idx + 3] = Math.round(od[idx + 3] * Math.max(0, Math.min(1, alpha)));
    }
  }
  orbCtx.putImageData(orbData, 0, 0);

  // 2. Bottom Sunlit Agricultural Earth Horizon (1024x320)
  const horizonCanvas = document.createElement('canvas');
  horizonCanvas.width = 1024;
  horizonCanvas.height = 320;
  const hCtx = horizonCanvas.getContext('2d')!;
  const hyStart = Math.floor(h * 0.68);
  hCtx.drawImage(
    srcCanvas,
    0,
    hyStart,
    w,
    h - hyStart,
    0,
    0,
    1024,
    320
  );
  // Feather top edge smoothly into cosmic sky
  const hData = hCtx.getImageData(0, 0, 1024, 320);
  const hd = hData.data;
  for (let y = 0; y < 320; y++) {
    const topFade = smoothstep(0, 75, y);
    for (let x = 0; x < 1024; x++) {
      const idx = (y * 1024 + x) * 4;
      const luma = 0.299 * hd[idx] + 0.587 * hd[idx + 1] + 0.114 * hd[idx + 2];
      const darkSkyFade = y < 120 ? smoothstep(10, 42, luma) : 1;
      hd[idx + 3] = Math.round(hd[idx + 3] * Math.min(topFade, Math.max(topFade * 0.8, darkSkyFade)));
    }
  }
  hCtx.putImageData(hData, 0, 0);

  // 3. Upper-Right Spiral Galaxy (256x256)
  const galaxyCanvas = document.createElement('canvas');
  galaxyCanvas.width = 256;
  galaxyCanvas.height = 256;
  const gCtx = galaxyCanvas.getContext('2d')!;
  const gw = Math.floor(w * 0.24);
  const gh = Math.floor(h * 0.34);
  gCtx.drawImage(srcCanvas, w - gw, 0, gw, gh, 0, 0, 256, 256);
  const gData = gCtx.getImageData(0, 0, 256, 256);
  const gd = gData.data;
  for (let y = 0; y < 256; y++) {
    const dy = (y - 128) / 128;
    for (let x = 0; x < 256; x++) {
      const dx = (x - 128) / 128;
      const idx = (y * 256 + x) * 4;
      const rad = Math.hypot(dx, dy);
      const luma = 0.299 * gd[idx] + 0.587 * gd[idx + 1] + 0.114 * gd[idx + 2];
      const radialFade = 1 - smoothstep(0.45, 0.95, rad);
      const brightnessAlpha = smoothstep(22, 110, luma);
      gd[idx + 3] = Math.round(gd[idx + 3] * radialFade * brightnessAlpha);
    }
  }
  gCtx.putImageData(gData, 0, 0);

  return { earthOrbCanvas, horizonCanvas, galaxyCanvas };
}

export interface ProcessedCosmicAssets {
  logoDataUrl: string;
  earthOrbCanvas: HTMLCanvasElement;
  earthOrbDataUrl: string;
  horizonCanvas: HTMLCanvasElement;
  horizonDataUrl: string;
  galaxyCanvas: HTMLCanvasElement;
  planetCanvases: Record<PlanetProduct['id'], HTMLCanvasElement>;
  planetDataUrls: Record<PlanetProduct['id'], string>;
}

let cachedPromise: Promise<ProcessedCosmicAssets> | null = null;

export function loadProcessedCosmicAssets(): Promise<ProcessedCosmicAssets> {
  if (cachedPromise) return cachedPromise;

  cachedPromise = (async () => {
    const planetIds: PlanetProduct['id'][] = [
      'jaggery',
      'moringa',
      'rice',
      'corn',
      'onion',
      'garlic',
      'makhana',
      'ghee',
    ];

    const [logoImg, earthImg, ...planetImgs] = await Promise.all([
      loadImage(USER_COSMIC_PATHS.logo),
      loadImage(USER_COSMIC_PATHS.earth),
      ...planetIds.map((id) => loadImage(USER_COSMIC_PATHS[id])),
    ]);

    const logoCanvas = maskLogoToCanvas(logoImg);
    const { earthOrbCanvas, horizonCanvas, galaxyCanvas } =
      extractEarthParts(earthImg);

    const planetCanvases = {} as Record<PlanetProduct['id'], HTMLCanvasElement>;
    const planetDataUrls = {} as Record<PlanetProduct['id'], string>;

    planetIds.forEach((id, idx) => {
      const masked = maskPlanetToCanvas(planetImgs[idx], 512, {
        stripCheckerboard: id === 'jaggery',
      });
      planetCanvases[id] = masked;
      planetDataUrls[id] = masked.toDataURL('image/png');
    });

    return {
      logoDataUrl: logoCanvas.toDataURL('image/png'),
      earthOrbCanvas,
      earthOrbDataUrl: earthOrbCanvas.toDataURL('image/png'),
      horizonCanvas,
      horizonDataUrl: horizonCanvas.toDataURL('image/png'),
      galaxyCanvas,
      planetCanvases,
      planetDataUrls,
    };
  })();

  return cachedPromise;
}

export function canvasToThreeTexture(
  canvas: HTMLCanvasElement,
  maxAnisotropy = 4
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}
