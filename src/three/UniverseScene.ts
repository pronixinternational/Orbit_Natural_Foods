import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { PLANET_PRODUCTS, PlanetProduct } from '../data/products';
import {
  canvasToThreeTexture,
  loadProcessedCosmicAssets,
} from '../utils/cosmicAssets';
import { playHoverChime, playPlanetClickChime } from '../utils/uiAudio';
import { createProceduralTextures, TextureBundle } from './proceduralTextures';
import {
  buildCentralOrbitPlanet,
  buildProductPlanet,
  PlanetRig,
} from './planetBuilders';

export interface ProjectedPlanetHint {
  planetId: PlanetProduct['id'];
  name: string;
  cardSubtitle: string;
  variantCount: number;
  x: number;
  y: number;
}

export interface UniverseCallbacks {
  onSelectPlanet: (planetId: PlanetProduct['id']) => void;
  onHoverChange: (hint: ProjectedPlanetHint | null) => void;
  onContextLost: () => void;
}

const _vec3 = new THREE.Vector3();
const _targetWorldPos = new THREE.Vector3();
const _desiredCamPos = new THREE.Vector3();
const _desiredTarget = new THREE.Vector3();
const _camOffset = new THREE.Vector3();
const _worldPosTmp = new THREE.Vector3();

