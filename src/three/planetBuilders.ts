import * as THREE from 'three';
import { PlanetProduct } from '../data/products';
import { TextureBundle } from './proceduralTextures';

export interface PlanetRig {
  product: PlanetProduct;
  orbitPivot: THREE.Group;
  planetGroup: THREE.Group;
  coreSprite: THREE.Sprite;
  coreSphere: THREE.Mesh;
  glassShell: THREE.Mesh;
  ring3D: THREE.Mesh;
  hitProxy: THREE.Mesh;
  selectionRing: THREE.Mesh;
  pulseRing: THREE.Mesh;
  atmosphereSprite: THREE.Sprite;
  hoverAmount: number;
  orbitAngle: number;
  appearScale: number;
}

function createSelectionRing(
  innerR: number,
  outerR: number,
  colorHex = 0xf2c464
): THREE.Mesh {
  const geo = new THREE.RingGeometry(innerR, outerR, 72);
  const mat = new THREE.MeshBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity: 0.0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = Math.PI / 2;
  return mesh;
}

function createGoldMaterial(roughness = 0.2): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: 0xf2c464,
    metalness: 0.92,
    roughness,
    anisotropy: 0.7,
    clearcoat: 0.5,
    emissive: new THREE.Color(0xb87b1e),
    emissiveIntensity: 0.35,
    envMapIntensity: 1.4,
  });
}

