import * as THREE from 'three';

function createCanvas(w = 512, h = 512): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  isColor: boolean,
  maxAnisotropy = 4
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function seededNoise(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export interface TextureBundle {
  orbitMap: THREE.CanvasTexture;
  orbitBump: THREE.CanvasTexture;
  orbitEmblemSprite: THREE.CanvasTexture;
  jaggeryMap: THREE.CanvasTexture;
  jaggeryBump: THREE.CanvasTexture;
  moringaMap: THREE.CanvasTexture;
  moringaBump: THREE.CanvasTexture;
  riceMap: THREE.CanvasTexture;
  riceBump: THREE.CanvasTexture;
  cornMap: THREE.CanvasTexture;
  cornBump: THREE.CanvasTexture;
  onionMap: THREE.CanvasTexture;
  onionBump: THREE.CanvasTexture;
  garlicMap: THREE.CanvasTexture;
  garlicBump: THREE.CanvasTexture;
  makhanaMap: THREE.CanvasTexture;
  makhanaBump: THREE.CanvasTexture;
  gheeMap: THREE.CanvasTexture;
  gheeBump: THREE.CanvasTexture;
  earthHorizonMap: THREE.CanvasTexture;
  spiralGalaxySprite: THREE.CanvasTexture;
  glowSprite: THREE.CanvasTexture;
  nebulaSprite: THREE.CanvasTexture;
  disposeAll: () => void;
}

export function createProceduralTextures(maxAnisotropy = 4): TextureBundle {
  const created: THREE.Texture[] = [];
  const track = <T extends THREE.Texture>(t: T): T => {
    created.push(t);
    return t;
  };

  // 1. Central Earth Planet Map (Deep Sapphire Oceans + Emerald/Gold Continents + Clouds + Golden City Network)
  const [orbitC, orbitCtx] = createCanvas(1024, 512);
  const oceanGrad = orbitCtx.createLinearGradient(0, 0, 0, 512);
  oceanGrad.addColorStop(0, '#10346E');
  oceanGrad.addColorStop(0.5, '#0B2452');
  oceanGrad.addColorStop(1, '#071738');
  orbitCtx.fillStyle = oceanGrad;
  orbitCtx.fillRect(0, 0, 1024, 512);

  const rEarth = seededNoise(999);
  // Stylized lush continental masses
  const continents = [
    [240, 210, 95, 70],
    [320, 320, 70, 95],
    [540, 185, 130, 82],
    [590, 290, 85, 92],
    [740, 220, 110, 78],
    [820, 355, 65, 45],
  ];
  continents.forEach(([cx, cy, rx, ry]) => {
    const cg = orbitCtx.createRadialGradient(cx, cy, 10, cx, cy, rx);
    cg.addColorStop(0, '#367A45');
    cg.addColorStop(0.55, '#598A42');
    cg.addColorStop(0.82, '#A68846');
    cg.addColorStop(1, 'rgba(11, 36, 82, 0)');
    orbitCtx.fillStyle = cg;
    orbitCtx.beginPath();
    orbitCtx.ellipse(cx, cy, rx, ry, 0.25, 0, Math.PI * 2);
    orbitCtx.fill();
  });

  // Golden night city lights / trade network dots
  for (let i = 0; i < 240; i++) {
    const x = rEarth() * 1024;
    const y = 70 + rEarth() * 370;
    orbitCtx.fillStyle =
      rEarth() > 0.4 ? 'rgba(255, 220, 130, 0.72)' : 'rgba(234, 209, 158, 0.4)';
    orbitCtx.beginPath();
    orbitCtx.arc(x, y, 1 + rEarth() * 1.8, 0, Math.PI * 2);
    orbitCtx.fill();
  }

  // Wispy white atmospheric cloud swirls
  for (let i = 0; i < 95; i++) {
    const x = rEarth() * 1024;
    const y = rEarth() * 512;
    orbitCtx.fillStyle = 'rgba(240, 248, 255, 0.14)';
    orbitCtx.beginPath();
    orbitCtx.ellipse(
      x,
      y,
      25 + rEarth() * 70,
      6 + rEarth() * 16,
      rEarth() * 0.4 - 0.2,
      0,
      Math.PI * 2
    );
    orbitCtx.fill();
  }

  const [orbitBC, orbitBCtx] = createCanvas(512, 256);
  orbitBCtx.fillStyle = '#787878';
  orbitBCtx.fillRect(0, 0, 512, 256);
  continents.forEach(([cx, cy, rx, ry]) => {
    orbitBCtx.fillStyle = '#bababa';
    orbitBCtx.beginPath();
    orbitBCtx.ellipse(cx / 2, cy / 2, rx / 2, ry / 2, 0.25, 0, Math.PI * 2);
    orbitBCtx.fill();
  });

  // 1b. Crisp Orbit® NATURAL FOODS Floating Emblem Sprite
  const [embC, embCtx] = createCanvas(512, 256);
  embCtx.clearRect(0, 0, 512, 256);
  // Subtle dark radial vignette behind logo for contrast over Earth
  const vig = embCtx.createRadialGradient(256, 128, 20, 256, 128, 200);
  vig.addColorStop(0, 'rgba(5, 10, 26, 0.65)');
  vig.addColorStop(1, 'rgba(5, 10, 26, 0)');
  embCtx.fillStyle = vig;
  embCtx.fillRect(0, 0, 512, 256);

  // Golden arc swoosh above "Orbit"
  embCtx.strokeStyle = '#EAD19E';
  embCtx.lineWidth = 6;
  embCtx.lineCap = 'round';
  embCtx.beginPath();
  embCtx.arc(260, 125, 112, Math.PI * 1.18, Math.PI * 1.72);
  embCtx.stroke();

  embCtx.fillStyle = '#FFFFFF';
  embCtx.font = 'italic 700 84px "Plus Jakarta Sans", Arial, sans-serif';
  embCtx.textAlign = 'center';
  embCtx.textBaseline = 'middle';
  embCtx.fillText('Orbit', 250, 122);

  embCtx.font = '600 18px "Plus Jakarta Sans", Arial, sans-serif';
  embCtx.fillStyle = '#EAD19E';
  embCtx.fillText('®', 356, 94);

  embCtx.fillStyle = '#F5F2EB';
  embCtx.font = '600 20px "Plus Jakarta Sans", Arial, sans-serif';
  embCtx.fillText('N A T U R A L   F O O D S', 256, 178);

  const orbitEmblemSprite = track(new THREE.CanvasTexture(embC));
  orbitEmblemSprite.colorSpace = THREE.SRGBColorSpace;

  // 2. Jaggery crystalline texture
  const [jagC, jagCtx] = createCanvas(512, 512);
  const [jagBC, jagBCtx] = createCanvas(512, 512);
  const rJag = seededNoise(101);
  jagCtx.fillStyle = '#B86E1D';
  jagCtx.fillRect(0, 0, 512, 512);
  jagBCtx.fillStyle = '#707070';
  jagBCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2400; i++) {
    const x = rJag() * 512;
    const y = rJag() * 512;
    const s = 3 + rJag() * 14;
    const shade = rJag();
    jagCtx.fillStyle =
      shade > 0.65
        ? 'rgba(245, 194, 96, 0.55)'
        : shade > 0.3
          ? 'rgba(196, 121, 34, 0.55)'
          : 'rgba(130, 68, 12, 0.5)';
    jagCtx.fillRect(x, y, s, s * (0.6 + rJag() * 0.6));
    const bVal = Math.floor(80 + shade * 160);
    jagBCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
    jagBCtx.fillRect(x, y, s, s);
  }

  // 3. Moringa botanical emerald texture
  const [morC, morCtx] = createCanvas(512, 512);
  const [morBC, morBCtx] = createCanvas(512, 512);
  const rMor = seededNoise(202);
  morCtx.fillStyle = '#185E40';
  morCtx.fillRect(0, 0, 512, 512);
  morBCtx.fillStyle = '#606060';
  morBCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1800; i++) {
    const x = rMor() * 512;
    const y = rMor() * 512;
    const rad = 2 + rMor() * 11;
    morCtx.fillStyle =
      rMor() > 0.5 ? 'rgba(65, 155, 108, 0.45)' : 'rgba(15, 70, 45, 0.55)';
    morCtx.beginPath();
    morCtx.ellipse(x, y, rad, rad * 0.55, rMor() * Math.PI, 0, Math.PI * 2);
    morCtx.fill();
    const bv = Math.floor(90 + rMor() * 140);
    morBCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
    morBCtx.beginPath();
    morBCtx.arc(x, y, rad * 0.6, 0, Math.PI * 2);
    morBCtx.fill();
  }

  // 4. Rice pearl-white & gold grain texture
  const [riceC, riceCtx] = createCanvas(512, 512);
  const [riceBC, riceBCtx] = createCanvas(512, 512);
  const rRice = seededNoise(303);
  riceCtx.fillStyle = '#E6DEC9';
  riceCtx.fillRect(0, 0, 512, 512);
  riceBCtx.fillStyle = '#656565';
  riceBCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1600; i++) {
    const x = rRice() * 512;
    const y = rRice() * 512;
    const rot = rRice() * Math.PI;
    riceCtx.fillStyle =
      rRice() > 0.78
        ? 'rgba(218, 185, 118, 0.65)'
        : 'rgba(250, 247, 238, 0.8)';
    riceCtx.beginPath();
    riceCtx.ellipse(x, y, 8, 3, rot, 0, Math.PI * 2);
    riceCtx.fill();
    riceBCtx.fillStyle = '#dedede';
    riceBCtx.beginPath();
    riceBCtx.ellipse(x, y, 7.5, 2.8, rot, 0, Math.PI * 2);
    riceBCtx.fill();
  }

  // 5. Corn golden kernel grid texture
  const [cornC, cornCtx] = createCanvas(512, 512);
  const [cornBC, cornBCtx] = createCanvas(512, 512);
  const rCorn = seededNoise(404);
  cornCtx.fillStyle = '#C98A15';
  cornCtx.fillRect(0, 0, 512, 512);
  cornBCtx.fillStyle = '#404040';
  cornBCtx.fillRect(0, 0, 512, 512);
  const step = 20;
  for (let y = 10; y < 512; y += step) {
    for (let x = 10; x < 512; x += step) {
      const jitterX = (rCorn() - 0.5) * 3;
      const jitterY = (rCorn() - 0.5) * 3;
      const g = cornCtx.createRadialGradient(
        x + jitterX - 2,
        y + jitterY - 2,
        1,
        x + jitterX,
        y + jitterY,
        9
      );
      g.addColorStop(0, '#FFE47A');
      g.addColorStop(0.6, '#E8AA24');
      g.addColorStop(1, '#9E670A');
      cornCtx.fillStyle = g;
      cornCtx.beginPath();
      cornCtx.ellipse(x + jitterX, y + jitterY, 8.5, 7.5, 0, 0, Math.PI * 2);
      cornCtx.fill();

      const bg = cornBCtx.createRadialGradient(x, y, 1, x, y, 9);
      bg.addColorStop(0, '#ffffff');
      bg.addColorStop(1, '#303030');
      cornBCtx.fillStyle = bg;
      cornBCtx.beginPath();
      cornBCtx.arc(x, y, 8.5, 0, Math.PI * 2);
      cornBCtx.fill();
    }
  }

  // 6. Dehydrated Onion layered purple & rose-gold papery texture
  const [oniC, oniCtx] = createCanvas(512, 512);
  const [oniBC, oniBCtx] = createCanvas(512, 512);
  const rOni = seededNoise(505);
  const oniGrad = oniCtx.createLinearGradient(0, 0, 512, 512);
  oniGrad.addColorStop(0, '#5E2747');
  oniGrad.addColorStop(0.5, '#8A4468');
  oniGrad.addColorStop(1, '#C47D88');
  oniCtx.fillStyle = oniGrad;
  oniCtx.fillRect(0, 0, 512, 512);
  oniBCtx.fillStyle = '#787878';
  oniBCtx.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 12) {
    oniCtx.strokeStyle =
      rOni() > 0.45 ? 'rgba(232, 185, 190, 0.36)' : 'rgba(65, 22, 48, 0.42)';
    oniCtx.lineWidth = 2 + rOni() * 3;
    oniCtx.beginPath();
    oniCtx.moveTo(x, 0);
    oniCtx.bezierCurveTo(x + 18, 170, x - 18, 340, x, 512);
    oniCtx.stroke();

    oniBCtx.strokeStyle = rOni() > 0.5 ? '#c0c0c0' : '#4a4a4a';
    oniBCtx.lineWidth = 2;
    oniBCtx.beginPath();
    oniBCtx.moveTo(x, 0);
    oniBCtx.bezierCurveTo(x + 18, 170, x - 18, 340, x, 512);
    oniBCtx.stroke();
  }

  // 7. Dehydrated Garlic ivory & champagne-gold fibrous texture
  const [garC, garCtx] = createCanvas(512, 512);
  const [garBC, garBCtx] = createCanvas(512, 512);
  const rGar = seededNoise(606);
  garCtx.fillStyle = '#EFE6D2';
  garCtx.fillRect(0, 0, 512, 512);
  garBCtx.fillStyle = '#888888';
  garBCtx.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 8) {
    garCtx.strokeStyle =
      rGar() > 0.65 ? 'rgba(202, 168, 108, 0.45)' : 'rgba(255, 252, 245, 0.7)';
    garCtx.lineWidth = 1.5 + rGar() * 2;
    garCtx.beginPath();
    garCtx.moveTo(x, 0);
    garCtx.lineTo(x + (rGar() - 0.5) * 10, 512);
    garCtx.stroke();
    garBCtx.strokeStyle = rGar() > 0.5 ? '#b8b8b8' : '#656565';
    garBCtx.beginPath();
    garBCtx.moveTo(x, 0);
    garBCtx.lineTo(x, 512);
    garBCtx.stroke();
  }

  // 8. Makhana pearl-white & wetland emerald texture
  const [makC, makCtx] = createCanvas(512, 512);
  const [makBC, makBCtx] = createCanvas(512, 512);
  const rMak = seededNoise(707);
  makCtx.fillStyle = '#EDE8DA';
  makCtx.fillRect(0, 0, 512, 512);
  makBCtx.fillStyle = '#909090';
  makBCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 650; i++) {
    const x = rMak() * 512;
    const y = rMak() * 512;
    const rad = 4 + rMak() * 14;
    makCtx.fillStyle =
      rMak() > 0.84
        ? 'rgba(38, 120, 86, 0.42)'
        : rMak() > 0.62
          ? 'rgba(176, 134, 86, 0.32)'
          : 'rgba(252, 249, 242, 0.7)';
    makCtx.beginPath();
    makCtx.arc(x, y, rad, 0, Math.PI * 2);
    makCtx.fill();

    const bv = Math.floor(110 + rMak() * 120);
    makBCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
    makBCtx.beginPath();
    makBCtx.arc(x, y, rad * 0.85, 0, Math.PI * 2);
    makBCtx.fill();
  }

  // 9. Desi Cow Ghee luminous liquid gold texture
  const [gheC, gheCtx] = createCanvas(512, 512);
  const [gheBC, gheBCtx] = createCanvas(512, 512);
  const rGhe = seededNoise(808);
  const gheGrad = gheCtx.createRadialGradient(256, 256, 20, 256, 256, 360);
  gheGrad.addColorStop(0, '#FFE074');
  gheGrad.addColorStop(0.55, '#E9A722');
  gheGrad.addColorStop(1, '#B8720C');
  gheCtx.fillStyle = gheGrad;
  gheCtx.fillRect(0, 0, 512, 512);
  gheBCtx.fillStyle = '#808080';
  gheBCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) {
    const x = rGhe() * 512;
    const y = rGhe() * 512;
    const r = 2 + rGhe() * 6;
    gheCtx.fillStyle = 'rgba(255, 240, 175, 0.35)';
    gheCtx.beginPath();
    gheCtx.arc(x, y, r, 0, Math.PI * 2);
    gheCtx.fill();
    gheBCtx.fillStyle = 'rgba(200,200,200,0.4)';
    gheBCtx.beginPath();
    gheBCtx.arc(x, y, r, 0, Math.PI * 2);
    gheBCtx.fill();
  }

  // 10. Sunlit Green Agricultural Earth Horizon Texture
  const [earthC, earthCtx] = createCanvas(1024, 512);
  const eg = earthCtx.createLinearGradient(0, 0, 0, 512);
  eg.addColorStop(0, '#1B4B75');
  eg.addColorStop(0.18, '#2C6A48');
  eg.addColorStop(0.45, '#417B36');
  eg.addColorStop(0.75, '#193C28');
  eg.addColorStop(1, '#081726');
  earthCtx.fillStyle = eg;
  earthCtx.fillRect(0, 0, 1024, 512);
  const rFarm = seededNoise(1212);
  for (let i = 0; i < 240; i++) {
    earthCtx.fillStyle =
      rFarm() > 0.5 ? 'rgba(130, 185, 70, 0.25)' : 'rgba(234, 198, 105, 0.14)';
    earthCtx.fillRect(
      rFarm() * 1024,
      rFarm() * 340,
      28 + rFarm() * 72,
      10 + rFarm() * 24
    );
  }

  // 11. Spiral Galaxy Sprite Texture (upper-right sky)
  const [galC, galCtx] = createCanvas(512, 512);
  galCtx.clearRect(0, 0, 512, 512);
  const gCore = galCtx.createRadialGradient(256, 256, 4, 256, 256, 220);
  gCore.addColorStop(0, 'rgba(255, 245, 220, 0.95)');
  gCore.addColorStop(0.18, 'rgba(240, 190, 120, 0.65)');
  gCore.addColorStop(0.48, 'rgba(92, 130, 220, 0.28)');
  gCore.addColorStop(1, 'rgba(5, 8, 20, 0)');
  galCtx.fillStyle = gCore;
  galCtx.fillRect(0, 0, 512, 512);

  const rGal = seededNoise(4242);
  for (let arm = 0; arm < 2; arm++) {
    for (let p = 0; p < 340; p++) {
      const t = p / 340;
      const angle = t * Math.PI * 3.4 + arm * Math.PI;
      const rad = 14 + t * 185 + (rGal() - 0.5) * 28;
      const px = 256 + Math.cos(angle) * rad;
      const py = 256 + Math.sin(angle) * rad * 0.58;
      galCtx.fillStyle =
        rGal() > 0.45
          ? `rgba(210, 225, 255, ${0.42 * (1 - t)})`
          : `rgba(245, 210, 150, ${0.46 * (1 - t)})`;
      galCtx.beginPath();
      galCtx.arc(px, py, 1 + rGal() * 2.5, 0, Math.PI * 2);
      galCtx.fill();
    }
  }
  const spiralGalaxySprite = track(new THREE.CanvasTexture(galC));
  spiralGalaxySprite.colorSpace = THREE.SRGBColorSpace;

  // 12. Radial Glow Sprite
  const [glowC, glowCtx] = createCanvas(256, 256);
  const gg = glowCtx.createRadialGradient(128, 128, 2, 128, 128, 128);
  gg.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gg.addColorStop(0.25, 'rgba(255, 242, 210, 0.55)');
  gg.addColorStop(0.6, 'rgba(212, 175, 106, 0.14)');
  gg.addColorStop(1, 'rgba(0, 0, 0, 0)');
  glowCtx.fillStyle = gg;
  glowCtx.fillRect(0, 0, 256, 256);

  // 13. Subtle Nebula Cloud Sprite
  const [nebC, nebCtx] = createCanvas(256, 256);
  const ng = nebCtx.createRadialGradient(128, 128, 8, 128, 128, 128);
  ng.addColorStop(0, 'rgba(32, 68, 130, 0.28)');
  ng.addColorStop(0.5, 'rgba(20, 48, 82, 0.12)');
  ng.addColorStop(1, 'rgba(0, 0, 0, 0)');
  nebCtx.fillStyle = ng;
  nebCtx.fillRect(0, 0, 256, 256);

  const glowTex = track(new THREE.CanvasTexture(glowC));
  glowTex.colorSpace = THREE.SRGBColorSpace;
  const nebTex = track(new THREE.CanvasTexture(nebC));
  nebTex.colorSpace = THREE.SRGBColorSpace;

  return {
    orbitMap: track(finalizeTexture(orbitC, true, maxAnisotropy)),
    orbitBump: track(finalizeTexture(orbitBC, false, maxAnisotropy)),
    orbitEmblemSprite,
    jaggeryMap: track(finalizeTexture(jagC, true, maxAnisotropy)),
    jaggeryBump: track(finalizeTexture(jagBC, false, maxAnisotropy)),
    moringaMap: track(finalizeTexture(morC, true, maxAnisotropy)),
    moringaBump: track(finalizeTexture(morBC, false, maxAnisotropy)),
    riceMap: track(finalizeTexture(riceC, true, maxAnisotropy)),
    riceBump: track(finalizeTexture(riceBC, false, maxAnisotropy)),
    cornMap: track(finalizeTexture(cornC, true, maxAnisotropy)),
    cornBump: track(finalizeTexture(cornBC, false, maxAnisotropy)),
    onionMap: track(finalizeTexture(oniC, true, maxAnisotropy)),
    onionBump: track(finalizeTexture(oniBC, false, maxAnisotropy)),
    garlicMap: track(finalizeTexture(garC, true, maxAnisotropy)),
    garlicBump: track(finalizeTexture(garBC, false, maxAnisotropy)),
    makhanaMap: track(finalizeTexture(makC, true, maxAnisotropy)),
    makhanaBump: track(finalizeTexture(makBC, false, maxAnisotropy)),
    gheeMap: track(finalizeTexture(gheC, true, maxAnisotropy)),
    gheeBump: track(finalizeTexture(gheBC, false, maxAnisotropy)),
    earthHorizonMap: track(finalizeTexture(earthC, true, maxAnisotropy)),
    spiralGalaxySprite,
    glowSprite: glowTex,
    nebulaSprite: nebTex,
    disposeAll: () => {
      created.forEach((t) => t.dispose());
    },
  };
}
