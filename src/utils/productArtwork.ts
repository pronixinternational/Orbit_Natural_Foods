import { PlanetProduct } from '../data/products';
import { USER_COSMIC_PATHS } from './cosmicAssets';

const cardPhotoCache = new Map<string, string>();
let earthBannerCache: string | null = null;

function loadImg(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

interface CropPreset {
  src: string;
  sx: number;
  sy: number;
  sw: number;
  sh: number;
  bgTop: string;
  bgBottom: string;
  tintGlow: string;
  // Optional soft radial vignette mask over bottom-center icon area
  coverBottomCenter?: boolean;
}

const CROP_PRESETS: Record<PlanetProduct['id'], CropPreset> = {
  jaggery: {
    src: '/src/assets/images/ingredient_jaggery_macro_1796249333244.jpg',
    sx: 0,
    sy: 0,
    sw: 1,
    sh: 1,
    bgTop: '#241406',
    bgBottom: '#0B0805',
    tintGlow: 'rgba(242, 176, 68, 0.22)',
  },
  moringa: {
    src: USER_COSMIC_PATHS.moringa,
    sx: 0.13,
    sy: 0.14,
    sw: 0.75,
    sh: 0.45,
    bgTop: '#163D1F',
    bgBottom: '#08140B',
    tintGlow: 'rgba(116, 214, 92, 0.25)',
    coverBottomCenter: true,
  },
  corn: {
    src: USER_COSMIC_PATHS.corn,
    sx: 0.11,
    sy: 0.1,
    sw: 0.78,
    sh: 0.47,
    bgTop: '#4A3409',
    bgBottom: '#140E03',
    tintGlow: 'rgba(255, 212, 82, 0.28)',
    coverBottomCenter: true,
  },
  onion: {
    src: USER_COSMIC_PATHS.onion,
    sx: 0.1,
    sy: 0.14,
    sw: 0.79,
    sh: 0.46,
    bgTop: '#43142E',
    bgBottom: '#14060E',
    tintGlow: 'rgba(232, 114, 176, 0.24)',
    coverBottomCenter: true,
  },
  rice: {
    src: USER_COSMIC_PATHS.rice,
    sx: 0.12,
    sy: 0.14,
    sw: 0.77,
    sh: 0.45,
    bgTop: '#3C2F16',
    bgBottom: '#140F07',
    tintGlow: 'rgba(240, 198, 108, 0.26)',
    coverBottomCenter: true,
  },
  garlic: {
    src: USER_COSMIC_PATHS.garlic,
    sx: 0.12,
    sy: 0.1,
    sw: 0.78,
    sh: 0.48,
    bgTop: '#3D2E19',
    bgBottom: '#140F08',
    tintGlow: 'rgba(240, 212, 146, 0.24)',
    coverBottomCenter: true,
  },
  makhana: {
    src: USER_COSMIC_PATHS.makhana,
    sx: 0.1,
    sy: 0.14,
    sw: 0.77,
    sh: 0.48,
    bgTop: '#163D22',
    bgBottom: '#08140C',
    tintGlow: 'rgba(136, 216, 128, 0.24)',
    coverBottomCenter: true,
  },
  ghee: {
    // Uses the authentic Desi Cow burlap glass jar + golden ghee bowl visual!
    src: USER_COSMIC_PATHS.ghee,
    sx: 0.13,
    sy: 0.13,
    sw: 0.76,
    sh: 0.46,
    bgTop: '#4A3308',
    bgBottom: '#161004',
    tintGlow: 'rgba(255, 206, 72, 0.3)',
    coverBottomCenter: true,
  },
};

/**
 * Generates clean, crisp 640x400 studio-grade photorealistic widescreen card art
 * directly from the uploaded ingredient showcases (removing any circular planet
 * border & baked PNG text while keeping the real food, cow jar, bowls, and leaves).
 */
export async function loadPhotorealisticCardVisual(
  planet: PlanetProduct
): Promise<string> {
  if (planet.id === 'jaggery') {
    return '/src/assets/images/ingredient_jaggery_macro_1796249333244.jpg';
  }

  const cached = cardPhotoCache.get(planet.id);
  if (cached) return cached;

  const preset = CROP_PRESETS[planet.id];
  const img = await loadImg(preset.src);

  const w = 640;
  const h = 400;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  // 1. Rich warm natural studio backdrop
  const bgGrad = ctx.createLinearGradient(0, 0, w, h);
  bgGrad.addColorStop(0, preset.bgTop);
  bgGrad.addColorStop(1, preset.bgBottom);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // 2. Soft sunlit studio radial illumination
  const sunGlow = ctx.createRadialGradient(
    w * 0.52,
    h * 0.35,
    24,
    w * 0.52,
    h * 0.42,
    w * 0.62
  );
  sunGlow.addColorStop(0, preset.tintGlow);
  sunGlow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, w, h);

  // 3. Draw cropped photorealistic ingredient zone cleanly into offscreen buffer with soft oval edge melt
  const tmp = document.createElement('canvas');
  tmp.width = w;
  tmp.height = h;
  const tCtx = tmp.getContext('2d')!;
  tCtx.drawImage(
    img,
    preset.sx * img.width,
    preset.sy * img.height,
    preset.sw * img.width,
    preset.sh * img.height,
    0,
    0,
    w,
    h
  );

  // Softly fade extreme outer corners & bottom edge so no orbital ring arc or bottom icon edge leaks in
  tCtx.globalCompositeOperation = 'destination-in';
  const maskGrad = tCtx.createRadialGradient(
    w * 0.5,
    h * 0.44,
    h * 0.25,
    w * 0.5,
    h * 0.46,
    w * 0.58
  );
  maskGrad.addColorStop(0, 'rgba(0,0,0,1)');
  maskGrad.addColorStop(0.68, 'rgba(0,0,0,0.96)');
  maskGrad.addColorStop(1, 'rgba(0,0,0,0.12)');
  tCtx.fillStyle = maskGrad;
  tCtx.fillRect(0, 0, w, h);
  tCtx.globalCompositeOperation = 'source-over';

  ctx.drawImage(tmp, 0, 0);

  // 4. Clean studio bottom shadow shelf blending cleanly into card footer
  const bottomFade = ctx.createLinearGradient(0, h * 0.54, 0, h);
  bottomFade.addColorStop(0, 'rgba(8, 12, 24, 0)');
  bottomFade.addColorStop(0.55, 'rgba(8, 12, 24, 0.52)');
  bottomFade.addColorStop(1, 'rgba(8, 12, 24, 0.94)');
  ctx.fillStyle = bottomFade;
  ctx.fillRect(0, h * 0.54, w, h * 0.46);

  // Extra subtle shadow right under bottom-center seam where small icon may touch bottom crop
  if (preset.coverBottomCenter) {
    const seamSpot = ctx.createRadialGradient(
      w * 0.5,
      h * 0.94,
      8,
      w * 0.5,
      h * 0.94,
      w * 0.24
    );
    seamSpot.addColorStop(0, 'rgba(8, 12, 24, 0.92)');
    seamSpot.addColorStop(1, 'rgba(8, 12, 24, 0)');
    ctx.fillStyle = seamSpot;
    ctx.fillRect(0, h * 0.65, w, h * 0.35);
  }

  const outUrl = canvas.toDataURL('image/jpeg', 0.92);
  cardPhotoCache.set(planet.id, outUrl);
  return outUrl;
}