// Desktop camera balanced so Central Earth + all 8 revolving planets sit cleanly to the right of the left hero column
const DEFAULT_CAMERA_POS = new THREE.Vector3(-4.2, 9.6, 30.2);
const DEFAULT_TARGET = new THREE.Vector3(-3.6, -0.35, 0);
const MOBILE_CAMERA_POS = new THREE.Vector3(0, 15.2, 39.5);
const MOBILE_TARGET = new THREE.Vector3(0, -0.2, 0);

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export class UniverseEngine {
  private container: HTMLElement;
  private callbacks: UniverseCallbacks;
  private isSoftwareGl: boolean;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private controls: OrbitControls;
  private textures: TextureBundle;
  private extraTextures: THREE.Texture[] = [];
  private clock = new THREE.Clock();

  private centralPlanet: ReturnType<typeof buildCentralOrbitPlanet>;
  private planetRigs: PlanetRig[] = [];
  private dustInstanced!: THREE.InstancedMesh;
  private galaxySprite!: THREE.Sprite;
  private horizonPlane?: THREE.Mesh;

  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2(-99, -99);
  private pointerDownPos = { x: 0, y: 0 };
  private lastRaycastMs = 0;

  private hoveredPlanetId: PlanetProduct['id'] | null = null;
  private highlightedPlanetId: PlanetProduct['id'] | null = null;

  private isCameraTransitioning = false;
  private transitionMode: 'universe' | 'explore' | 'planet' = 'universe';
  private frameId = 0;
  private disposed = false;
  private elapsedEntrance = 0;
  private lastLabelEmitMs = 0;

  private onPointerMoveBound: (e: PointerEvent) => void;
  private onPointerDownBound: (e: PointerEvent) => void;
  private onPointerUpBound: (e: PointerEvent) => void;
  private onResizeBound: () => void;
  private onContextLostBound: (e: Event) => void;

  constructor(container: HTMLElement, callbacks: UniverseCallbacks) {
    this.container = container;
    this.callbacks = callbacks;
    this.isSoftwareGl = detectSoftwareWebGL();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.16;
    this.renderer.setPixelRatio(
      this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    this.renderer.setSize(width, height);
    this.renderer.setClearColor(0x040817, 1);

    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x040817);
    this.scene.fog = new THREE.FogExp2(0x040817, 0.0055);

    const isDesktop = width >= 1024;
    this.camera = new THREE.PerspectiveCamera(
      isDesktop ? 44 : 49,
      width / height,
      0.1,
      320
    );
    this.camera.position.copy(isDesktop ? DEFAULT_CAMERA_POS : MOBILE_CAMERA_POS);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.target.copy(isDesktop ? DEFAULT_TARGET : MOBILE_TARGET);
    this.controls.enableDamping = !this.isSoftwareGl;
    this.controls.dampingFactor = 0.055;
    this.controls.enablePan = false;
    this.controls.enableZoom = false; // Allow vertical page scrolling seamlessly; zoom via compact +/- controls
    this.controls.minDistance = 7.5;
    this.controls.maxDistance = 48;
    this.controls.minPolarAngle = 0.16;
    this.controls.maxPolarAngle = Math.PI * 0.56;
    this.controls.rotateSpeed = 0.72;
    this.controls.zoomSpeed = 0.9;

    this.controls.addEventListener('start', () => {
      this.isCameraTransitioning = false;
    });

    const pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmremGenerator.fromScene(
      new RoomEnvironment(),
      0.04
    ).texture;
    pmremGenerator.dispose();

    const maxAniso = this.renderer.capabilities.getMaxAnisotropy();
    this.textures = createProceduralTextures(maxAniso);

    this.setupLighting();
    this.setupCosmicBackdrop();

    // Central ORBIT Natural Foods Earth Emblem
    this.centralPlanet = buildCentralOrbitPlanet(this.textures);
    this.centralPlanet.group.scale.setScalar(0.01);
    this.scene.add(this.centralPlanet.group);

    // Build all 8 Revolving Product Planets + Glowing Golden Orbits
    this.setupSolarSystem();

    // Load and attach masked PNG category images, Earth emblem, galaxy, and horizon
    this.hydrateUserCosmicTextures(maxAniso);

    if (!this.isSoftwareGl) {
      this.renderer.compile(this.scene, this.camera);
    }

    this.onPointerMoveBound = this.handlePointerMove.bind(this);
    this.onPointerDownBound = this.handlePointerDown.bind(this);
    this.onPointerUpBound = this.handlePointerUp.bind(this);
    this.onResizeBound = this.handleResize.bind(this);
    this.onContextLostBound = (e: Event) => {
      e.preventDefault();
      this.callbacks.onContextLost();
    };

    const dom = this.renderer.domElement;
    dom.addEventListener('pointermove', this.onPointerMoveBound);
    dom.addEventListener('pointerdown', this.onPointerDownBound);
    dom.addEventListener('pointerup', this.onPointerUpBound);
    dom.addEventListener('webglcontextlost', this.onContextLostBound);
    window.addEventListener('resize', this.onResizeBound);

    this.tick();
  }

  private hydrateUserCosmicTextures(maxAniso: number): void {
    loadProcessedCosmicAssets()
      .then((assets) => {
        if (this.disposed) return;

        // 1. Central Earth + Orbit® Natural Foods + Golden Rings
        const earthTex = canvasToThreeTexture(assets.earthOrbCanvas, maxAniso);
        this.extraTextures.push(earthTex);
        const eMat = this.centralPlanet.earthSprite.material;
        eMat.map = earthTex;
        eMat.needsUpdate = true;
        this.centralPlanet.earthSprite.scale.set(9.4, 9.4, 1);
        this.centralPlanet.coreMesh.visible = false;

        // 2. Upper-right Spiral Galaxy
        const galTex = canvasToThreeTexture(assets.galaxyCanvas, maxAniso);
        this.extraTextures.push(galTex);
        const galMat = this.galaxySprite.material as THREE.SpriteMaterial;
        galMat.map = galTex;
        galMat.needsUpdate = true;

        // 3. Smooth Bottom Agricultural Earth Horizon
        const horTex = canvasToThreeTexture(assets.horizonCanvas, maxAniso);
        this.extraTextures.push(horTex);
        if (this.horizonPlane) {
          const hMat = this.horizonPlane.material as THREE.MeshBasicMaterial;
          hMat.map = horTex;
          hMat.opacity = 0.96;
          hMat.needsUpdate = true;
        }

        // 4. All 8 Product Planet Orbs: show crisp user PNG artwork cleanly with zero blocking sphere!
        this.planetRigs.forEach((rig) => {
          const pCanvas = assets.planetCanvases[rig.product.id];
          if (!pCanvas) return;
          const tex = canvasToThreeTexture(pCanvas, maxAniso);
          this.extraTextures.push(tex);
          const sMat = rig.coreSprite.material as THREE.SpriteMaterial;
          sMat.map = tex;
          sMat.opacity = 1.0;
          sMat.needsUpdate = true;

          // Hide procedural fallback sphere completely so 100% of the crisp category orb shows!
          rig.coreSphere.visible = false;
        });
      })
      .catch(() => {
        // Fallback procedural spheres remain visible if asset load fails
      });
  }

  private setupLighting(): void {
    const hemi = new THREE.HemisphereLight(0x88a8e6, 0x0c1224, 0.85);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
    keyLight.position.set(16, 24, 22);
    this.scene.add(keyLight);

    const centerLight = new THREE.PointLight(0xffd78a, 3.6, 55, 1.25);
    centerLight.position.set(0, 1.0, 0);
    this.scene.add(centerLight);

    const rimLight = new THREE.DirectionalLight(0x5b86d6, 1.05);
    rimLight.position.set(-22, -8, -28);
    this.scene.add(rimLight);

    if (!this.isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0xffe9be, 2.2, 14, 6);
      softbox.position.set(-10, 14, 16);
      softbox.lookAt(0, 0, 0);
      this.scene.add(softbox);
    }
  }

  private setupCosmicBackdrop(): void {
    // 1. Instanced Starfield
    const starCount = 950;
    const starGeo = new THREE.OctahedronGeometry(0.11, 0);
    const starMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const stars = new THREE.InstancedMesh(starGeo, starMat, starCount);
    const dummy = new THREE.Object3D();
    const starPalette = [
      new THREE.Color(0xffffff),
      new THREE.Color(0xf2c464),
      new THREE.Color(0x98bcff),
      new THREE.Color(0xdbe8ff),
    ];

    for (let i = 0; i < starCount; i++) {
      const r = 64 + ((i * 53) % 115);
      const phi = Math.acos(1 - (2 * (i + 0.5)) / starCount);
      const theta = i * 2.3999632;
      dummy.position.setFromSphericalCoords(r, phi, theta);
      const scale = 0.45 + ((i * 17) % 10) * 0.14;
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      stars.setMatrixAt(i, dummy.matrix);
      stars.setColorAt(i, starPalette[i % starPalette.length]);
    }
    stars.instanceMatrix.needsUpdate = true;
    if (stars.instanceColor) stars.instanceColor.needsUpdate = true;
    stars.computeBoundingSphere();
    this.scene.add(stars);

    // 2. Drifting Golden Star Dust Particles
    const dustCount = 130;
    const dustGeo = new THREE.DodecahedronGeometry(0.055, 0);
    const dustMat = new THREE.MeshStandardMaterial({
      color: 0xf4c86c,
      roughness: 0.3,
      metalness: 0.85,
      emissive: new THREE.Color(0x9c6a16),
      emissiveIntensity: 0.4,
    });
    this.dustInstanced = new THREE.InstancedMesh(dustGeo, dustMat, dustCount);
    for (let i = 0; i < dustCount; i++) {
      const radius = 5.0 + ((i * 29) % 16);
      const angle = (i / dustCount) * Math.PI * 2 * 3;
      const y = (((i * 13) % 20) - 10) * 0.25;
      dummy.position.set(
        Math.cos(angle) * radius,
        y,
        Math.sin(angle) * radius
      );
      dummy.rotation.set(i * 0.4, i * 0.8, 0);
      dummy.scale.setScalar(0.5 + (i % 5) * 0.25);
      dummy.updateMatrix();
      this.dustInstanced.setMatrixAt(i, dummy.matrix);
    }
    this.dustInstanced.instanceMatrix.needsUpdate = true;
    this.dustInstanced.computeBoundingSphere();
    this.scene.add(this.dustInstanced);

    // 3. Cosmic Nebula Glow Sprites
    const nebulaConfigs = [
      { pos: [-45, 18, -78], scale: 68, color: 0x163475, opacity: 0.45 },
      { pos: [52, -8, -82], scale: 72, color: 0x104638, opacity: 0.28 },
      { pos: [14, 30, -90], scale: 60, color: 0x422a14, opacity: 0.25 },
      { pos: [28, 12, -74], scale: 52, color: 0x4d1d4d, opacity: 0.22 },
    ];
    nebulaConfigs.forEach((n) => {
      const mat = new THREE.SpriteMaterial({
        map: this.textures.nebulaSprite,
        color: n.color,
        transparent: true,
        opacity: n.opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.position.set(n.pos[0], n.pos[1], n.pos[2]);
      sprite.scale.set(n.scale, n.scale * 0.72, 1);
      this.scene.add(sprite);
    });

    // 4. Spiral Galaxy in Upper-Right Cosmic Corner
    const galaxyMat = new THREE.SpriteMaterial({
      map: this.textures.spiralGalaxySprite,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.galaxySprite = new THREE.Sprite(galaxyMat);
    this.galaxySprite.position.set(36, 7.5, -68);
    this.galaxySprite.scale.set(24, 19, 1);
    this.scene.add(this.galaxySprite);

    // 5. Clean Sunlit Agricultural Earth Horizon Curve along the bottom edge
    const horPlaneGeo = new THREE.PlaneGeometry(132, 24);
    const horPlaneMat = new THREE.MeshBasicMaterial({
      map: this.textures.earthHorizonMap,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
    });
    this.horizonPlane = new THREE.Mesh(horPlaneGeo, horPlaneMat);
    this.horizonPlane.position.set(-4, -29.5, -36);
    this.horizonPlane.rotation.x = -0.18;
    this.scene.add(this.horizonPlane);

    // Warm Golden Sunrise Flare rising gently behind the bottom Earth horizon
    const sunriseFlare = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.textures.glowSprite,
        color: 0xffd278,
        transparent: true,
        opacity: 0.56,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    sunriseFlare.position.set(-5.0, -25.0, -40);
    sunriseFlare.scale.set(44, 22, 1);
    this.scene.add(sunriseFlare);
  }

  private setupSolarSystem(): void {
    PLANET_PRODUCTS.forEach((product, idx) => {
      const rig = buildProductPlanet(product, this.textures);
      this.scene.add(rig.orbitPivot);
      this.planetRigs.push(rig);

      // Glowing golden elliptical orbit path
      const orbitRingGeo = new THREE.RingGeometry(
        product.orbitRadius - 0.032,
        product.orbitRadius + 0.032,
        128
      );
      const orbitRingMat = new THREE.MeshBasicMaterial({
        color: 0xf2c464,
        transparent: true,
        opacity: 0.28,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const orbitRing = new THREE.Mesh(orbitRingGeo, orbitRingMat);
      orbitRing.rotation.x = Math.PI / 2;
      rig.orbitPivot.add(orbitRing);

      // Small golden moon orb accents on alternate orbital tracks
      if (idx % 2 === 0) {
        const moon = new THREE.Mesh(
          new THREE.SphereGeometry(0.24, 20, 20),
          new THREE.MeshPhysicalMaterial({
            color: idx === 0 ? 0xa89270 : 0xf4c45c,
            roughness: 0.35,
            metalness: 0.4,
            emissive: new THREE.Color(idx === 0 ? 0x3b301c : 0xa36c14),
            emissiveIntensity: 0.5,
          })
        );
        const moonAngle = product.initialAngle + 0.62;
        moon.position.set(
          Math.cos(moonAngle) * product.orbitRadius,
          0.15,
          Math.sin(moonAngle) * product.orbitRadius
        );
        rig.orbitPivot.add(moon);
      }
    });
  }

  public highlightPlanet(planetId: PlanetProduct['id'] | null): void {
    this.highlightedPlanetId = planetId;
    if (planetId) {
      this.transitionMode = 'planet';
      this.isCameraTransitioning = true;
    } else {
      this.transitionMode = 'universe';
      this.isCameraTransitioning = true;
    }
  }

  public enterExploreView(): void {
    this.highlightedPlanetId = null;
    this.transitionMode = 'explore';
    this.isCameraTransitioning = true;
  }

  public resetView(): void {
    this.highlightedPlanetId = null;
    this.hoveredPlanetId = null;
    this.transitionMode = 'universe';
    this.isCameraTransitioning = true;
    this.callbacks.onHoverChange(null);
  }

  public zoomStep(direction: 'in' | 'out'): void {
    this.isCameraTransitioning = false;
    const offset = _camOffset.copy(this.camera.position).sub(this.controls.target);
    const currentDist = offset.length();
    const factor = direction === 'in' ? 0.82 : 1.22;
    const nextDist = THREE.MathUtils.clamp(
      currentDist * factor,
      this.controls.minDistance,
      this.controls.maxDistance
    );
    offset.setLength(nextDist);
    this.camera.position.copy(this.controls.target).add(offset);
    this.controls.update();
  }

  private updatePointerNDC(e: PointerEvent): void {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  private handlePointerDown(e: PointerEvent): void {
    this.pointerDownPos.x = e.clientX;
    this.pointerDownPos.y = e.clientY;
  }

  private handlePointerMove(e: PointerEvent): void {
    const now = performance.now();
    if (now - this.lastRaycastMs < 32) return;
    this.lastRaycastMs = now;

    this.updatePointerNDC(e);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    this.raycaster.layers.set(1);

    const hits = this.raycaster.intersectObjects(
      this.planetRigs.map((r) => r.hitProxy),
      false
    );

    if (hits.length > 0) {
      const pid = hits[0].object.userData.planetId as PlanetProduct['id'];
      if (this.hoveredPlanetId !== pid) {
        this.hoveredPlanetId = pid;
        playHoverChime();
      }
      this.renderer.domElement.style.cursor = 'pointer';
    } else {
      this.hoveredPlanetId = null;
      this.renderer.domElement.style.cursor = 'grab';
      this.callbacks.onHoverChange(null);
    }
  }

  private handlePointerUp(e: PointerEvent): void {
    const dx = e.clientX - this.pointerDownPos.x;
    const dy = e.clientY - this.pointerDownPos.y;
    if (Math.hypot(dx, dy) > 6) return;

    this.updatePointerNDC(e);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    this.raycaster.layers.set(1);

    const hits = this.raycaster.intersectObjects(
      this.planetRigs.map((r) => r.hitProxy),
      false
    );
    if (hits.length > 0) {
      const pid = hits[0].object.userData.planetId as PlanetProduct['id'];
      playPlanetClickChime();
      this.callbacks.onSelectPlanet(pid);
    }
  }

  private handleResize(): void {
    if (this.disposed) return;
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(
      this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
  }

  private afterDraw(cb: () => void): void {
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    if (typeof gl.fenceSync === 'function') {
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (this.disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          this.frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          this.frameId = window.setTimeout(cb, 80);
        }
      };
      this.frameId = window.setTimeout(poll, 5);
    } else {
      this.frameId = window.setTimeout(cb, 80);
    }
  }

  private tick = (): void => {
    if (this.disposed) return;

    const delta = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;
    this.elapsedEntrance += delta;

    // 1. Central ORBIT Planet smooth entrance & ring rotation
    const centerScale = THREE.MathUtils.damp(
      this.centralPlanet.group.scale.x,
      1,
      4.5,
      delta
    );
    this.centralPlanet.group.scale.setScalar(centerScale);
    this.centralPlanet.coreMesh.rotation.y += delta * 0.14;
    this.centralPlanet.innerRing.rotation.z += delta * 0.22;
    this.centralPlanet.outerRing.rotation.z -= delta * 0.14;

    this.dustInstanced.rotation.y += delta * 0.015;

    // 2. All 8 Category Orbs Revolving Around Orbit (continuous orbital revolution)
    this.planetRigs.forEach((rig, idx) => {
      const appearDelay = 0.18 + idx * 0.06;
      const targetAppear = this.elapsedEntrance > appearDelay ? 1 : 0.001;
      rig.appearScale = THREE.MathUtils.damp(
        rig.appearScale,
        targetAppear,
        5.5,
        delta
      );

      const isHighlighted = this.highlightedPlanetId === rig.product.id;
      const isHovered = this.hoveredPlanetId === rig.product.id;
      const isActive = isHighlighted || isHovered;

      // Smooth continuous revolution around Central Earth orbit (pauses while hovered so clicking is easy)
      if (!isActive) {
        rig.orbitAngle += delta * rig.product.orbitSpeed * 1.35;
      }

      rig.planetGroup.position.set(
        Math.cos(rig.orbitAngle) * rig.product.orbitRadius,
        Math.sin(elapsed * 0.9 + idx) * 0.14,
        Math.sin(rig.orbitAngle) * rig.product.orbitRadius
      );

      // Hover lift & enlargement
      rig.hoverAmount = THREE.MathUtils.damp(
        rig.hoverAmount,
        isActive ? 1 : 0,
        9,
        delta
      );
      const hoverScale = 1 + rig.hoverAmount * 0.16;
      rig.planetGroup.scale.setScalar(rig.appearScale * hoverScale);

      rig.coreSphere.rotation.y += delta * 0.25;
      rig.ring3D.rotation.z += delta * (isActive ? 0.85 : 0.28);
      const ring3dMat = rig.ring3D.material as THREE.MeshBasicMaterial;
      ring3dMat.opacity = 0.42 + rig.hoverAmount * 0.54;

      const selMat = rig.selectionRing.material as THREE.MeshBasicMaterial;
      selMat.opacity = rig.hoverAmount * 0.88;
      rig.selectionRing.rotation.z += delta * 0.65;

      const pulsePhase = (elapsed * 1.8 + idx * 0.25) % 1;
      const pMat = rig.pulseRing.material as THREE.MeshBasicMaterial;
      pMat.opacity = isActive ? (1 - pulsePhase) * 0.72 : 0;
      rig.pulseRing.scale.setScalar(1 + pulsePhase * 0.32);

      const atmMat = rig.atmosphereSprite.material as THREE.SpriteMaterial;
      atmMat.opacity = 0.34 + rig.hoverAmount * 0.42;

      const glassMat = rig.glassShell.material as THREE.MeshPhysicalMaterial;
      glassMat.opacity = 0.07 + rig.hoverAmount * 0.12;
    });

    // 3. Smooth Camera Transitions
    if (this.highlightedPlanetId && this.isCameraTransitioning) {
      const rig = this.planetRigs.find(
        (r) => r.product.id === this.highlightedPlanetId
      );
      if (rig) {
        rig.planetGroup.getWorldPosition(_targetWorldPos);
        _camOffset.copy(_targetWorldPos).normalize();
        if (_camOffset.lengthSq() < 0.01) _camOffset.set(0, 0, 1);

        _desiredTarget.copy(_targetWorldPos);
        _desiredCamPos
          .copy(_targetWorldPos)
          .addScaledVector(_camOffset, 4.8)
          .add(new THREE.Vector3(0, 2.8, 5.2));

        this.camera.position.x = THREE.MathUtils.damp(
          this.camera.position.x,
          _desiredCamPos.x,
          4.2,
          delta
        );
        this.camera.position.y = THREE.MathUtils.damp(
          this.camera.position.y,
          _desiredCamPos.y,
          4.2,
          delta
        );
        this.camera.position.z = THREE.MathUtils.damp(
          this.camera.position.z,
          _desiredCamPos.z,
          4.2,
          delta
        );

        this.controls.target.x = THREE.MathUtils.damp(
          this.controls.target.x,
          _desiredTarget.x,
          5.2,
          delta
        );
        this.controls.target.y = THREE.MathUtils.damp(
          this.controls.target.y,
          _desiredTarget.y,
          5.2,
          delta
        );
        this.controls.target.z = THREE.MathUtils.damp(
          this.controls.target.z,
          _desiredTarget.z,
          5.2,
          delta
        );

        if (this.camera.position.distanceTo(_desiredCamPos) < 0.1) {
          this.isCameraTransitioning = false;
        }
      }
    } else if (this.isCameraTransitioning) {
      const isDesktop = (this.container.clientWidth || window.innerWidth) >= 1024;
      const targetCam =
        this.transitionMode === 'explore'
          ? new THREE.Vector3(0, 9.2, 23.5)
          : isDesktop
            ? DEFAULT_CAMERA_POS
            : MOBILE_CAMERA_POS;
      const targetLook =
        this.transitionMode === 'explore'
          ? new THREE.Vector3(0, -0.2, 0)
          : isDesktop
            ? DEFAULT_TARGET
            : MOBILE_TARGET;

      this.camera.position.x = THREE.MathUtils.damp(
        this.camera.position.x,
        targetCam.x,
        3.6,
        delta
      );
      this.camera.position.y = THREE.MathUtils.damp(
        this.camera.position.y,
        targetCam.y,
        3.6,
        delta
      );
      this.camera.position.z = THREE.MathUtils.damp(
        this.camera.position.z,
        targetCam.z,
        3.6,
        delta
      );

      this.controls.target.x = THREE.MathUtils.damp(
        this.controls.target.x,
        targetLook.x,
        4.6,
        delta
      );
      this.controls.target.y = THREE.MathUtils.damp(
        this.controls.target.y,
        targetLook.y,
        4.6,
        delta
      );
      this.controls.target.z = THREE.MathUtils.damp(
        this.controls.target.z,
        targetLook.z,
        4.6,
        delta
      );

      if (this.camera.position.distanceTo(targetCam) < 0.08) {
        this.isCameraTransitioning = false;
      }
    }

    this.controls.update();
    this.renderer.render(this.scene, this.camera);

    const nowMs = performance.now();
    if (nowMs - this.lastLabelEmitMs > 36) {
      this.lastLabelEmitMs = nowMs;
      this.emitProjectedLabels();
    }

    if (this.isSoftwareGl) {
      this.afterDraw(this.tick);
    } else {
      this.frameId = requestAnimationFrame(this.tick);
    }
  };

  private emitProjectedLabels(): void {
    const activeId = this.hoveredPlanetId ?? this.highlightedPlanetId;
    if (!activeId) return;

    const rig = this.planetRigs.find((r) => r.product.id === activeId);
    if (!rig) return;

    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;
    rig.planetGroup.getWorldPosition(_worldPosTmp);
    _worldPosTmp.y += 1.65 * rig.product.planetScale;
    _vec3.copy(_worldPosTmp).project(this.camera);

    if (_vec3.z < 1) {
      this.callbacks.onHoverChange({
        planetId: rig.product.id,
        name: rig.product.name,
        cardSubtitle: rig.product.cardSubtitle,
        variantCount: rig.product.variants.length,
        x: ((_vec3.x + 1) / 2) * width,
        y: (-(_vec3.y - 1) / 2) * height,
      });
    }
  }

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.frameId);
    window.clearTimeout(this.frameId);

    const dom = this.renderer.domElement;
    dom.removeEventListener('pointermove', this.onPointerMoveBound);
    dom.removeEventListener('pointerdown', this.onPointerDownBound);
    dom.removeEventListener('pointerup', this.onPointerUpBound);
    dom.removeEventListener('webglcontextlost', this.onContextLostBound);
    window.removeEventListener('resize', this.onResizeBound);

    this.controls.dispose();
    this.textures.disposeAll();
    this.extraTextures.forEach((t) => t.dispose());

    this.scene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.geometry?.dispose();
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((m) => m.dispose());
        } else {
          mesh.material?.dispose();
        }
      }
    });

    this.renderer.dispose();
    if (dom.parentElement === this.container) {
      this.container.removeChild(dom);
    }
  }
}
