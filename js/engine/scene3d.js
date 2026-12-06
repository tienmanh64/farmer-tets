/**
 * Farmers 2.5D — Orthographic Isometric Three.js Engine
 * Combines true 2.5D Orthographic Isometric projection + painterly CanvasTextures
 * + ALL 479 .glb 3D models + lush perimeter forest + Construction Tent +
 * green/red placement ghost + flying +2/+XP feedback!
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import {
  CROP_MODELS, TREE_MODELS, BUSH_MODELS, ANIMAL_MODELS, MACHINE_MODELS, DECOR_MODELS,
} from '../data/model-paths.js';
import { ANIMAL_BY_ID, TREE_BY_ID, BUSH_BY_ID, MACHINE_BY_ID } from '../data/catalog.js';
import {
  createGrassTexture, createDirtRoadTexture, createSoilTexture,
  createWaterTexture, createStripedAwningTexture,
} from './textures.js';

export class FarmScene3D {
  constructor(canvas, badgeLayer, engine, callbacks) {
    this.canvas = canvas;
    this.badgeLayer = badgeLayer;
    this.engine = engine;
    this.callbacks = callbacks || {};

    this.loader = new GLTFLoader();
    this.modelCache = new Map();
    this.entityGroups = new Map();
    this.pickables = [];
    this.badgeElements = new Map();
    this.sceneryAnimNodes = [];

    // True 2.5D Orthographic Isometric Camera
    this.frustumSize = 19;
    this.zoom = 1.05;
    this.minZoom = 0.65;
    this.maxZoom = 2.1;
    this.target = new THREE.Vector3(-0.5, 0, 1.0);
    this.camOffset = new THREE.Vector3(26, 23, 26); // classic 2.5D isometric angle

    // Interaction state
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    this.dragMode = 'none';
    this.downPos = { x: 0, y: 0 };
    this.didDrag = false;
    this.swipedPlots = new Set();
    this.editDragEntity = null;
    this.pinchStart = null;

    // Placement preview mode (from Left Shop Drawer)
    this.placementSpec = null; // { kind, id, label }
    this.placementGhost = null;

    // Vehicles & environment refs
    this.truckMesh = null;
    this.truckAnim = { active: false, t: 0 };
    this.boatMesh = null;
    this.boatAnim = { state: 'docked', x: -3 };
    this.mysteryMesh = null;
    this.waterTex = null;
    this.soilTex = null;

    this.clock = new THREE.Clock();
    this.initRenderer();
    this.buildWorld();
    this.buildPlacementGhost();
    this.bindInputs();
    this.syncAllEntities();
  }

  initRenderer() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#6cc029');

    const w = window.innerWidth;
    const h = Math.max(1, window.innerHeight);
    const aspect = w / h;
    const fs = this.frustumSize;
    this.camera = new THREE.OrthographicCamera(
      (-fs * aspect) / 2, (fs * aspect) / 2,
      fs / 2, -fs / 2,
      1, 140
    );
    this.camera.zoom = this.zoom;
    this.camera.updateProjectionMatrix();
    this.updateCameraTransform();

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h, false);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;

    // Warm golden-hour sunlit lighting (exact cozy Hay Day warmth)
    const hemi = new THREE.HemisphereLight('#fffef5', '#559c24', 1.05);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight('#fff4d6', 1.35);
    sun.position.set(-14, 28, 16); // consistent top-left warm light!
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 80;
    const d = 22;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    sun.shadow.bias = -0.0004;
    this.scene.add(sun);
  }

  resize() {
    const w = window.innerWidth;
    const h = Math.max(1, window.innerHeight);
    const aspect = w / h;
    const fs = this.frustumSize;
    this.camera.left = (-fs * aspect) / 2;
    this.camera.right = (fs * aspect) / 2;
    this.camera.top = fs / 2;
    this.camera.bottom = -fs / 2;
    this.camera.zoom = this.zoom;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  updateCameraTransform() {
    this.target.x = Math.max(-11, Math.min(11, this.target.x));
    this.target.z = Math.max(-9, Math.min(10, this.target.z));
    this.camera.position.copy(this.target).add(this.camOffset);
    this.camera.lookAt(this.target);
    this.camera.zoom = this.zoom;
    this.camera.updateProjectionMatrix();
  }

  worldToScreen(wx, wy, wz) {
    const v = new THREE.Vector3(wx, wy, wz).project(this.camera);
    return {
      x: (v.x * 0.5 + 0.5) * window.innerWidth,
      y: (-v.y * 0.5 + 0.5) * window.innerHeight,
      visible: v.z <= 1,
    };
  }

  spawnFloatingText(wx, wy, wz, text, color = '#fef08a') {
    const pos = this.worldToScreen(wx, wy, wz);
    const el = document.createElement('div');
    el.className = 'float-pop';
    el.textContent = text;
    el.style.left = `${Math.round(pos.x)}px`;
    el.style.top = `${Math.round(pos.y)}px`;
    el.style.color = color;
    this.badgeLayer.appendChild(el);
    setTimeout(() => el.remove(), 950);
  }

  buildWorld() {
    const grassTex = createGrassTexture();
    const roadTex = createDirtRoadTexture();
    this.soilTex = createSoilTexture();
    this.waterTex = createWaterTexture();

    // Wide lush textured meadow (never shows empty void!)
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(76, 76),
      new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.96 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.scene.add(ground);

    // Main warm brown dirt road along front of farm (exact Hay Day avenue)
    const mainRoad = new THREE.Mesh(
      new THREE.PlaneGeometry(58, 2.5),
      new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.94 })
    );
    mainRoad.rotation.x = -Math.PI / 2;
    mainRoad.position.set(0, 0.015, 7.8);
    mainRoad.receiveShadow = true;
    this.scene.add(mainRoad);

    // Cross dirt lane leading toward Roadside Shop
    const sideRoad = new THREE.Mesh(
      new THREE.PlaneGeometry(2.0, 16),
      new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.94 })
    );
    sideRoad.rotation.x = -Math.PI / 2;
    sideRoad.position.set(-9.5, 0.014, 10.5);
    sideRoad.receiveShadow = true;
    this.scene.add(sideRoad);

    // Shimmering blue river along north edge
    const river = new THREE.Mesh(
      new THREE.PlaneGeometry(66, 5.2),
      new THREE.MeshStandardMaterial({ map: this.waterTex, roughness: 0.25, metalness: 0.08 })
    );
    river.rotation.x = -Math.PI / 2;
    river.position.set(0, 0.02, -11.5);
    this.scene.add(river);

    // Sandy riverbanks
    const bankMat = new THREE.MeshStandardMaterial({ color: '#c8a66a', roughness: 0.95 });
    const bankS = new THREE.Mesh(new THREE.PlaneGeometry(66, 0.9), bankMat);
    bankS.rotation.x = -Math.PI / 2;
    bankS.position.set(0, 0.016, -8.8);
    this.scene.add(bankS);

    // Boat Dock (clickable -> Boat Orders)
    const dockDeck = new THREE.Mesh(
      new THREE.BoxGeometry(3.6, 0.24, 2.3),
      new THREE.MeshStandardMaterial({ color: '#9a5b1e', roughness: 0.85 })
    );
    dockDeck.position.set(-3.0, 0.16, -8.5);
    dockDeck.castShadow = true;
    dockDeck.receiveShadow = true;
    dockDeck.userData = { interactType: 'boat_dock' };
    this.scene.add(dockDeck);
    this.pickables.push(dockDeck);

    // Fishing Pond (clickable -> Fishing Area)
    const pond = new THREE.Mesh(
      new THREE.CylinderGeometry(2.2, 2.3, 0.08, 24),
      new THREE.MeshStandardMaterial({ map: this.waterTex, roughness: 0.25 })
    );
    pond.position.set(10.5, 0.02, 4.6);
    pond.userData = { interactType: 'fishing_pond' };
    this.scene.add(pond);
    this.pickables.push(pond);

    this.buildDetailedLandmarks();
    this.buildDetailedTruck();
    this.buildDetailedBoat();
    this.buildMysteryBox();
    this.populatePerimeterForest();
  }

  buildDetailedLandmarks() {
    // 1. Cozy White Farmhouse (classic Hay Day farm anchor)
    const house = new THREE.Group();
    const walls = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 2.1, 2.4),
      new THREE.MeshStandardMaterial({ color: '#faf6ee', roughness: 0.82 })
    );
    walls.position.y = 1.05;
    walls.castShadow = true;
    walls.receiveShadow = true;
    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(2.55, 1.35, 4),
      new THREE.MeshStandardMaterial({ color: '#3b322c', roughness: 0.85 })
    );
    roof.position.y = 2.75;
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    const porch = new THREE.Mesh(
      new THREE.BoxGeometry(3.3, 0.24, 0.9),
      new THREE.MeshStandardMaterial({ color: '#a16207', roughness: 0.88 })
    );
    porch.position.set(0, 0.12, 1.55);
    const door = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 1.15, 0.08),
      new THREE.MeshStandardMaterial({ color: '#78350f' })
    );
    door.position.set(0, 0.65, 1.22);
    const chimney = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 1.2, 0.45),
      new THREE.MeshStandardMaterial({ color: '#9a3412' })
    );
    chimney.position.set(0.95, 2.9, -0.4);
    chimney.castShadow = true;
    house.add(walls, roof, porch, door, chimney);
    house.position.set(-2.4, 0, -6.2);
    house.traverse((c) => { c.userData = { interactType: 'achievements' }; });
    this.scene.add(house);
    this.pickables.push(walls, roof);

    // 2. Classic Red Barn with White X-Trim (clicks -> Barn Storage)
    const barn = new THREE.Group();
    const bBody = new THREE.Mesh(
      new THREE.BoxGeometry(2.9, 2.1, 2.4),
      new THREE.MeshStandardMaterial({ color: '#c81e1e', roughness: 0.78 })
    );
    bBody.position.y = 1.05;
    bBody.castShadow = true;
    bBody.receiveShadow = true;
    const bRoof = new THREE.Mesh(
      new THREE.ConeGeometry(2.35, 1.35, 4),
      new THREE.MeshStandardMaterial({ color: '#6b1d14', roughness: 0.85 })
    );
    bRoof.position.y = 2.75;
    bRoof.rotation.y = Math.PI / 4;
    bRoof.castShadow = true;
    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 1.25, 0.08),
      new THREE.MeshStandardMaterial({ color: '#fffbeb' })
    );
    trim.position.set(0, 0.66, 1.22);
    barn.add(bBody, bRoof, trim);
    barn.position.set(2.8, 0, -6.2);
    barn.traverse((c) => { c.userData = { interactType: 'storage_barn' }; });
    this.scene.add(barn);
    this.pickables.push(bBody, bRoof);

    // 3. Red-Topped Silo (clicks -> Silo Storage)
    const silo = new THREE.Group();
    const sCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 1.02, 3.0, 20),
      new THREE.MeshStandardMaterial({ color: '#b91c1c', roughness: 0.72 })
    );
    sCyl.position.y = 1.5;
    sCyl.castShadow = true;
    const sBand = new THREE.Mesh(
      new THREE.CylinderGeometry(1.01, 1.01, 0.2, 20),
      new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.6 })
    );
    sBand.position.y = 2.3;
    const sDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.96, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: '#d1d5db', roughness: 0.45, metalness: 0.25 })
    );
    sDome.position.y = 3.0;
    sDome.castShadow = true;
    silo.add(sCyl, sBand, sDome);
    silo.position.set(0.3, 0, -6.8);
    silo.traverse((c) => { c.userData = { interactType: 'storage_silo' }; });
    this.scene.add(silo);
    this.pickables.push(sCyl, sDome);

    // 4. Roadside Shop Stall with Red-White Striped Awning (clicks -> Roadside Shop)
    const stall = new THREE.Group();
    const counter = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 0.9, 1.1),
      new THREE.MeshStandardMaterial({ color: '#92400e', roughness: 0.85 })
    );
    counter.position.y = 0.45;
    counter.castShadow = true;
    const awning = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.14, 1.45),
      new THREE.MeshStandardMaterial({ map: createStripedAwningTexture(), roughness: 0.7 })
    );
    awning.position.set(0, 1.85, 0.12);
    awning.rotation.x = 0.22;
    awning.castShadow = true;
    const pMat = new THREE.MeshStandardMaterial({ color: '#78350f' });
    [[-1.05, 1.15, -0.4], [1.05, 1.15, -0.4], [-1.05, 1.15, 0.4], [1.05, 1.15, 0.4]].forEach(([x, y, z]) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.4, 0.12), pMat);
      post.position.set(x, y, z);
      stall.add(post);
    });
    stall.add(counter, awning);
    stall.position.set(-7.5, 0, 10.2);
    stall.traverse((c) => { c.userData = { interactType: 'roadside_shop' }; });
    this.scene.add(stall);
    this.pickables.push(counter, awning);

    // 5. Wooden Order Board near the road (clicks -> Truck Orders)
    const board = new THREE.Group();
    const bPostL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.5, 0.16), pMat);
    bPostL.position.set(-0.65, 0.75, 0);
    const bPostR = bPostL.clone();
    bPostR.position.x = 0.65;
    const bFrame = new THREE.Mesh(
      new THREE.BoxGeometry(1.7, 1.15, 0.14),
      new THREE.MeshStandardMaterial({ color: '#b45309', roughness: 0.8 })
    );
    bFrame.position.y = 1.45;
    bFrame.castShadow = true;
    const cork = new THREE.Mesh(
      new THREE.BoxGeometry(1.45, 0.9, 0.16),
      new THREE.MeshStandardMaterial({ color: '#fde68a', roughness: 0.9 })
    );
    cork.position.y = 1.45;
    board.add(bPostL, bPostR, bFrame, cork);
    board.position.set(-5.6, 0, 5.8);
    board.traverse((c) => { c.userData = { interactType: 'truck_board' }; });
    this.scene.add(board);
    this.pickables.push(bFrame, cork);
  }

  buildDetailedTruck() {
    const g = new THREE.Group();
    const hood = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.65, 0.96),
      new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.45 })
    );
    hood.position.set(1.05, 0.65, 0);
    hood.castShadow = true;
    const cab = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 1.05, 1.02),
      new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.45 })
    );
    cab.position.set(0.35, 0.88, 0);
    cab.castShadow = true;
    const bed = new THREE.Mesh(
      new THREE.BoxGeometry(1.55, 0.78, 1.08),
      new THREE.MeshStandardMaterial({ color: '#15803d', roughness: 0.75 })
    );
    bed.position.set(-0.85, 0.74, 0);
    bed.castShadow = true;
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 0.12, 1.14),
      new THREE.MeshStandardMaterial({ color: '#a16207' })
    );
    rail.position.set(-0.85, 1.14, 0);
    const wheelGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.2, 14);
    const wheelMat = new THREE.MeshStandardMaterial({ color: '#1e293b' });
    [[-1.1, 0.28, 0.56], [-1.1, 0.28, -0.56], [0.85, 0.28, 0.56], [0.85, 0.28, -0.56]].forEach(([x, y, z]) => {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.rotation.x = Math.PI / 2;
      w.position.set(x, y, z);
      g.add(w);
    });
    g.add(hood, cab, bed, rail);
    g.position.set(-3.2, 0, 7.8);
    g.traverse((c) => { c.userData = { interactType: 'truck_board' }; });
    this.scene.add(g);
    this.pickables.push(cab, bed);
    this.truckMesh = g;
  }

  buildDetailedBoat() {
    const g = new THREE.Group();
    const hull = new THREE.Mesh(
      new THREE.BoxGeometry(3.6, 0.72, 1.55),
      new THREE.MeshStandardMaterial({ color: '#92400e', roughness: 0.8 })
    );
    hull.position.y = 0.36;
    hull.castShadow = true;
    const cabin = new THREE.Mesh(
      new THREE.BoxGeometry(1.25, 0.95, 1.15),
      new THREE.MeshStandardMaterial({ color: '#fffbeb', roughness: 0.6 })
    );
    cabin.position.set(-0.65, 1.08, 0);
    cabin.castShadow = true;
    const roof = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.2, 1.3),
      new THREE.MeshStandardMaterial({ color: '#dc2626' })
    );
    roof.position.set(-0.65, 1.62, 0);
    g.add(hull, cabin, roof);
    g.position.set(-3.0, 0.05, -11.2);
    g.traverse((c) => { c.userData = { interactType: 'boat_dock' }; });
    this.scene.add(g);
    this.pickables.push(hull, cabin);
    this.boatMesh = g;
  }

  buildMysteryBox() {
    const g = new THREE.Group();
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.65, 0.75),
      new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.4 })
    );
    box.position.y = 0.35;
    box.castShadow = true;
    const ribbon = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 0.16, 0.8),
      new THREE.MeshStandardMaterial({ color: '#fef08a' })
    );
    ribbon.position.y = 0.5;
    g.add(box, ribbon);
    g.traverse((c) => { c.userData = { interactType: 'mystery_box' }; });
    this.scene.add(g);
    this.pickables.push(box);
    this.mysteryMesh = g;
  }

  // Lush perimeter forest & farm props using REAL .glb models from decoration_3d_assets_glb.zip!
  populatePerimeterForest() {
    const props = [
      // Left forest border
      ['decorative_tree', -12.5, -6.5, 2.8, 0.2], ['decorative_tree', -13.2, -2.5, 2.5, 1.1],
      ['decorative_tree', -12.8, 1.5, 2.9, 2.0], ['decorative_tree', -12.5, 4.8, 2.6, 0.6],
      ['decorative_bush', -11.2, -4.5, 1.4, 0], ['flower_bush', -11.0, 0.2, 1.3, 0.5],
      ['decorative_rock', -11.6, 3.2, 1.2, 0.4],
      // Right forest border
      ['decorative_tree', 11.8, -6.2, 2.9, 0.9], ['decorative_tree', 12.6, -2.0, 2.6, 1.8],
      ['decorative_tree', 12.2, 1.4, 2.8, 0.3], ['decorative_tree', 13.5, 6.2, 2.5, 1.4],
      ['decorative_bush', 10.5, -4.0, 1.4, 0.8], ['flower_bush', 10.6, -0.6, 1.3, 1.2],
      ['large_boulder', 11.4, 2.8, 1.5, 0.7],
      // North riverbank trees
      ['decorative_tree', -8.8, -8.2, 2.7, 0.4], ['decorative_tree', 7.2, -8.0, 2.9, 1.5],
      ['decorative_tree', 10.0, -8.5, 2.5, 2.1], ['decorative_bush', 5.2, -7.8, 1.4, 0.2],
      // South road edge trees & mailbox
      ['decorative_tree', -11.8, 10.5, 2.7, 0.8], ['decorative_tree', 3.5, 10.6, 2.6, 1.9],
      ['decorative_tree', 7.5, 10.4, 2.9, 0.3], ['decorative_tree', 11.2, 10.2, 2.5, 1.2],
      ['flower_bush', -4.2, 10.2, 1.2, 0.4], ['mailbox', -5.4, 9.4, 1.2, 0],
      ['grass_tuft', -9.2, -2.2, 0.9, 0], ['grass_tuft', 8.8, 1.5, 0.9, 1],
    ];
    for (const [id, x, z, sc, rot] of props) {
      const info = DECOR_MODELS[id];
      if (!info) continue;
      this.loadGLB(info.path, sc).then((res) => {
        if (!res) return;
        res.mesh.position.set(x, 0, z);
        res.mesh.rotation.y = rot;
        this.scene.add(res.mesh);
        if (res.animNodes.length) this.sceneryAnimNodes.push(...res.animNodes);
      });
    }
  }

  buildPlacementGhost() {
    const g = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 0.2, 2.2),
      new THREE.MeshBasicMaterial({ color: '#22c55e', transparent: true, opacity: 0.48 })
    );
    g.visible = false;
    this.scene.add(g);
    this.placementGhost = g;
  }

  startPlacement(spec) {
    this.placementSpec = spec;
    if (this.placementGhost) {
      const sz = spec.kind === 'pen' ? 3.0 : spec.kind === 'plot' ? 1.4 : 2.2;
      this.placementGhost.scale.set(sz / 2.2, 1, sz / 2.2);
      this.placementGhost.position.set(this.target.x, 0.14, this.target.z);
      this.placementGhost.visible = true;
    }
  }

  cancelPlacement() {
    this.placementSpec = null;
    if (this.placementGhost) this.placementGhost.visible = false;
  }

  // ==================== GLB LOADER & CACHE ====================
  loadGLB(path, targetScale = 1.0) {
    if (!this.modelCache.has(path)) {
      const p = new Promise((resolve) => {
        this.loader.load(
          path,
          (gltf) => {
            const root = gltf.scene;
            const box = new THREE.Box3().setFromObject(root);
            const size = new THREE.Vector3();
            box.getSize(size);
            const maxDim = Math.max(size.x, size.y, size.z, 0.001);
            root.scale.setScalar(1.0 / maxDim);
            box.setFromObject(root);
            root.position.y -= box.min.y;
            root.traverse((obj) => {
              if (obj.isMesh) {
                obj.castShadow = true;
                obj.receiveShadow = true;
              }
            });
            const wrapper = new THREE.Group();
            wrapper.add(root);
            resolve(wrapper);
          },
          undefined,
          () => resolve(null)
        );
      });
      this.modelCache.set(path, p);
    }
    return this.modelCache.get(path).then((tpl) => {
      if (!tpl) return null;
      const clone = tpl.clone(true);
      clone.scale.setScalar(targetScale);
      const animNodes = [];
      clone.traverse((n) => { if (n.name && n.name.startsWith('anim_')) animNodes.push(n); });
      return { mesh: clone, animNodes };
    });
  }

  // ==================== ENTITY SYNC ====================
  clearDynamicEntities() {
    for (const [, entry] of this.entityGroups) this.scene.remove(entry.root);
    this.entityGroups.clear();
    for (const [, el] of this.badgeElements) el.remove();
    this.badgeElements.clear();
    this.pickables = this.pickables.filter((p) => !p.userData?.dynamic);
  }

  syncAllEntities() {
    this.clearDynamicEntities();
    const st = this.engine.state;

    // 1. Furrowed Soil Plots + 6-Stage GLB Crops
    for (const plot of st.plots) {
      const root = new THREE.Group();
      root.position.set(plot.gx, 0, plot.gz);
      const soil = new THREE.Mesh(
        new THREE.BoxGeometry(1.36, 0.14, 1.36),
        new THREE.MeshStandardMaterial({ map: this.soilTex, roughness: 0.95 })
      );
      soil.position.y = 0.07;
      soil.receiveShadow = true;
      soil.userData = { interactType: 'plot', uid: plot.id, dynamic: true };
      const holder = new THREE.Group();
      holder.position.y = 0.14;
      root.add(soil, holder);
      this.scene.add(root);
      this.pickables.push(soil);
      this.entityGroups.set(plot.id, { root, kind: 'plot', uid: plot.id, holder, modelKey: null, animNodes: [] });
      this.updatePlotVisual(plot);
    }

    // 2. Fruit Trees & Bushes (6-Stage GLB)
    for (const orch of st.orchards) {
      const root = new THREE.Group();
      root.position.set(orch.gx, 0, orch.gz);
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(0.75, 0.82, 0.1, 12),
        new THREE.MeshStandardMaterial({ color: '#6b4226', roughness: 0.95 })
      );
      base.position.y = 0.05;
      base.userData = { interactType: 'orchard', uid: orch.uid, dynamic: true };
      const holder = new THREE.Group();
      holder.position.y = 0.1;
      root.add(base, holder);
      this.scene.add(root);
      this.pickables.push(base);
      this.entityGroups.set(orch.uid, { root, kind: 'orchard', uid: orch.uid, holder, modelKey: null, animNodes: [] });
      this.updateOrchardVisual(orch);
    }

    // 3. Animal Pens + 3-Stage GLB Animals
    for (const pen of st.pens) {
      const root = new THREE.Group();
      root.position.set(pen.gx, 0, pen.gz);
      root.rotation.y = pen.rot || 0;
      const floor = new THREE.Mesh(
        new THREE.BoxGeometry(3.0, 0.12, 2.8),
        new THREE.MeshStandardMaterial({ color: '#b8894c', roughness: 0.95 })
      );
      floor.position.y = 0.06;
      floor.receiveShadow = true;
      floor.userData = { interactType: 'pen', uid: pen.uid, dynamic: true };
      root.add(floor);

      const fMat = new THREE.MeshStandardMaterial({ color: '#8b4513', roughness: 0.85 });
      [
        [0, 0.38, -1.36, 3.0, 0.12, 0.12],
        [0, 0.38, 1.36, 3.0, 0.12, 0.12],
        [-1.46, 0.38, 0, 0.12, 0.12, 2.72],
        [1.46, 0.38, 0, 0.12, 0.12, 2.72],
      ].forEach(([x, y, z, sx, sy, sz]) => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), fMat);
        rail.position.set(x, y, z);
        rail.castShadow = true;
        rail.userData = { interactType: 'pen', uid: pen.uid, dynamic: true };
        root.add(rail);
      });

      const animalHolders = [];
      const offsets = [[-0.75, -0.6], [0.75, -0.6], [-0.75, 0.65], [0.75, 0.65]];
      pen.animals.forEach((ani, idx) => {
        const ah = new THREE.Group();
        const [ox, oz] = offsets[idx % offsets.length];
        ah.position.set(ox, 0.12, oz);
        ah.userData = { baseX: ox, baseZ: oz, phase: idx * 1.7 };
        root.add(ah);
        animalHolders.push({ ani, holder: ah, loadedStage: -1 });
      });

      this.scene.add(root);
      this.pickables.push(floor);
      this.entityGroups.set(pen.uid, { root, kind: 'pen', uid: pen.uid, pen, animalHolders, animNodes: [] });
      this.updatePenVisual(pen);
    }

    // 4. Production Machines (Construction Tent when building -> real GLB when built!)
    for (const m of st.machines) {
      const root = new THREE.Group();
      root.position.set(m.gx, 0, m.gz);
      root.rotation.y = m.rot || 0;
      const pad = new THREE.Mesh(
        new THREE.BoxGeometry(2.15, 0.12, 2.15),
        new THREE.MeshStandardMaterial({ color: '#d6c3a5', roughness: 0.92 })
      );
      pad.position.y = 0.06;
      pad.receiveShadow = true;
      pad.userData = { interactType: 'machine', uid: m.uid, dynamic: true };
      const holder = new THREE.Group();
      holder.position.y = 0.12;
      root.add(pad, holder);
      this.scene.add(root);
      this.pickables.push(pad);

      const entry = { root, kind: 'machine', uid: m.uid, machine: m, holder, animNodes: [] };
      this.entityGroups.set(m.uid, entry);

      if (m.built === false) {
        // Cute Canvas Construction Tent (exact Hay Day building-in-progress feel!)
        const tent = new THREE.Group();
        const baseTent = new THREE.Mesh(
          new THREE.BoxGeometry(1.9, 1.1, 1.9),
          new THREE.MeshStandardMaterial({ color: '#f5efe2', roughness: 0.9 })
        );
        baseTent.position.y = 0.55;
        baseTent.castShadow = true;
        const peak = new THREE.Mesh(
          new THREE.ConeGeometry(1.45, 0.85, 4),
          new THREE.MeshStandardMaterial({ color: '#e7dcc8', roughness: 0.9 })
        );
        peak.position.y = 1.5;
        peak.rotation.y = Math.PI / 4;
        peak.castShadow = true;
        tent.add(baseTent, peak);
        tent.traverse((c) => {
          if (c.isMesh) { c.userData = { interactType: 'machine', uid: m.uid, dynamic: true }; this.pickables.push(c); }
        });
        holder.add(tent);
      } else {
        const mInfo = MACHINE_MODELS[m.machineId];
        if (mInfo) {
          this.loadGLB(mInfo.path, 2.25).then((res) => {
            if (!res || !this.entityGroups.has(m.uid)) return;
            res.mesh.traverse((c) => {
              if (c.isMesh) { c.userData = { interactType: 'machine', uid: m.uid, dynamic: true }; this.pickables.push(c); }
            });
            holder.add(res.mesh);
            entry.animNodes = res.animNodes;
          });
        }
      }
    }

    // 5. Decorations (60 GLBs)
    for (const d of st.decorations) {
      const root = new THREE.Group();
      root.position.set(d.gx, 0, d.gz);
      root.rotation.y = d.rot || 0;
      const pad = new THREE.Mesh(
        new THREE.CylinderGeometry(0.65, 0.7, 0.05, 10),
        new THREE.MeshStandardMaterial({ color: '#65a30d', transparent: true, opacity: 0.15 })
      );
      pad.position.y = 0.025;
      pad.userData = { interactType: 'decor', uid: d.uid, dynamic: true };
      const holder = new THREE.Group();
      root.add(pad, holder);
      this.scene.add(root);
      this.pickables.push(pad);

      const entry = { root, kind: 'decor', uid: d.uid, holder, animNodes: [] };
      this.entityGroups.set(d.uid, entry);

      const dInfo = DECOR_MODELS[d.decorId];
      if (dInfo) {
        this.loadGLB(dInfo.path, 1.65).then((res) => {
          if (!res || !this.entityGroups.has(d.uid)) return;
          res.mesh.traverse((c) => {
            if (c.isMesh) { c.userData = { interactType: 'decor', uid: d.uid, dynamic: true }; this.pickables.push(c); }
          });
          holder.add(res.mesh);
          entry.animNodes = res.animNodes;
        });
      }
    }

    this.updateMysteryBoxVisual();
  }

  updatePlotVisual(plot) {
    const entry = this.entityGroups.get(plot.id);
    if (!entry) return;
    if (!plot.cropId) {
      if (entry.modelKey !== 'empty') { entry.holder.clear(); entry.modelKey = 'empty'; }
      return;
    }
    const prog = this.engine.getCropProgress(plot);
    const key = `${plot.cropId}_${prog.stage}`;
    if (entry.modelKey === key) return;
    entry.modelKey = key;
    const paths = CROP_MODELS[plot.cropId];
    if (!paths || !paths[prog.stage]) return;
    const scale = 0.58 + prog.stage * 0.14;
    this.loadGLB(paths[prog.stage], scale).then((res) => {
      if (!res || entry.modelKey !== key) return;
      entry.holder.clear();
      entry.holder.add(res.mesh);
    });
  }

  updateOrchardVisual(orch) {
    const entry = this.entityGroups.get(orch.uid);
    if (!entry) return;
    const prog = this.engine.getOrchardProgress(orch);
    const key = `${orch.speciesId}_${prog.stage}_${orch.withered ? 'w' : 'ok'}`;
    if (entry.modelKey === key) return;
    entry.modelKey = key;
    const paths = orch.kind === 'tree' ? TREE_MODELS[orch.speciesId] : BUSH_MODELS[orch.speciesId];
    if (!paths || !paths[prog.stage]) return;
    const scale = orch.kind === 'tree' ? 2.0 : 1.25;
    this.loadGLB(paths[prog.stage], scale).then((res) => {
      if (!res || entry.modelKey !== key) return;
      if (orch.withered) {
        res.mesh.traverse((c) => {
          if (c.isMesh && c.material) { c.material = c.material.clone(); c.material.color.set('#8b7355'); }
        });
      }
      entry.holder.clear();
      entry.holder.add(res.mesh);
    });
  }

  updatePenVisual(pen) {
    const entry = this.entityGroups.get(pen.uid);
    if (!entry) return;
    const paths = ANIMAL_MODELS[pen.animalId];
    if (!paths) return;
    for (const ah of entry.animalHolders) {
      const st = Math.min(2, ah.ani.stage || 0);
      if (ah.loadedStage === st) continue;
      ah.loadedStage = st;
      const scale = st === 0 ? 0.68 : st === 1 ? 0.85 : 1.05;
      this.loadGLB(paths[st], scale).then((res) => {
        if (!res || ah.loadedStage !== st) return;
        ah.holder.clear();
        ah.holder.add(res.mesh);
      });
    }
  }

  updateMysteryBoxVisual() {
    if (!this.mysteryMesh) return;
    const mb = this.engine.state.mysteryBox;
    this.mysteryMesh.visible = !!(mb && mb.active);
    if (mb) this.mysteryMesh.position.set(mb.gx, 0, mb.gz);
  }

  triggerTruckDeparture() { this.truckAnim = { active: true, t: 0 }; }
  triggerBoatDeparture() { this.boatAnim.state = 'departing'; }
  triggerBoatArrival() { this.boatAnim.state = 'arriving'; }

  // ==================== INPUTS ====================
  raycastScreen(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.pickables, false);
    return hits.length ? hits[0].object.userData : null;
  }

  screenToGround(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const pt = new THREE.Vector3();
    this.raycaster.ray.intersectPlane(this.groundPlane, pt);
    return pt;
  }

  bindInputs() {
    const onPointerDown = (x, y) => {
      this.downPos = { x, y };
      this.didDrag = false;
      this.swipedPlots.clear();

      // Placement mode: place directly on map!
      if (this.placementSpec) {
        const pt = this.screenToGround(x, y);
        const gx = Math.max(-9.5, Math.min(9.5, Math.round(pt.x * 2) / 2));
        const gz = Math.max(-6.5, Math.min(6.2, Math.round(pt.z * 2) / 2));
        this.callbacks.onPlaceConfirm?.(this.placementSpec, gx, gz);
        this.cancelPlacement();
        return;
      }

      const hit = this.raycastScreen(x, y);
      if (this.engine.state.editMode && hit && ['machine', 'pen', 'orchard', 'decor', 'plot'].includes(hit.interactType)) {
        this.dragMode = 'editMove';
        this.editDragEntity = hit;
        return;
      }

      // If active swipe tool selected from contextual plot popup, allow sweeping across plots!
      if (!this.engine.state.editMode && this.callbacks.isSwipeToolActive?.() && hit && hit.interactType === 'plot') {
        this.dragMode = 'swipe';
        this.swipedPlots.add(hit.uid);
        this.callbacks.onPlotSwipe?.(hit.uid);
        return;
      }

      this.dragMode = 'pan';
    };

    const onPointerMove = (x, y) => {
      if (this.placementSpec && this.placementGhost) {
        const pt = this.screenToGround(x, y);
        const gx = Math.max(-9.5, Math.min(9.5, Math.round(pt.x * 2) / 2));
        const gz = Math.max(-6.5, Math.min(6.2, Math.round(pt.z * 2) / 2));
        this.placementGhost.position.set(gx, 0.14, gz);
        return;
      }

      const dx = x - this.downPos.x;
      const dy = y - this.downPos.y;
      if (Math.hypot(dx, dy) > 6) this.didDrag = true;

      if (this.dragMode === 'swipe') {
        const hit = this.raycastScreen(x, y);
        if (hit && hit.interactType === 'plot' && !this.swipedPlots.has(hit.uid)) {
          this.swipedPlots.add(hit.uid);
          this.callbacks.onPlotSwipe?.(hit.uid);
        }
        return;
      }

      if (this.dragMode === 'editMove' && this.editDragEntity) {
        const pt = this.screenToGround(x, y);
        const entry = this.entityGroups.get(this.editDragEntity.uid);
        if (entry) {
          entry.root.position.set(
            Math.max(-9.5, Math.min(9.5, Math.round(pt.x * 2) / 2)),
            0,
            Math.max(-6.5, Math.min(6.2, Math.round(pt.z * 2) / 2))
          );
        }
        return;
      }

      if (this.dragMode === 'pan') {
        const scale = (this.frustumSize / Math.max(1, window.innerHeight)) / this.zoom;
        this.target.x -= (dx + dy) * scale * 0.72;
        this.target.z -= (dy - dx) * scale * 0.72;
        this.updateCameraTransform();
        this.downPos = { x, y };
      }
    };

    const onPointerUp = (x, y) => {
      if (this.dragMode === 'editMove' && this.editDragEntity) {
        const entry = this.entityGroups.get(this.editDragEntity.uid);
        if (entry) {
          this.engine.moveEntity(this.editDragEntity.interactType, this.editDragEntity.uid, entry.root.position.x, entry.root.position.z);
          if (!this.didDrag) this.engine.rotateEntity(this.editDragEntity.interactType, this.editDragEntity.uid);
        }
        this.editDragEntity = null;
        this.dragMode = 'none';
        return;
      }

      if (this.dragMode === 'pan' && !this.didDrag) {
        const hit = this.raycastScreen(x, y);
        this.callbacks.onInteract?.(hit, x, y);
      }
      this.dragMode = 'none';
    };

    let mouseDown = false;
    this.canvas.addEventListener('mousedown', (e) => { if (e.button === 0) { mouseDown = true; onPointerDown(e.clientX, e.clientY); } });
    window.addEventListener('mousemove', (e) => { if (mouseDown || this.placementSpec) onPointerMove(e.clientX, e.clientY); });
    window.addEventListener('mouseup', (e) => { if (mouseDown) { mouseDown = false; onPointerUp(e.clientX, e.clientY); } });
    this.canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.zoom - e.deltaY * 0.0012));
      this.updateCameraTransform();
    }, { passive: false });

    this.canvas.addEventListener('touchstart', (e) => {
      e.preventDefault();
      if (e.touches.length >= 2) {
        this.dragMode = 'pinch';
        const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        this.pinchStart = { dist: Math.max(10, d), zoom: this.zoom };
        return;
      }
      if (e.touches.length === 1) onPointerDown(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });

    this.canvas.addEventListener('touchmove', (e) => {
      e.preventDefault();
      if (e.touches.length >= 2 && this.pinchStart) {
        const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        this.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.pinchStart.zoom * (d / this.pinchStart.dist)));
        this.updateCameraTransform();
        return;
      }
      if (e.touches.length === 1) onPointerMove(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });

    this.canvas.addEventListener('touchend', (e) => {
      if (e.touches.length === 0 && e.changedTouches.length > 0) {
        if (this.dragMode !== 'pinch') onPointerUp(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
        this.dragMode = 'none';
        this.pinchStart = null;
      }
    });
  }

  projectBadge(id, worldPos, text, cls = '') {
    const pos = this.worldToScreen(worldPos.x, worldPos.y, worldPos.z);
    let el = this.badgeElements.get(id);
    if (!pos.visible || pos.x < -60 || pos.x > window.innerWidth + 60 || pos.y < -60 || pos.y > window.innerHeight + 60) {
      if (el) el.style.display = 'none';
      return;
    }
    if (!el) {
      el = document.createElement('div');
      el.className = 'world-badge';
      this.badgeLayer.appendChild(el);
      this.badgeElements.set(id, el);
    }
    el.style.display = 'block';
    el.style.transform = `translate(-50%, -100%) translate(${Math.round(pos.x)}px, ${Math.round(pos.y)}px)`;
    el.className = `world-badge ${cls}`;
    if (el.textContent !== text) el.textContent = text;
  }

  hideBadge(id) {
    const el = this.badgeElements.get(id);
    if (el) el.style.display = 'none';
  }

  renderFrame() {
    const dt = Math.min(0.05, this.clock.getDelta());
    const t = this.clock.elapsedTime;
    const now = Date.now();
    const st = this.engine.state;

    // Gentle animated flowing river
    if (this.waterTex) this.waterTex.offset.x += dt * 0.08;

    // Subtle forest sway
    for (const n of this.sceneryAnimNodes) {
      if (n.name.includes('sway')) n.rotation.z = Math.sin(t * 1.6) * 0.04;
    }

    // 1. Plots (only show subtle badge when ready — keeps map clean like Hay Day!)
    for (const plot of st.plots) {
      this.updatePlotVisual(plot);
      if (plot.cropId) {
        const prog = this.engine.getCropProgress(plot, now);
        if (prog.ready) this.projectBadge(plot.id, new THREE.Vector3(plot.gx, 1.25, plot.gz), '🌾', 'sparkle');
        else this.hideBadge(plot.id);
      } else {
        this.hideBadge(plot.id);
      }
    }

    // 2. Orchards
    for (const orch of st.orchards) {
      this.updateOrchardVisual(orch);
      const prog = this.engine.getOrchardProgress(orch, now);
      if (orch.withered) this.projectBadge(orch.uid, new THREE.Vector3(orch.gx, 2.2, orch.gz), '🍂', 'warn');
      else if (prog.ready) this.projectBadge(orch.uid, new THREE.Vector3(orch.gx, 2.3, orch.gz), '🍎', 'sparkle');
      else this.hideBadge(orch.uid);
    }

    // 3. Animal Pens
    for (const pen of st.pens) {
      this.updatePenVisual(pen);
      const entry = this.entityGroups.get(pen.uid);
      if (!entry) continue;
      let readyCnt = 0;
      for (const ah of entry.animalHolders) {
        const { ani, holder } = ah;
        const { baseX, baseZ, phase } = holder.userData;
        if (ani.status === 'eating') {
          holder.rotation.x = Math.sin(t * 10 + phase) * 0.25;
          holder.position.y = 0.12;
        } else if (ani.status === 'producing') {
          holder.rotation.x = 0;
          holder.position.x = baseX + Math.sin(t * 0.8 + phase) * 0.22;
          holder.position.z = baseZ + Math.cos(t * 0.6 + phase) * 0.18;
          holder.rotation.y = Math.atan2(Math.cos(t * 0.8 + phase), -Math.sin(t * 0.6 + phase));
        } else if (ani.status === 'ready') {
          readyCnt++;
          holder.rotation.x = 0;
          holder.position.y = 0.12 + Math.abs(Math.sin(t * 4 + phase)) * 0.12;
        } else {
          holder.rotation.x = 0;
          holder.position.y = 0.12;
        }
      }
      if (readyCnt > 0) {
        this.projectBadge(pen.uid, new THREE.Vector3(pen.gx, 1.55, pen.gz), `🧺 ${readyCnt}`, 'ready');
      } else {
        this.hideBadge(pen.uid);
      }
    }

    // 4. Machines (construction tent countdown OR anim_* motion + ready badge)
    for (const m of st.machines) {
      const entry = this.entityGroups.get(m.uid);
      if (!entry) continue;
      if (m.built === false) {
        const rem = Math.max(0, Math.ceil(((m.buildFinishAt || 0) - now) / 1000));
        this.projectBadge(m.uid, new THREE.Vector3(m.gx, 2.2, m.gz), rem > 0 ? `🔨 ${rem}s` : '🎁 Mở hộp!', rem > 0 ? 'timer' : 'ready');
        continue;
      }
      if (m.queue.length > 0) {
        for (const n of entry.animNodes) {
          if (n.name.includes('gear') || n.name.includes('rotor') || n.name.includes('fan')) n.rotation.y += dt * 3.5;
          else n.position.y = Math.sin(t * 6) * 0.04;
        }
      }
      if (m.ready.length > 0) this.projectBadge(m.uid, new THREE.Vector3(m.gx, 2.3, m.gz), `📦 x${m.ready.length}`, 'ready');
      else this.hideBadge(m.uid);
    }

    // 5. Decorations
    for (const d of st.decorations) {
      const entry = this.entityGroups.get(d.uid);
      if (!entry) continue;
      for (const n of entry.animNodes) {
        if (n.name.includes('rotor')) n.rotation.z += dt * 1.4;
        else if (n.name.includes('sway') || n.name.includes('flag')) n.rotation.z = Math.sin(t * 2.2) * 0.08;
      }
    }

    // 6. Truck & Boat & Mystery Box
    if (this.truckMesh && this.truckAnim.active) {
      this.truckAnim.t += dt;
      if (this.truckAnim.t < 3.2) this.truckMesh.position.x = -3.2 + this.truckAnim.t * 6.5;
      else if (this.truckAnim.t < 6.4) this.truckMesh.position.x = 17.6 - (this.truckAnim.t - 3.2) * 6.5;
      else { this.truckMesh.position.x = -3.2; this.truckAnim.active = false; }
    }
    if (this.boatMesh) {
      this.boatMesh.position.y = 0.05 + Math.sin(t * 2.1) * 0.06;
      if (this.boatAnim.state === 'departing') {
        this.boatAnim.x += dt * 4.5;
        if (this.boatAnim.x > 22) this.boatAnim.state = 'gone';
      } else if (this.boatAnim.state === 'arriving') {
        this.boatAnim.x -= dt * 4.5;
        if (this.boatAnim.x <= -3) { this.boatAnim.x = -3; this.boatAnim.state = 'docked'; }
      }
      this.boatMesh.position.x = this.boatAnim.x;
      this.boatMesh.visible = this.boatAnim.state !== 'gone';
    }
    if (this.mysteryMesh && this.mysteryMesh.visible) {
      this.mysteryMesh.rotation.y = t * 1.2;
      this.mysteryMesh.position.y = Math.sin(t * 3) * 0.08;
    }

    this.renderer.render(this.scene, this.camera);
  }
}