export function buildCentralOrbitPlanet(textures: TextureBundle): {
  group: THREE.Group;
  earthSprite: THREE.Sprite;
  coreMesh: THREE.Mesh;
  innerRing: THREE.Mesh;
  outerRing: THREE.Mesh;
  halo: THREE.Sprite;
} {
  const group = new THREE.Group();

  // Fallback 3D Earth core (hidden once user's Earth emblem PNG hydrates cleanly)
  const coreGeo = new THREE.SphereGeometry(2.38, 48, 48);
  const coreMat = new THREE.MeshPhysicalMaterial({
    map: textures.orbitMap,
    bumpMap: textures.orbitBump,
    bumpScale: 0.03,
    roughness: 0.4,
    metalness: 0.12,
    clearcoat: 0.55,
    emissive: new THREE.Color(0x0c2248),
    emissiveIntensity: 0.45,
    depthWrite: false,
    transparent: true,
    opacity: 0.9,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  group.add(coreMesh);

  // Subtle Azure Atmospheric Rim Shell around Earth
  const atmoShell = new THREE.Mesh(
    new THREE.SphereGeometry(2.6, 40, 40),
    new THREE.MeshBasicMaterial({
      color: 0x4b96ff,
      transparent: true,
      opacity: 0.14,
      side: THREE.BackSide,
      depthWrite: false,
    })
  );
  group.add(atmoShell);

  // Inner Luminous Golden Energy Ring
  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(3.48, 0.042, 18, 112),
    new THREE.MeshPhysicalMaterial({
      color: 0xf4c86c,
      metalness: 0.88,
      roughness: 0.16,
      emissive: new THREE.Color(0xd99e32),
      emissiveIntensity: 0.78,
      depthWrite: false,
      transparent: true,
      opacity: 0.85,
    })
  );
  innerRing.rotation.set(Math.PI * 0.43, 0.24, -0.16);
  group.add(innerRing);

  // Outer Sweeping Golden Saturn Ring
  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(4.25, 0.034, 18, 128),
    createGoldMaterial(0.18)
  );
  outerRing.rotation.set(Math.PI * 0.43, 0.24, -0.16);
  group.add(outerRing);

  // Tiny gold sparkle moons orbiting outer ring
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const stud = new THREE.Mesh(
      new THREE.SphereGeometry(0.072, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xffe4a0 })
    );
    stud.position.set(Math.cos(a) * 4.25, Math.sin(a) * 4.25, 0);
    outerRing.add(stud);
  }

  // Primary Masked Earth + Orbit® Natural Foods Emblem Sprite
  const earthSpriteMat = new THREE.SpriteMaterial({
    map: textures.orbitEmblemSprite,
    transparent: true,
    depthWrite: false,
    depthTest: true,
  });
  const earthSprite = new THREE.Sprite(earthSpriteMat);
  earthSprite.scale.set(6.4, 3.2, 1);
  group.add(earthSprite);

  // Warm champagne & azure coronal halo
  const haloMat = new THREE.SpriteMaterial({
    map: textures.glowSprite,
    color: 0xf2c464,
    transparent: true,
    opacity: 0.48,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const halo = new THREE.Sprite(haloMat);
  halo.scale.set(11.6, 11.6, 1);
  group.add(halo);

  return { group, earthSprite, coreMesh, innerRing, outerRing, halo };
}

function getFallbackTextureForProduct(
  id: PlanetProduct['id'],
  textures: TextureBundle
): THREE.CanvasTexture {
  switch (id) {
    case 'jaggery':
      return textures.jaggeryMap;
    case 'moringa':
      return textures.moringaMap;
    case 'rice':
      return textures.riceMap;
    case 'corn':
      return textures.cornMap;
    case 'onion':
      return textures.onionMap;
    case 'garlic':
      return textures.garlicMap;
    case 'makhana':
      return textures.makhanaMap;
    case 'ghee':
      return textures.gheeMap;
  }
}

export function buildProductPlanet(
  product: PlanetProduct,
  textures: TextureBundle
): PlanetRig {
  const orbitPivot = new THREE.Group();
  orbitPivot.rotation.z = product.orbitTilt;

  const planetGroup = new THREE.Group();
  planetGroup.position.set(
    Math.cos(product.initialAngle) * product.orbitRadius,
    0,
    Math.sin(product.initialAngle) * product.orbitRadius
  );
  orbitPivot.add(planetGroup);

  const baseRadius = 1.15 * product.planetScale;
  const fallbackTex = getFallbackTextureForProduct(product.id, textures);

  // 1. Temporary procedural fallback sphere (depthWrite: false so it NEVER occludes coreSprite!)
  const coreSphere = new THREE.Mesh(
    new THREE.SphereGeometry(baseRadius * 0.92, 32, 32),
    new THREE.MeshStandardMaterial({
      map: fallbackTex,
      roughness: 0.4,
      metalness: 0.08,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    })
  );
  planetGroup.add(coreSphere);

  // 2. High-res Planet Orb Sprite displaying the user's actual circular-masked planet artwork
  const coreSpriteMat = new THREE.SpriteMaterial({
    map: fallbackTex,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    depthTest: true,
  });
  const coreSprite = new THREE.Sprite(coreSpriteMat);
  coreSprite.scale.set(baseRadius * 2.7, baseRadius * 2.7, 1);
  planetGroup.add(coreSprite);

  // 3. Ultra-subtle 3D Glass Fresnel Rim Shell (never blocks sprite!)
  const glassShell = new THREE.Mesh(
    new THREE.SphereGeometry(baseRadius * 1.08, 32, 32),
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(product.atmosphereColor),
      roughness: 0.08,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      transparent: true,
      opacity: 0.07,
      depthWrite: false,
      envMapIntensity: 1.35,
    })
  );
  planetGroup.add(glassShell);

  // 4. Sweeping Tilted 3D Golden Orbital Torus Ring around each planet
  const ring3D = new THREE.Mesh(
    new THREE.TorusGeometry(baseRadius * 1.32, 0.022, 12, 84),
    new THREE.MeshBasicMaterial({
      color: 0xf4c86c,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
    })
  );
  ring3D.rotation.set(Math.PI * 0.44, 0.28, -0.22);
  planetGroup.add(ring3D);

  // 5. Interactive Clickable Reticle & Pulse Ring (lights up unmistakably on hover)
  const selectionRing = createSelectionRing(
    baseRadius * 1.38,
    baseRadius * 1.48,
    0xf5cf76
  );
  planetGroup.add(selectionRing);

  const pulseRing = createSelectionRing(
    baseRadius * 1.56,
    baseRadius * 1.62,
    0xffffff
  );
  planetGroup.add(pulseRing);

  // 6. Atmospheric Radial Glow Sprite
  const atmosphereMat = new THREE.SpriteMaterial({
    map: textures.glowSprite,
    color: new THREE.Color(product.atmosphereColor),
    transparent: true,
    opacity: 0.34,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const atmosphereSprite = new THREE.Sprite(atmosphereMat);
  atmosphereSprite.scale.set(baseRadius * 3.6, baseRadius * 3.6, 1);
  planetGroup.add(atmosphereSprite);

  // 7. Planet-level hit proxy (layer 1)
  const hitProxy = new THREE.Mesh(
    new THREE.SphereGeometry(baseRadius * 1.44, 16, 16),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitProxy.layers.set(1);
  hitProxy.userData = { planetId: product.id };
  planetGroup.add(hitProxy);

  return {
    product,
    orbitPivot,
    planetGroup,
    coreSprite,
    coreSphere,
    glassShell,
    ring3D,
    hitProxy,
    selectionRing,
    pulseRing,
    atmosphereSprite,
    hoverAmount: 0,
    orbitAngle: product.initialAngle,
    appearScale: 0.001,
  };
}
