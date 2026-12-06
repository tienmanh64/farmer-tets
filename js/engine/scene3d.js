/**
 * Farmers 3D — True Three.js WebGL Isometric 3D Scene Engine
 * Loads and renders ALL 479 .glb models via GLTFLoader with caching,
 * animates anim_* nodes on machines/decorations, animates 3D animals,
 * 3D Delivery Truck, 3D Cargo Boat, swipe-to-plant/harvest, and Edit Mode drag!
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import {
  CROP_MODELS, TREE_MODELS, BUSH_MODELS, ANIMAL_MODELS, MACHINE_MODELS, DECOR_MODELS,
} from '../data/model-paths.js';
import { ANIMAL_BY_ID, CROP_BY_ID, MACHINE_BY_ID, TREE_BY_ID, BUSH_BY_ID } from '../data/catalog.js';

export class FarmScene3D {
  constructor(canvas, badgeLayer, engine, callbacks) {
    this.canvas = canvas;
    this.badgeLayer = badgeLayer;
    this.engine = engine;
    this.callbacks = callbacks || {};

    this.loader = new GLTFLoader();
    this.modelCache = new Map(); // path -> Promise<THREE.Group>
    this.entityGroups = new Map(); // uid -> { root, kind, meta, modelKey, animNodes }
    this.pickables = [];
    this.badgeElements = new Map();

    // Camera rig (isometric-style angle)
    this.target = new THREE.Vector3(0, 0, 0.5);
    this.camDist = 23;
    this.minDist = 11;
    this.maxDist = 38;
    this.camOffsetDir = new THREE.Vector3(0.68, 0.72, 0.68).normalize();

    // Input & interaction state
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    this.dragMode = 'none'; // none | pan | swipe | pinch | editMove
    this.downPos = { x: 0, y: 0 };
    this.didDrag = false;
    this.swipedPlots = new Set();
    this.editDragEntity = null;
    this.pinchStart = null;

    // Animated vehicles
    this.truckMesh = null;
    this.truckAnim = { active: false, t: 0 };
    this.boatMesh = null;
    this.boatAnim = { state: 'docked', x: -2 };
    this.mysteryMesh = null;
    this.waterMesh = null;

    this.clock = new THREE.Clock();
    this.initRenderer();
    this.buildEnvironment();
    this.bindInputs();
    this.syncAllEntities();
  }

  initRenderer() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#87d6ff');
    this.scene.fog = new THREE.Fog('#b9e9ff', 36, 78);

    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(34, w / Math.max(1, h), 0.5, 140);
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
    this.renderer.toneMappingExposure = 1.08;

    // Warm sunlit farm lighting
    const hemi = new THREE.HemisphereLight('#fffdf2', '#5ea634', 0.95);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight('#fff5db', 1.45);
    sun.position.set(16, 26, 12);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.near = 4;
    sun.shadow.camera.far = 65;
    const d = 18;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    sun.shadow.bias = -0.0005;
    this.scene.add(sun);
  }

  resize() {
    const w = window.innerWidth;
    const h = Math.max(1, window.innerHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  updateCameraTransform() {
    this.target.x = Math.max(-10, Math.min(10, this.target.x));
    this.target.z = Math.max(-8, Math.min(8, this.target.z));
    this.camera.position.copy(this.target).addScaledVector(this.camOffsetDir, this.camDist);
    this.camera.lookAt(this.target);
  }

  buildEnvironment() {
    // Main lush meadow island
    const grass = new THREE.Mesh(
      new THREE.BoxGeometry(36, 1.2, 30),
      new THREE.MeshStandardMaterial({ color: '#78c83c', roughness: 0.92 })
    );
    grass.position.set(0, -0.6, 0);
    grass.receiveShadow = true;
    this.scene.add(grass);

    // Subtle farm center lawn patch
    const centerGrass = new THREE.Mesh(
      new THREE.PlaneGeometry(22, 17),
      new THREE.MeshStandardMaterial({ color: '#86d646', roughness: 0.95 })
    );
    centerGrass.rotation.x = -Math.PI / 2;
    centerGrass.position.set(0, 0.005, 0);
    centerGrass.receiveShadow = true;
    this.scene.add(centerGrass);

    // Dirt road along south edge for 3D Delivery Truck
    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(36, 2.2),
      new THREE.MeshStandardMaterial({ color: '#d4a36a', roughness: 0.95 })
    );
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0.015, 8.8);
    road.receiveShadow = true;
    this.scene.add(road);

    // Flowing River along north edge for 3D Cargo Boat
    this.waterMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 4.8),
      new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.28, metalness: 0.12 })
    );
    this.waterMesh.rotation.x = -Math.PI / 2;
    this.waterMesh.position.set(0, 0.02, -10.8);
    this.scene.add(this.waterMesh);

    // Wooden Boat Dock (clickable -> opens Boat Orders)
    const dock = new THREE.Group();
    const dockDeck = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.25, 2.2),
      new THREE.MeshStandardMaterial({ color: '#a16207', roughness: 0.85 })
    );
    dockDeck.position.set(-2, 0.18, -8.3);
    dockDeck.castShadow = true;
    dockDeck.receiveShadow = true;
    dock.add(dockDeck);
    dock.userData = { interactType: 'boat_dock' };
    this.scene.add(dock);
    this.pickables.push(dockDeck);
    dockDeck.userData = { interactType: 'boat_dock' };

    // Fishing Pond (clickable -> opens Fishing Area)
    const pond = new THREE.Mesh(
      new THREE.CylinderGeometry(2.1, 2.2, 0.08, 24),
      new THREE.MeshStandardMaterial({ color: '#0ea5e9', roughness: 0.25 })
    );
    pond.position.set(9.2, 0.02, 5.2);
    pond.userData = { interactType: 'fishing_pond' };
    this.scene.add(pond);
    this.pickables.push(pond);

    // Stylized Silo & Barn & Farmhouse landmarks (clickable -> Storage)
    this.buildLandmarks();
    this.buildTruck();
    this.buildBoat();
    this.buildMysteryBox();
  }

  buildLandmarks() {
    // Red Barn (clicks -> Barn storage)
    const barn = new THREE.Group();
    const barnBody = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 2.0, 2.2),
      new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.78 })
    );
    barnBody.position.y = 1.0;
    barnBody.castShadow = true;
    barnBody.receiveShadow = true;
    const barnRoof = new THREE.Mesh(
      new THREE.ConeGeometry(2.1, 1.3, 4),
      new THREE.MeshStandardMaterial({ color: '#7c2d12', roughness: 0.85 })
    );
    barnRoof.position.y = 2.6;
    barnRoof.rotation.y = Math.PI / 4;
    barnRoof.castShadow = true;
    barn.add(barnBody, barnRoof);
    barn.position.set(-8.2, 0, -6.4);
    barn.traverse((c) => { c.userData = { interactType: 'storage_barn' }; });
    this.scene.add(barn);
    this.pickables.push(barnBody, barnRoof);

    // Silver-Blue Silo (clicks -> Silo storage)
    const silo = new THREE.Group();
    const siloCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 1.0, 3.0, 18),
      new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.5, metalness: 0.25 })
    );
    siloCyl.position.y = 1.5;
    siloCyl.castShadow = true;
    const siloCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.95, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: '#0284c7', roughness: 0.45 })
    );
    siloCap.position.y = 3.0;
    siloCap.castShadow = true;
    silo.add(siloCyl, siloCap);
    silo.position.set(-5.4, 0, -6.6);
    silo.traverse((c) => { c.userData = { interactType: 'storage_silo' }; });
    this.scene.add(silo);
    this.pickables.push(siloCyl, siloCap);

    // Truck Order Board near road
    const board = new THREE.Group();
    const post = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 1.4, 0.22),
      new THREE.MeshStandardMaterial({ color: '#78350f' })
    );
    post.position.y = 0.7;
    const panel = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 1.0, 0.16),
      new THREE.MeshStandardMaterial({ color: '#d97706' })
    );
    panel.position.y = 1.35;
    panel.castShadow = true;
    board.add(post, panel);
    board.position.set(-5.8, 0, 7.1);
    board.traverse((c) => { c.userData = { interactType: 'truck_board' }; });
    this.scene.add(board);
    this.pickables.push(panel);
  }

  buildTruck() {
    const g = new THREE.Group();
    const cab = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 0.95, 1.05),
      new THREE.MeshStandardMaterial({ color: '#ea580c', roughness: 0.5 })
    );
    cab.position.set(0.75, 0.75, 0);
    cab.castShadow = true;
    const bed = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 0.7, 1.1),
      new THREE.MeshStandardMaterial({ color: '#b45309', roughness: 0.8 })
    );
    bed.position.set(-0.55, 0.65, 0);
    bed.castShadow = true;
    const wheelGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.18, 12);
    const wheelMat = new THREE.MeshStandardMaterial({ color: '#1e293b' });
    [[-0.9, 0.28, 0.56], [-0.9, 0.28, -0.56], [0.8, 0.28, 0.56], [0.8, 0.28, -0.56]].forEach(([x, y, z]) => {
      const w = new THREE.Mesh(wheelGeo, wheelMat);
      w.rotation.x = Math.PI / 2;
      w.position.set(x, y, z);
      g.add(w);
    });
    g.add(cab, bed);
    g.position.set(-3.2, 0, 8.8);
    g.traverse((c) => { c.userData = { interactType: 'truck_board' }; });
    this.scene.add(g);
    this.pickables.push(cab, bed);
    this.truckMesh = g;
  }

  buildBoat() {
    const g = new THREE.Group();
    const hull = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 0.7, 1.5),
      new THREE.MeshStandardMaterial({ color: '#92400e', roughness: 0.8 })
    );
    hull.position.y = 0.35;
    hull.castShadow = true;
    const cabin = new THREE.Mesh(
      new THREE.BoxGeometry(1.2, 0.9, 1.1),
      new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.6 })
    );
    cabin.position.set(-0.6, 1.05, 0);
    cabin.castShadow = true;
    const roof = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 0.18, 1.25),
      new THREE.MeshStandardMaterial({ color: '#0284c7' })
    );
    roof.position.set(-0.6, 1.55, 0);
    g.add(hull, cabin, roof);
    g.position.set(-2, 0.05, -10.5);
    g.traverse((c) => { c.userData = { interactType: 'boat_dock' }; });
    this.scene.add(g);
    this.pickables.push(hull, cabin);
    this.boatMesh = g;
  }

  buildMysteryBox() {
    const g = new THREE.Group();
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.65, 0.75),
      new THREE.MeshStandardMaterial({ color: '#f59e0b', roughness: 0.4, metalness: 0.2 })
    );
    box.position.y = 0.35;
    box.castShadow = true;
    const ribbon = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 0.16, 0.8),
      new THREE.MeshStandardMaterial({ color: '#dc2626' })
    );
    ribbon.position.y = 0.5;
    g.add(box, ribbon);
    g.traverse((c) => { c.userData = { interactType: 'mystery_box' }; });
    this.scene.add(g);
    this.pickables.push(box);
    this.mysteryMesh = g;
  }

  // ==================== GLB MODEL LOADER & CACHE ====================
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
            const norm = 1.0 / maxDim;
            root.scale.setScalar(norm);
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
      clone.traverse((n) => {
        if (n.name && n.name.startsWith('anim_')) animNodes.push(n);
      });
      return { mesh: clone, animNodes };
    });
  }

  // ==================== SYNC ALL GAME ENTITIES INTO 3D SCENE ====================
  clearDynamicEntities() {
    for (const [, entry] of this.entityGroups) {
      this.scene.remove(entry.root);
    }
    this.entityGroups.clear();
    for (const [, el] of this.badgeElements) el.remove();
    this.badgeElements.clear();
    // Keep only static environment pickables
    this.pickables = this.pickables.filter((p) => !p.userData?.dynamic);
  }

  syncAllEntities() {
    this.clearDynamicEntities();
    const st = this.engine.state;

    // 1. Plots + Crops (6-stage GLB)
    for (const plot of st.plots) {
      const root = new THREE.Group();
      root.position.set(plot.gx, 0, plot.gz);
      const soil = new THREE.Mesh(
        new THREE.BoxGeometry(1.26, 0.14, 1.26),
        new THREE.MeshStandardMaterial({ color: '#7c4a21', roughness: 0.96 })
      );
      soil.position.y = 0.07;
      soil.receiveShadow = true;
      soil.userData = { interactType: 'plot', uid: plot.id, dynamic: true };
      const rim = new THREE.Mesh(
        new THREE.BoxGeometry(1.34, 0.08, 1.34),
        new THREE.MeshStandardMaterial({ color: '#a16207', roughness: 0.9 })
      );
      rim.position.y = 0.04;
      root.add(rim, soil);
      const cropHolder = new THREE.Group();
      cropHolder.position.y = 0.14;
      root.add(cropHolder);
      this.scene.add(root);
      this.pickables.push(soil);
      this.entityGroups.set(plot.id, {
        root, kind: 'plot', uid: plot.id, holder: cropHolder, modelKey: null, animNodes: [],
      });
      this.updatePlotVisual(plot);
    }

    // 2. Fruit Trees & Bushes (6-stage GLB)
    for (const orch of st.orchards) {
      const root = new THREE.Group();
      root.position.set(orch.gx, 0, orch.gz);
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(0.75, 0.82, 0.12, 12),
        new THREE.MeshStandardMaterial({ color: '#6b4226', roughness: 0.95 })
      );
      base.position.y = 0.06;
      base.userData = { interactType: 'orchard', uid: orch.uid, dynamic: true };
      const holder = new THREE.Group();
      holder.position.y = 0.1;
      root.add(base, holder);
      this.scene.add(root);
      this.pickables.push(base);
      this.entityGroups.set(orch.uid, {
        root, kind: 'orchard', uid: orch.uid, holder, modelKey: null, animNodes: [],
      });
      this.updateOrchardVisual(orch);
    }

    // 3. Animal Pens + 3-stage 3D Animals
    for (const pen of st.pens) {
      const root = new THREE.Group();
      root.position.set(pen.gx, 0, pen.gz);
      root.rotation.y = pen.rot || 0;
      const floor = new THREE.Mesh(
        new THREE.BoxGeometry(3.0, 0.12, 2.8),
        new THREE.MeshStandardMaterial({ color: '#c4a46a', roughness: 0.95 })
      );
      floor.position.y = 0.06;
      floor.receiveShadow = true;
      floor.userData = { interactType: 'pen', uid: pen.uid, dynamic: true };
      root.add(floor);

      // Cute wooden fence perimeter
      const fenceMat = new THREE.MeshStandardMaterial({ color: '#92400e', roughness: 0.85 });
      const railPositions = [
        [0, 0.36, -1.35, 3.0, 0.12, 0.12],
        [0, 0.36, 1.35, 3.0, 0.12, 0.12],
        [-1.45, 0.36, 0, 0.12, 0.12, 2.7],
        [1.45, 0.36, 0, 0.12, 0.12, 2.7],
      ];
      railPositions.forEach(([x, y, z, sx, sy, sz]) => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), fenceMat);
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
      this.entityGroups.set(pen.uid, {
        root, kind: 'pen', uid: pen.uid, pen, animalHolders, animNodes: [],
      });
      this.updatePenVisual(pen);
    }

    // 4. Production Machines (all 53 GLBs)
    for (const m of st.machines) {
      const root = new THREE.Group();
      root.position.set(m.gx, 0, m.gz);
      root.rotation.y = m.rot || 0;
      const pad = new THREE.Mesh(
        new THREE.BoxGeometry(2.1, 0.14, 2.1),
        new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.9 })
      );
      pad.position.y = 0.07;
      pad.receiveShadow = true;
      pad.userData = { interactType: 'machine', uid: m.uid, dynamic: true };
      const holder = new THREE.Group();
      holder.position.y = 0.14;
      root.add(pad, holder);
      this.scene.add(root);
      this.pickables.push(pad);

      const entry = { root, kind: 'machine', uid: m.uid, machine: m, holder, animNodes: [] };
      this.entityGroups.set(m.uid, entry);

      const mInfo = MACHINE_MODELS[m.machineId];
      if (mInfo) {
        this.loadGLB(mInfo.path, 2.15).then((res) => {
          if (!res || !this.entityGroups.has(m.uid)) return;
          res.mesh.traverse((c) => {
            if (c.isMesh) {
              c.userData = { interactType: 'machine', uid: m.uid, dynamic: true };
              this.pickables.push(c);
            }
          });
          holder.add(res.mesh);
          entry.animNodes = res.animNodes;
        });
      }
    }

    // 5. Decorations (all 60 GLBs)
    for (const d of st.decorations) {
      const root = new THREE.Group();
      root.position.set(d.gx, 0, d.gz);
      root.rotation.y = d.rot || 0;
      const pad = new THREE.Mesh(
        new THREE.CylinderGeometry(0.65, 0.7, 0.06, 10),
        new THREE.MeshStandardMaterial({ color: '#65a30d', transparent: true, opacity: 0.25 })
      );
      pad.position.y = 0.03;
      pad.userData = { interactType: 'decor', uid: d.uid, dynamic: true };
      const holder = new THREE.Group();
      root.add(pad, holder);
      this.scene.add(root);
      this.pickables.push(pad);

      const entry = { root, kind: 'decor', uid: d.uid, holder, animNodes: [] };
      this.entityGroups.set(d.uid, entry);

      const dInfo = DECOR_MODELS[d.decorId];
      if (dInfo) {
        this.loadGLB(dInfo.path, 1.55).then((res) => {
          if (!res || !this.entityGroups.has(d.uid)) return;
          res.mesh.traverse((c) => {
            if (c.isMesh) {
              c.userData = { interactType: 'decor', uid: d.uid, dynamic: true };
              this.pickables.push(c);
            }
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
      if (entry.modelKey !== 'empty') {
        entry.holder.clear();
        entry.modelKey = 'empty';
      }
      return;
    }
    const prog = this.engine.getCropProgress(plot);
    const key = `${plot.cropId}_${prog.stage}`;
    if (entry.modelKey === key) return;
    entry.modelKey = key;
    const paths = CROP_MODELS[plot.cropId];
    if (!paths || !paths[prog.stage]) return;
    const scale = 0.55 + prog.stage * 0.13;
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
    const scale = orch.kind === 'tree' ? 1.85 : 1.15;
    this.loadGLB(paths[prog.stage], scale).then((res) => {
      if (!res || entry.modelKey !== key) return;
      if (orch.withered) {
        res.mesh.traverse((c) => {
          if (c.isMesh && c.material) {
            c.material = c.material.clone();
            c.material.color.set('#8b7355');
          }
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
      const scale = st === 0 ? 0.65 : st === 1 ? 0.82 : 1.0;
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

  triggerTruckDeparture() {
    this.truckAnim = { active: true, t: 0 };
  }

  triggerBoatDeparture() {
    this.boatAnim.state = 'departing';
  }

  triggerBoatArrival() {
    this.boatAnim.state = 'arriving';
  }

  // ==================== INPUT & RAYCASTING (MOUSE + TOUCH + SWIPE + EDIT DRAG) ====================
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
      const hit = this.raycastScreen(x, y);

      if (this.engine.state.editMode && hit && ['machine', 'pen', 'orchard', 'decor', 'plot'].includes(hit.interactType)) {
        this.dragMode = 'editMove';
        this.editDragEntity = hit;
        return;
      }

      if (!this.engine.state.editMode && hit && hit.interactType === 'plot') {
        this.dragMode = 'swipe';
        this.swipedPlots.add(hit.uid);
        this.engine.interactPlot(hit.uid);
        return;
      }

      this.dragMode = 'pan';
    };

    const onPointerMove = (x, y) => {
      const dx = x - this.downPos.x;
      const dy = y - this.downPos.y;
      if (Math.hypot(dx, dy) > 6) this.didDrag = true;

      if (this.dragMode === 'swipe') {
        const hit = this.raycastScreen(x, y);
        if (hit && hit.interactType === 'plot' && !this.swipedPlots.has(hit.uid)) {
          this.swipedPlots.add(hit.uid);
          this.engine.interactPlot(hit.uid);
        }
        return;
      }

      if (this.dragMode === 'editMove' && this.editDragEntity) {
        const pt = this.screenToGround(x, y);
        const entry = this.entityGroups.get(this.editDragEntity.uid);
        if (entry) {
          entry.root.position.set(
            Math.max(-10, Math.min(10, Math.round(pt.x * 2) / 2)),
            0,
            Math.max(-8, Math.min(8, Math.round(pt.z * 2) / 2))
          );
        }
        return;
      }

      if (this.dragMode === 'pan') {
        const scale = this.camDist * 0.0018;
        // Isometric screen-space pan projected onto XZ ground
        this.target.x -= (dx + dy) * scale;
        this.target.z -= (dy - dx) * scale;
        this.updateCameraTransform();
        this.downPos = { x, y };
      }
    };

    const onPointerUp = (x, y) => {
      if (this.dragMode === 'editMove' && this.editDragEntity) {
        const entry = this.entityGroups.get(this.editDragEntity.uid);
        if (entry) {
          this.engine.moveEntity(this.editDragEntity.interactType, this.editDragEntity.uid, entry.root.position.x, entry.root.position.z);
          if (!this.didDrag) {
            this.engine.rotateEntity(this.editDragEntity.interactType, this.editDragEntity.uid);
          }
        }
        this.editDragEntity = null;
        this.dragMode = 'none';
        return;
      }

      if (this.dragMode === 'pan' && !this.didDrag) {
        const hit = this.raycastScreen(x, y);
        if (hit) this.callbacks.onInteract?.(hit);
      }
      this.dragMode = 'none';
    };

    // Mouse
    let mouseDown = false;
    this.canvas.addEventListener('mousedown', (e) => { if (e.button === 0) { mouseDown = true; onPointerDown(e.clientX, e.clientY); } });
    window.addEventListener('mousemove', (e) => { if (mouseDown) onPointerMove(e.clientX, e.clientY); });
    window.addEventListener('mouseup', (e) => { if (mouseDown) { mouseDown = false; onPointerUp(e.clientX, e.clientY); } });
    this.canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.camDist = Math.max(this.minDist, Math.min(this.maxDist, this.camDist + e.deltaY * 0.015));
      this.updateCameraTransform();
    }, { passive: false });

    // Touch (1-finger swipe/pan/drag + 2-finger pinch zoom)
    this.canvas.addEventListener('touchstart', (e) => {
      e.preventDefault();
      if (e.touches.length >= 2) {
        this.dragMode = 'pinch';
        const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        this.pinchStart = { dist: Math.max(10, d), camDist: this.camDist };
        return;
      }
      if (e.touches.length === 1) {
        onPointerDown(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: false });

    this.canvas.addEventListener('touchmove', (e) => {
      e.preventDefault();
      if (e.touches.length >= 2 && this.pinchStart) {
        const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        this.camDist = Math.max(this.minDist, Math.min(this.maxDist, this.pinchStart.camDist * (this.pinchStart.dist / Math.max(10, d))));
        this.updateCameraTransform();
        return;
      }
      if (e.touches.length === 1) {
        onPointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: false });

    this.canvas.addEventListener('touchend', (e) => {
      if (e.touches.length === 0 && e.changedTouches.length > 0) {
        if (this.dragMode !== 'pinch') {
          onPointerUp(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
        }
        this.dragMode = 'none';
        this.pinchStart = null;
      }
    });
  }

  // ==================== FLOATING 3D STATUS BADGES ====================
  projectBadge(id, worldPos, text, cls = '') {
    const v = worldPos.clone().project(this.camera);
    let el = this.badgeElements.get(id);
    if (v.z > 1 || v.x < -1.1 || v.x > 1.1 || v.y < -1.1 || v.y > 1.1) {
      if (el) el.style.display = 'none';
      return;
    }
    if (!el) {
      el = document.createElement('div');
      el.className = 'world-badge';
      this.badgeLayer.appendChild(el);
      this.badgeElements.set(id, el);
    }
    const sx = (v.x * 0.5 + 0.5) * window.innerWidth;
    const sy = (-v.y * 0.5 + 0.5) * window.innerHeight;
    el.style.display = 'block';
    el.style.transform = `translate(-50%, -100%) translate(${Math.round(sx)}px, ${Math.round(sy)}px)`;
    el.className = `world-badge ${cls}`;
    if (el.textContent !== text) el.textContent = text;
  }

  hideBadge(id) {
    const el = this.badgeElements.get(id);
    if (el) el.style.display = 'none';
  }

  // ==================== MAIN ANIMATION LOOP ====================
  renderFrame() {
    const dt = Math.min(0.05, this.clock.getDelta());
    const t = this.clock.elapsedTime;
    const now = Date.now();
    const st = this.engine.state;

    // 1. Update Plots & Orchards real-time stages & badges
    for (const plot of st.plots) {
      this.updatePlotVisual(plot);
      if (plot.cropId) {
        const prog = this.engine.getCropProgress(plot, now);
        if (prog.ready) {
          this.projectBadge(plot.id, new THREE.Vector3(plot.gx, 1.35, plot.gz), '✨ Thu hoạch', 'ready');
        } else {
          this.projectBadge(plot.id, new THREE.Vector3(plot.gx, 1.15, plot.gz), `${prog.remainSec}s`, 'timer');
        }
      } else {
        this.hideBadge(plot.id);
      }
    }

    for (const orch of st.orchards) {
      this.updateOrchardVisual(orch);
      const prog = this.engine.getOrchardProgress(orch, now);
      if (orch.withered) {
        this.projectBadge(orch.uid, new THREE.Vector3(orch.gx, 2.2, orch.gz), '🍂 Đã héo', 'warn');
      } else if (prog.ready) {
        const meta = orch.kind === 'tree' ? TREE_BY_ID[orch.speciesId] : BUSH_BY_ID[orch.speciesId];
        this.projectBadge(orch.uid, new THREE.Vector3(orch.gx, 2.3, orch.gz), `🍎 ${meta.productName}`, 'ready');
      } else {
        this.projectBadge(orch.uid, new THREE.Vector3(orch.gx, 2.1, orch.gz), `${prog.remainSec}s`, 'timer');
      }
    }

    // 2. Animate 3D Animals inside pens (real eating bob, gentle wander, status badge)
    for (const pen of st.pens) {
      this.updatePenVisual(pen);
      const entry = this.entityGroups.get(pen.uid);
      if (!entry) continue;
      let readyCnt = 0;
      let hungryCnt = 0;
      let eatingCnt = 0;
      for (const ah of entry.animalHolders) {
        const { ani, holder } = ah;
        const { baseX, baseZ, phase } = holder.userData;
        if (ani.status === 'eating') {
          eatingCnt++;
          holder.rotation.x = Math.sin(t * 10 + phase) * 0.25; // real eating nod!
          holder.position.y = 0.12;
        } else if (ani.status === 'producing') {
          holder.rotation.x = 0;
          holder.position.x = baseX + Math.sin(t * 0.8 + phase) * 0.22;
          holder.position.z = baseZ + Math.cos(t * 0.6 + phase) * 0.18;
          holder.rotation.y = Math.atan2(Math.cos(t * 0.8 + phase), -Math.sin(t * 0.6 + phase));
        } else if (ani.status === 'ready') {
          readyCnt++;
          holder.rotation.x = 0;
          holder.position.y = 0.12 + Math.abs(Math.sin(t * 4 + phase)) * 0.14;
        } else {
          hungryCnt++;
          holder.rotation.x = 0;
          holder.position.y = 0.12;
        }
      }
      const meta = ANIMAL_BY_ID[pen.animalId];
      if (readyCnt > 0) {
        this.projectBadge(pen.uid, new THREE.Vector3(pen.gx, 1.65, pen.gz), `✨ Thu ${meta.productName} (${readyCnt})`, 'ready');
      } else if (eatingCnt > 0) {
        this.projectBadge(pen.uid, new THREE.Vector3(pen.gx, 1.55, pen.gz), `🍽️ Đang ăn...`, 'timer');
      } else if (hungryCnt > 0) {
        this.projectBadge(pen.uid, new THREE.Vector3(pen.gx, 1.55, pen.gz), `🌾 Đói (${hungryCnt})`, 'warn');
      } else {
        this.projectBadge(pen.uid, new THREE.Vector3(pen.gx, 1.55, pen.gz), `⏳ Đang tạo ${meta.productName}`, 'timer');
      }
    }

    // 3. Animate 3D Machines (`anim_*` nodes rotate/bob when queue active!)
    for (const m of st.machines) {
      const entry = this.entityGroups.get(m.uid);
      if (!entry) continue;
      const working = m.queue.length > 0;
      if (working) {
        for (const n of entry.animNodes) {
          if (n.name.includes('gear') || n.name.includes('rotor') || n.name.includes('fan')) {
            n.rotation.y += dt * 3.5;
          } else {
            n.position.y = Math.sin(t * 6) * 0.04;
          }
        }
      }
      if (m.ready.length > 0) {
        this.projectBadge(m.uid, new THREE.Vector3(m.gx, 2.35, m.gz), `📦 Thu x${m.ready.length}`, 'ready');
      } else if (working) {
        const rem = Math.max(1, Math.ceil((m.queue[0].finishAt - now) / 1000));
        this.projectBadge(m.uid, new THREE.Vector3(m.gx, 2.25, m.gz), `⚙️ ${rem}s`, 'timer');
      } else {
        this.hideBadge(m.uid);
      }
    }

    // 4. Animate 3D Decorations (windmill rotor, flags, sway)
    for (const d of st.decorations) {
      const entry = this.entityGroups.get(d.uid);
      if (!entry) continue;
      for (const n of entry.animNodes) {
        if (n.name.includes('rotor')) n.rotation.z += dt * 1.4;
        else if (n.name.includes('sway') || n.name.includes('flag')) n.rotation.z = Math.sin(t * 2.2) * 0.08;
      }
    }

    // 5. Animate 3D Delivery Truck
    if (this.truckMesh && this.truckAnim.active) {
      this.truckAnim.t += dt;
      if (this.truckAnim.t < 3.2) {
        this.truckMesh.position.x = -3.2 + this.truckAnim.t * 6.5;
      } else if (this.truckAnim.t < 6.4) {
        this.truckMesh.position.x = 17.6 - (this.truckAnim.t - 3.2) * 6.5;
      } else {
        this.truckMesh.position.x = -3.2;
        this.truckAnim.active = false;
      }
    }

    // 6. Animate 3D Cargo Boat
    if (this.boatMesh) {
      this.boatMesh.position.y = 0.05 + Math.sin(t * 2.1) * 0.06;
      if (this.boatAnim.state === 'departing') {
        this.boatAnim.x += dt * 4.5;
        if (this.boatAnim.x > 20) this.boatAnim.state = 'gone';
      } else if (this.boatAnim.state === 'arriving') {
        this.boatAnim.x -= dt * 4.5;
        if (this.boatAnim.x <= -2) { this.boatAnim.x = -2; this.boatAnim.state = 'docked'; }
      }
      this.boatMesh.position.x = this.boatAnim.x;
      this.boatMesh.visible = this.boatAnim.state !== 'gone';
    }

    // 7. Animate Mystery Box gently bobbing
    if (this.mysteryMesh && this.mysteryMesh.visible) {
      this.mysteryMesh.rotation.y = t * 1.2;
      this.mysteryMesh.position.y = Math.sin(t * 3) * 0.08;
    }

    this.renderer.render(this.scene, this.camera);
  }
}