/**
 * Synchronous initial fallback (always points to real photorealistic image immediately while 16:10 studio crop prepares).
 */
export function getProductCardVisual(planet: PlanetProduct): string {
  if (planet.id === 'jaggery') {
    return '/src/assets/images/ingredient_jaggery_macro_1796249333244.jpg';
  }
  return cardPhotoCache.get(planet.id) ?? USER_COSMIC_PATHS[planet.id];
}

export async function loadAllPhotorealisticCardVisuals(
  planets: PlanetProduct[]
): Promise<Record<string, string>> {
  const entries = await Promise.all(
    planets.map(async (p) => {
      try {
        const url = await loadPhotorealisticCardVisual(p);
        return [p.id, url] as const;
      } catch {
        return [p.id, getProductCardVisual(p)] as const;
      }
    })
  );
  return Object.fromEntries(entries);
}

export function getEarthNetworkBannerDataUrl(): string {
  if (earthBannerCache) return earthBannerCache;

  const canvas = document.createElement('canvas');
  canvas.width = 520;
  canvas.height = 220;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#050C1D';
  ctx.fillRect(0, 0, 520, 220);

  const earthG = ctx.createRadialGradient(260, 230, 40, 260, 230, 220);
  earthG.addColorStop(0, '#1D56A3');
  earthG.addColorStop(0.65, '#0C2858');
  earthG.addColorStop(1, '#050C1D');
  ctx.fillStyle = earthG;
  ctx.beginPath();
  ctx.arc(260, 235, 195, Math.PI, 0);
  ctx.fill();

  ctx.strokeStyle = 'rgba(234, 209, 158, 0.75)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(260, 235, 195, Math.PI * 1.05, Math.PI * 1.95);
  ctx.stroke();

  const arcs = [
    [130, 140, 260, 55, 390, 130],
    [160, 170, 270, 85, 420, 165],
    [110, 180, 220, 95, 320, 145],
  ];
  ctx.strokeStyle = 'rgba(212, 175, 106, 0.7)';
  ctx.lineWidth = 1.5;
  arcs.forEach(([x1, y1, cx, cy, x2, y2]) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.stroke();
    ctx.fillStyle = '#EAD19E';
    ctx.beginPath();
    ctx.arc(x1, y1, 3.5, 0, Math.PI * 2);
    ctx.arc(x2, y2, 3.5, 0, Math.PI * 2);
    ctx.fill();
  });

  earthBannerCache = canvas.toDataURL('image/jpeg', 0.9);
  return earthBannerCache;
}
