/**
 * Farmers 3D — Complete Real Gameplay Engine (Sections II–XII)
 * Every action mutates real state, validates Silo/Barn capacity & unlock levels,
 * computes real-time elapsed timers (offline-safe), and auto-saves to Storage.
 */
import {
  CROPS, FRUIT_TREES, BUSHES, ANIMALS, MACHINES, RECIPES, DECORATIONS,
  UPGRADE_ITEMS, FISH_SPECIES, PETS_CATALOG, LAND_ZONES, LOGIN_REWARDS,
  WHEEL_PRIZES, ACHIEVEMENTS, ALL_ITEMS,
  CROP_BY_ID, TREE_BY_ID, BUSH_BY_ID, ANIMAL_BY_ID, MACHINE_BY_ID, RECIPE_BY_ID, DECOR_BY_ID,
} from '../data/catalog.js';
import { saveGameState, loadLocalGameState, recoverFromIndexedDB, clearAllSaves } from './storage.js';
import { SFX } from './audio.js';

export function xpRequiredForLevel(level) {
  return Math.floor(40 * Math.pow(level, 1.38));
}

export function createInitialState() {
  const now = Date.now();
  // 12 starter plots (4x3 grid) — first 4 pre-planted with wheat so player can immediately harvest/try
  const plots = [];
  let pid = 1;
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      const prePlanted = row === 0;
      plots.push({
        id: `plot_${pid++}`,
        gx: -4 + col * 1.45,
        gz: -2 + row * 1.45,
        cropId: prePlanted ? 'wheat' : null,
        plantedAt: prePlanted ? now - 16000 : 0, // ready to harvest right away!
      });
    }
  }

  // Starter machines: Feed Mill + Bakery
  const machines = [
    {
      uid: 'mach_feed_mill_1',
      machineId: 'feed_mill',
      gx: -5.5,
      gz: 3.5,
      rot: 0,
      slots: 2,
      queue: [],
      ready: [],
    },
    {
      uid: 'mach_bakery_1',
      machineId: 'bakery',
      gx: -1.2,
      gz: 3.8,
      rot: 0,
      slots: 2,
      queue: [],
      ready: [],
    },
  ];

  // Starter Animal Pen: Chicken Coop with 2 adult chickens (1 hungry, 1 ready)
  const pens = [
    {
      uid: 'pen_chicken_1',
      animalId: 'chicken',
      gx: 3.8,
      gz: -2.0,
      rot: 0,
      animals: [
        { uid: 'ani_1', stage: 2, status: 'hungry', stateAt: now, bornAt: now - 600000 },
        { uid: 'ani_2', stage: 2, status: 'ready', stateAt: now - 35000, bornAt: now - 600000 },
      ],
    },
  ];

  // Starter Trees & Bushes (1 apple tree growing)
  const orchards = [
    {
      uid: 'orch_1',
      kind: 'tree',
      speciesId: 'apple_tree',
      gx: 4.5,
      gz: 3.2,
      plantedAt: now - 65000,
      harvestsDone: 0,
      revived: false,
      withered: false,
    },
  ];

  // Starter Decorations from the 60 GLB pack
  const decorations = [
    { uid: 'dec_1', decorId: 'farm_sign', gx: -7.5, gz: -4.2, rot: 0.3 },
    { uid: 'dec_2', decorId: 'water_well', gx: 1.5, gz: -5.2, rot: 0 },
    { uid: 'dec_3', decorId: 'decorative_windmill', gx: 7.2, gz: -4.8, rot: 0 },
    { uid: 'dec_4', decorId: 'haystack', gx: 6.5, gz: -1.5, rot: 0.4 },
    { uid: 'dec_5', decorId: 'flower_bed', gx: -7.2, gz: 0.5, rot: 0 },
    { uid: 'dec_6', decorId: 'wood_fence', gx: -5.2, gz: -3.6, rot: 0 },
  ];

  const st = {
    farmName: 'Nông Trại 3D',
    level: 1,
    xp: 0,
    coins: 450,
    diamonds: 20,
    siloCap: 70,
    barnCap: 70,
    siloLevel: 1,
    barnLevel: 1,
    inv: {
      wheat: 8,
      corn: 5,
      soybean: 4,
      chicken_feed: 4,
      egg: 2,
      bread: 1,
      nail: 2,
      screw: 2,
      wood_panel: 2,
      bolt: 2,
      plank: 2,
      duct_tape: 2,
      land_deed: 1,
      mallet: 1,
      saw: 2,
      axe: 2,
      red_lure: 2,
    },
    plots,
    machines,
    pens,
    orchards,
    decorations,
    unlockedZones: [],
    pets: [],
    truckOrders: [],
    truckDeliveringUntil: 0,
    boat: {
      status: 'docked', // docked | departed
      departedUntil: 0,
      crates: [],
    },
    roadsideShop: [null, null, null, null, null, null],
    neighborShop: [
      { id: 'nb_1', seller: 'Bác Ba', itemId: 'corn', qty: 4, price: 24, bought: false },
      { id: 'nb_2', seller: 'Cô Lan', itemId: 'soybean', qty: 3, price: 28, bought: false },
      { id: 'nb_3', seller: 'Chú Tư', itemId: 'egg', qty: 3, price: 45, bought: false },
      { id: 'nb_4', seller: 'Anh Minh', itemId: 'saw', qty: 1, price: 32, bought: false },
    ],
    visitor: null,
    mysteryBox: { active: true, gx: -6.5, gz: 5.2, respawnAt: 0 },
    loginStreak: 0,
    lastLoginDay: '',
    lastFreeWheelDay: '',
    claimedAchievements: [],
    quests: [
      { id: 'q_1', title: 'Thu hoạch 4 ô Lúa mì', stat: 'harvestCount', target: 4, rewardCoins: 80, rewardXp: 20, claimed: false },
      { id: 'q_2', title: 'Thu hoạch 1 Trứng Gà và cho Gà ăn', stat: 'animalFeedCount', target: 1, rewardCoins: 90, rewardXp: 25, claimed: false },
      { id: 'q_3', title: 'Chế biến 1 Bánh Mì hoặc Thức Ăn', stat: 'craftCount', target: 1, rewardCoins: 110, rewardXp: 30, claimed: false },
      { id: 'q_4', title: 'Giao 1 đơn hàng Xe Tải', stat: 'truckCount', target: 1, rewardCoins: 140, rewardXp: 35, claimed: false },
    ],
    stats: {
      harvestCount: 0,
      plantCount: 0,
      animalHarvestCount: 0,
      animalFeedCount: 0,
      craftCount: 0,
      truckCount: 0,
      boatCount: 0,
      fishCount: 0,
      salesCount: 0,
    },
    selectedTool: 'harvest', // 'harvest' | 'plant:<cropId>'
    editMode: false,
    _savedAt: now,
  };

  return st;
}

export class FarmGameEngine {
  constructor() {
    this.state = null;
    this.listeners = new Set();
    this.events = []; // Transient UI/3D events (toasts, truck launch, boat launch, level up)
    this.uidCounter = Date.now() % 100000;
  }

  nextUid(prefix) {
    this.uidCounter += 1;
    return `${prefix}_${this.uidCounter}`;
  }

  onChange(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit(event = null) {
    if (event) this.events.push(event);
    for (const fn of this.listeners) fn(this.state, event);
  }

  notify(text, kind = 'info') {
    this.emit({ type: 'toast', text, kind });
  }

  init() {
    const local = loadLocalGameState();
    this.state = local ? this.normalizeState(local) : createInitialState();
    this.ensureOrders();
    this.tick(Date.now());
    this.save();

    if (!local) {
      recoverFromIndexedDB().then((rec) => {
        if (rec) {
          this.state = this.normalizeState(rec);
          this.ensureOrders();
          this.tick(Date.now());
          this.notify('Đã khôi phục tiến trình nông trại từ IndexedDB!', 'good');
          this.emit({ type: 'reload_scene' });
        }
      });
    }
    return this.state;
  }

  normalizeState(s) {
    const base = createInitialState();
    const merged = { ...base, ...s };
    merged.stats = { ...base.stats, ...(s.stats || {}) };
    merged.inv = { ...(s.inv || {}) };
    if (!Array.isArray(merged.roadsideShop) || merged.roadsideShop.length < 6) {
      merged.roadsideShop = base.roadsideShop;
    }
    return merged;
  }

  save() {
    saveGameState(this.state);
  }

  resetFarm() {
    clearAllSaves();
    this.state = createInitialState();
    this.ensureOrders();
    this.save();
    this.emit({ type: 'reload_scene' });
    this.notify('Đã tạo lại nông trại mới!', 'good');
  }

  // ==================== STORAGE (SILO & BARN) ====================
  getUsedStorage(storageType) {
    let total = 0;
    for (const [id, qty] of Object.entries(this.state.inv)) {
      if (qty > 0 && ALL_ITEMS[id]?.storage === storageType) total += qty;
    }
    return total;
  }

  getCapacity(storageType) {
    return storageType === 'silo' ? this.state.siloCap : this.state.barnCap;
  }

  canAddItem(itemId, qty = 1) {
    const item = ALL_ITEMS[itemId];
    if (!item || qty <= 0) return false;
    return this.getUsedStorage(item.storage) + qty <= this.getCapacity(item.storage);
  }

  addItem(itemId, qty = 1) {
    const item = ALL_ITEMS[itemId];
    if (!item || qty <= 0) return false;
    if (!this.canAddItem(itemId, qty)) {
      SFX.error();
      const label = item.storage === 'silo' ? 'Kho Silo (Nông sản)' : 'Kho Barn (Hàng hóa)';
      this.notify(`${label} đã đầy! Hãy bán bớt hoặc nâng cấp sức chứa.`, 'warn');
      return false;
    }
    this.state.inv[itemId] = (this.state.inv[itemId] || 0) + qty;
    return true;
  }

  consumeItem(itemId, qty = 1) {
    if ((this.state.inv[itemId] || 0) < qty) return false;
    this.state.inv[itemId] -= qty;
    if (this.state.inv[itemId] <= 0) delete this.state.inv[itemId];
    return true;
  }

  getStorageUpgradeReq(storageType) {
    const lv = storageType === 'silo' ? this.state.siloLevel : this.state.barnLevel;
    const req = lv + 1;
    if (storageType === 'silo') {
      return { items: { nail: req, screw: req, wood_panel: req }, coins: lv * 100, addCap: 30 };
    }
    return { items: { bolt: req, plank: req, duct_tape: req }, coins: lv * 100, addCap: 30 };
  }

  upgradeStorage(storageType) {
    const req = this.getStorageUpgradeReq(storageType);
    if (this.state.coins < req.coins) {
      SFX.error();
      this.notify(`Cần ${req.coins} Xu để nâng cấp kho!`, 'warn');
      return false;
    }
    for (const [id, q] of Object.entries(req.items)) {
      if ((this.state.inv[id] || 0) < q) {
        SFX.error();
        this.notify(`Thiếu ${ALL_ITEMS[id]?.name || id} (cần ${q})!`, 'warn');
        return false;
      }
    }
    this.state.coins -= req.coins;
    for (const [id, q] of Object.entries(req.items)) this.consumeItem(id, q);
    if (storageType === 'silo') {
      this.state.siloCap += req.addCap;
      this.state.siloLevel += 1;
    } else {
      this.state.barnCap += req.addCap;
      this.state.barnLevel += 1;
    }
    SFX.levelUp();
    this.save();
    this.notify(`Đã nâng cấp ${storageType === 'silo' ? 'Kho Silo' : 'Kho Barn'} (+${req.addCap} sức chứa)!`, 'good');
    this.emit({ type: 'hud' });
    return true;
  }

  // ==================== XP & LEVEL UP ====================
  addXp(amount) {
    if (amount <= 0) return;
    this.state.xp += amount;
    while (this.state.xp >= xpRequiredForLevel(this.state.level)) {
      this.state.xp -= xpRequiredForLevel(this.state.level);
      this.state.level += 1;
      const lv = this.state.level;
      const bonusCoins = lv * 75;
      const bonusDiamonds = 2;
      this.state.coins += bonusCoins;
      this.state.diamonds += bonusDiamonds;

      const unlocked = [
        ...CROPS.filter((c) => c.unlockLevel === lv).map((c) => `🌱 ${c.name}`),
        ...FRUIT_TREES.filter((t) => t.unlockLevel === lv).map((t) => `🌳 ${t.name}`),
        ...BUSHES.filter((b) => b.unlockLevel === lv).map((b) => `🫐 ${b.name}`),
        ...ANIMALS.filter((a) => a.unlockLevel === lv).map((a) => `🐾 ${a.name}`),
        ...MACHINES.filter((m) => m.unlockLevel === lv).map((m) => `🏭 ${m.name}`),
        ...LAND_ZONES.filter((z) => z.unlockLevel === lv).map((z) => `🗺️ ${z.name}`),
      ];
      SFX.levelUp();
      this.emit({ type: 'level_up', level: lv, bonusCoins, bonusDiamonds, unlocked });
    }
  }

  maybeDropUpgradeMaterial() {
    if (Math.random() > 0.16) return;
    const pool = UPGRADE_ITEMS.map((u) => u.id);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (this.canAddItem(pick, 1)) {
      this.addItem(pick, 1);
      this.notify(`Nhận thưởng vật phẩm nâng cấp: +1 ${ALL_ITEMS[pick].name}!`, 'good');
    }
  }

  // ==================== II. FIELD CROPS (6 STAGES, 1->2, NO WATERING) ====================
  getCropProgress(plot, now = Date.now()) {
    if (!plot.cropId) return { stage: -1, ready: false, remainSec: 0, pct: 0 };
    const crop = CROP_BY_ID[plot.cropId];
    if (!crop) return { stage: -1, ready: false, remainSec: 0, pct: 0 };
    const elapsed = Math.max(0, (now - plot.plantedAt) / 1000);
    const pct = Math.min(1, elapsed / crop.growSec);
    const remainSec = Math.max(0, Math.ceil(crop.growSec - elapsed));
    const stage = pct >= 1 ? 5 : Math.min(4, Math.floor(pct * 5));
    return { stage, ready: pct >= 1, remainSec, pct };
  }

  plantPlot(plotId, cropId) {
    const plot = this.state.plots.find((p) => p.id === plotId);
    const crop = CROP_BY_ID[cropId];
    if (!plot || !crop) return false;
    if (plot.cropId) return false; // already planted
    if (crop.unlockLevel > this.state.level) {
      SFX.error();
      this.notify(`${crop.name} mở khóa ở Cấp ${crop.unlockLevel}!`, 'warn');
      return false;
    }
    // Use 1 seed from Silo if available; if 0, allow buying seed with coins
    if ((this.state.inv[cropId] || 0) >= 1) {
      this.consumeItem(cropId, 1);
    } else if (this.state.coins >= crop.seedCost) {
      this.state.coins -= crop.seedCost;
    } else {
      SFX.error();
      this.notify(`Không đủ hạt giống hoặc ${crop.seedCost} Xu để gieo ${crop.name}!`, 'warn');
      return false;
    }
    plot.cropId = cropId;
    plot.plantedAt = Date.now();
    this.state.stats.plantCount += 1;
    SFX.plant();
    this.save();
    this.emit({ type: 'plot_updated', plotId });
    return true;
  }

  harvestPlot(plotId) {
    const plot = this.state.plots.find((p) => p.id === plotId);
    if (!plot || !plot.cropId) return false;
    const prog = this.getCropProgress(plot);
    if (!prog.ready) return false;
    const crop = CROP_BY_ID[plot.cropId];
    // Core Hay Day rule: 1 seed -> 2 harvested units!
    if (!this.addItem(crop.id, 2)) return false;
    plot.cropId = null;
    plot.plantedAt = 0;
    this.state.stats.harvestCount += 1;
    this.addXp(crop.xp);
    this.maybeDropUpgradeMaterial();
    SFX.harvest();
    this.save();
    this.emit({ type: 'plot_updated', plotId });
    return true;
  }

  interactPlot(plotId) {
    const plot = this.state.plots.find((p) => p.id === plotId);
    if (!plot) return false;
    if (plot.cropId) {
      const prog = this.getCropProgress(plot);
      if (prog.ready) return this.harvestPlot(plotId);
      const crop = CROP_BY_ID[plot.cropId];
      this.notify(`${crop.name}: còn ${prog.remainSec} giây nữa chín.`, 'info');
      return false;
    }
    if (this.state.selectedTool.startsWith('plant:')) {
      return this.plantPlot(plotId, this.state.selectedTool.slice(6));
    }
    this.notify('Chọn một loại hạt giống ở thanh công cụ phía dưới để gieo!', 'info');
    return false;
  }

  buyNewPlot(gx = null, gz = null) {
    const maxPlots = 12 + (this.state.level - 1) * 3 + this.state.unlockedZones.length * 4;
    if (this.state.plots.length >= maxPlots) {
      SFX.error();
      this.notify(`Đã đạt tối đa ${maxPlots} ô đất ở cấp hiện tại. Lên cấp hoặc mở rộng đất để mua thêm!`, 'warn');
      return false;
    }
    const cost = 35 + this.state.plots.length * 10;
    if (this.state.coins < cost) {
      SFX.error();
      this.notify(`Cần ${cost} Xu để mua ô đất mới!`, 'warn');
      return false;
    }
    this.state.coins -= cost;
    const idx = this.state.plots.length;
    const col = idx % 6;
    const row = Math.floor(idx / 6);
    const id = this.nextUid('plot');
    this.state.plots.push({
      id,
      gx: gx !== null ? gx : -4 + col * 1.45,
      gz: gz !== null ? gz : -2 + row * 1.45,
      cropId: null,
      plantedAt: 0,
    });
    SFX.coin();
    this.save();
    this.notify('Đã mua thêm 1 ô đất canh tác!', 'good');
    this.emit({ type: 'reload_scene' });
    return true;
  }

  // ==================== III. FRUIT TREES & BUSHES ====================
  getOrchardProgress(orch, now = Date.now()) {
    const meta = orch.kind === 'tree' ? TREE_BY_ID[orch.speciesId] : BUSH_BY_ID[orch.speciesId];
    if (!meta) return { stage: 0, ready: false, remainSec: 0 };
    if (orch.withered) return { stage: 0, ready: false, remainSec: 0, withered: true };
    const elapsed = Math.max(0, (now - orch.plantedAt) / 1000);
    const pct = Math.min(1, elapsed / meta.growSec);
    const remainSec = Math.max(0, Math.ceil(meta.growSec - elapsed));
    const stage = pct >= 1 ? 5 : Math.min(4, Math.floor(pct * 5));
    return { stage, ready: pct >= 1, remainSec, pct, withered: false };
  }

  buyOrchard(kind, speciesId, gx = null, gz = null) {
    const meta = kind === 'tree' ? TREE_BY_ID[speciesId] : BUSH_BY_ID[speciesId];
    if (!meta) return false;
    if (meta.unlockLevel > this.state.level) {
      SFX.error();
      this.notify(`${meta.name} mở khóa ở Cấp ${meta.unlockLevel}!`, 'warn');
      return false;
    }
    if (this.state.coins < meta.buyCost) {
      SFX.error();
      this.notify(`Cần ${meta.buyCost} Xu để mua ${meta.name}!`, 'warn');
      return false;
    }
    this.state.coins -= meta.buyCost;
    const n = this.state.orchards.length;
    const orch = {
      uid: this.nextUid('orch'),
      kind,
      speciesId,
      gx: gx !== null ? gx : 4.5 + (n % 3) * 1.9,
      gz: gz !== null ? gz : 3.2 + Math.floor(n / 3) * 1.9,
      plantedAt: Date.now(),
      harvestsDone: 0,
      revived: false,
      withered: false,
    };
    this.state.orchards.push(orch);
    SFX.plant();
    this.save();
    this.notify(`Đã trồng ${meta.name}!`, 'good');
    this.emit({ type: 'reload_scene' });
    return true;
  }

  harvestOrchard(uid) {
    const orch = this.state.orchards.find((o) => o.uid === uid);
    if (!orch || orch.withered) return false;
    const meta = orch.kind === 'tree' ? TREE_BY_ID[orch.speciesId] : BUSH_BY_ID[orch.speciesId];
    const prog = this.getOrchardProgress(orch);
    if (!prog.ready) return false;
    if (!this.addItem(meta.productId, 2)) return false;
    orch.harvestsDone += 1;
    this.state.stats.harvestCount += 1;
    this.addXp(meta.xp);
    if (orch.harvestsDone >= meta.maxHarvests) {
      orch.withered = true;
      this.notify(`Thu hoạch +2 ${meta.productName}! ${meta.name} đã héo (có thể hồi sinh hoặc chặt bỏ).`, 'warn');
    } else {
      orch.plantedAt = Date.now();
      this.notify(`Thu hoạch +2 ${meta.productName}! Còn ${meta.maxHarvests - orch.harvestsDone} lượt thu.`, 'good');
    }
    SFX.harvest();
    this.save();
    this.emit({ type: 'orchard_updated', uid });
    return true;
  }

  reviveOrchard(uid) {
    const orch = this.state.orchards.find((o) => o.uid === uid);
    if (!orch || !orch.withered || orch.revived) return false;
    const meta = orch.kind === 'tree' ? TREE_BY_ID[orch.speciesId] : BUSH_BY_ID[orch.speciesId];
    if (!meta.canRevive) return false;
    orch.revived = true;
    orch.withered = false;
    orch.harvestsDone = meta.maxHarvests - 1;
    orch.plantedAt = Date.now();
    SFX.plant();
    this.save();
    this.notify(`Đã hồi sinh ${meta.name} cho thêm 1 vụ thu hoạch!`, 'good');
    this.emit({ type: 'orchard_updated', uid });
    return true;
  }

  chopOrchard(uid) {
    const idx = this.state.orchards.findIndex((o) => o.uid === uid);
    if (idx === -1) return false;
    const orch = this.state.orchards[idx];
    const meta = orch.kind === 'tree' ? TREE_BY_ID[orch.speciesId] : BUSH_BY_ID[orch.speciesId];
    if (!this.consumeItem(meta.chopTool, 1)) {
      SFX.error();
      this.notify(`Cần 1 ${ALL_ITEMS[meta.chopTool].name} trong kho để chặt bỏ ${meta.name}!`, 'warn');
      return false;
    }
    this.state.orchards.splice(idx, 1);
    SFX.craft();
    this.save();
    this.notify(`Đã chặt bỏ ${meta.name} và giải phóng mặt bằng.`, 'good');
    this.emit({ type: 'reload_scene' });
    return true;
  }

  // ==================== IV. LIVESTOCK / ANIMALS ====================
  buyPen(animalId, gx = null, gz = null) {
    const meta = ANIMAL_BY_ID[animalId];
    if (!meta) return false;
    if (meta.unlockLevel > this.state.level) {
      SFX.error();
      this.notify(`Chuồng ${meta.name} mở khóa ở Cấp ${meta.unlockLevel}!`, 'warn');
      return false;
    }
    if (this.state.coins < meta.penCost) {
      SFX.error();
      this.notify(`Cần ${meta.penCost} Xu để mua chuồng ${meta.name}!`, 'warn');
      return false;
    }
    this.state.coins -= meta.penCost;
    const n = this.state.pens.length;
    this.state.pens.push({
      uid: this.nextUid('pen'),
      animalId,
      gx: gx !== null ? gx : 3.8 + (n % 2) * 3.8,
      gz: gz !== null ? gz : -2.0 - Math.floor(n / 2) * 3.6,
      rot: 0,
      animals: [],
    });
    SFX.coin();
    this.save();
    this.notify(`Đã xây chuồng ${meta.name}! Hãy mua vật nuôi vào chuồng.`, 'good');
    this.emit({ type: 'reload_scene' });
    return true;
  }

  buyAnimal(penUid) {
    const pen = this.state.pens.find((p) => p.uid === penUid);
    if (!pen) return false;
    const meta = ANIMAL_BY_ID[pen.animalId];
    if (pen.animals.length >= 4) {
      SFX.error();
      this.notify('Chuồng đã đủ tối đa 4 con!', 'warn');
      return false;
    }
    if (this.state.coins < meta.animalCost) {
      SFX.error();
      this.notify(`Cần ${meta.animalCost} Xu để mua ${meta.name}!`, 'warn');
      return false;
    }
    this.state.coins -= meta.animalCost;
    const now = Date.now();
    pen.animals.push({
      uid: this.nextUid('ani'),
      stage: 0, // Starts as baby -> juvenile -> adult!
      status: 'hungry', // Never auto-produces without feed!
      stateAt: now,
      bornAt: now,
    });
    SFX.coin();
    this.save();
    this.notify(`Đã mua 1 ${meta.name} non! Hãy cho ăn bằng ${meta.feedName}.`, 'good');
    this.emit({ type: 'reload_scene' });
    return true;
  }

  feedAnimal(penUid, animalUid = null) {
    const pen = this.state.pens.find((p) => p.uid === penUid);
    if (!pen) return false;
    const meta = ANIMAL_BY_ID[pen.animalId];
    const targets = animalUid
      ? pen.animals.filter((a) => a.uid === animalUid && a.status === 'hungry')
      : pen.animals.filter((a) => a.status === 'hungry');
    if (!targets.length) {
      this.notify('Không có vật nuôi nào đang đói trong chuồng này.', 'info');
      return false;
    }
    let fed = 0;
    const now = Date.now();
    for (const a of targets) {
      if (!this.consumeItem(meta.feedId, 1)) break;
      a.status = 'eating'; // Real eating state (3s) -> producing -> ready
      a.stateAt = now;
      fed += 1;
    }
    if (!fed) {
      SFX.error();
      this.notify(`Hết ${meta.feedName}! Hãy xay thêm ở Máy Xay Thức Ăn.`, 'warn');
      return false;
    }
    this.state.stats.animalFeedCount += fed;
    SFX.feed();
    this.save();
    this.notify(`Đã cho ${fed} ${meta.name} ăn ${meta.feedName}!`, 'good');
    this.emit({ type: 'pen_updated', penUid });
    return true;
  }

  harvestPen(penUid, animalUid = null) {
    const pen = this.state.pens.find((p) => p.uid === penUid);
    if (!pen) return false;
    const meta = ANIMAL_BY_ID[pen.animalId];
    const targets = animalUid
      ? pen.animals.filter((a) => a.uid === animalUid && a.status === 'ready')
      : pen.animals.filter((a) => a.status === 'ready');
    if (!targets.length) return false;
    let collected = 0;
    const now = Date.now();
    for (const a of targets) {
      if (!this.addItem(meta.productId, 1)) break;
      a.status = 'hungry'; // Returns to hungry; requires feeding for next cycle!
      a.stateAt = now;
      collected += 1;
      this.addXp(meta.xp);
    }
    if (!collected) return false;
    this.state.stats.animalHarvestCount += collected;
    this.maybeDropUpgradeMaterial();
    SFX.harvest();
    this.save();
    this.notify(`Thu hoạch +${collected} ${meta.productName}! Cho ăn lại để tiếp tục sản xuất.`, 'good');
    this.emit({ type: 'pen_updated', penUid });
    return true;
  }

  // ==================== V. PRODUCTION MACHINES (ALL 53) ====================
  buyMachine(machineId, gx = null, gz = null) {
    const meta = MACHINE_BY_ID[machineId];
    if (!meta) return false;
    if (meta.unlockLevel > this.state.level) {
      SFX.error();
      this.notify(`${meta.name} mở khóa ở Cấp ${meta.unlockLevel}!`, 'warn');
      return false;
    }
    if (this.state.machines.some((m) => m.machineId === machineId)) {
      this.notify(`Bạn đã sở hữu ${meta.name} trên nông trại!`, 'info');
      return false;
    }
    if (this.state.coins < meta.cost) {
      SFX.error();
      this.notify(`Cần ${meta.cost} Xu để mua ${meta.name}!`, 'warn');
      return false;
    }
    this.state.coins -= meta.cost;
    const n = this.state.machines.length;
    const buildSec = 25;
    this.state.machines.push({
      uid: this.nextUid('mach'),
      machineId,
      gx: gx !== null ? gx : -5.5 + (n % 4) * 2.8,
      gz: gz !== null ? gz : 3.5 + Math.floor(n / 4) * 2.8,
      rot: 0,
      slots: meta.defaultSlots,
      queue: [],
      ready: [],
      buildFinishAt: Date.now() + buildSec * 1000,
      built: false,
    });
    SFX.coin();
    this.save();
    this.notify(`Đang dựng lều xây dựng ${meta.name} (${buildSec}s)!`, 'good');
    this.emit({ type: 'reload_scene' });
    return true;
  }

  unwrapMachine(machineUid) {
    const m = this.state.machines.find((x) => x.uid === machineUid);
    if (!m || m.built !== false) return false;
    if (Date.now() < (m.buildFinishAt || 0)) return false;
    m.built = true;
    m.buildFinishAt = 0;
    this.addXp(15);
    SFX.levelUp();
    this.save();
    this.notify(`🎉 Hoàn thành xây dựng ${MACHINE_BY_ID[m.machineId]?.name}! +15 XP`, 'good');
    this.emit({ type: 'reload_scene' });
    return true;
  }

  speedUpWithDiamond(kind, uid) {
    if (this.state.diamonds < 1) {
      SFX.error();
      this.notify('Cần ít nhất 1 Kim Cương để tăng tốc!', 'warn');
      return false;
    }
    const now = Date.now();
    if (kind === 'plot') {
      const pl = this.state.plots.find((x) => x.id === uid);
      if (!pl || !pl.cropId) return false;
      this.state.diamonds -= 1;
      pl.plantedAt = now - 999999;
      SFX.levelUp();
      this.save();
      this.emit({ type: 'plot_updated', plotId: uid });
      return true;
    }
    if (kind === 'machine_build') {
      const m = this.state.machines.find((x) => x.uid === uid);
      if (!m || m.built !== false) return false;
      this.state.diamonds -= 1;
      m.buildFinishAt = now - 100;
      return this.unwrapMachine(uid);
    }
    if (kind === 'machine_queue') {
      const m = this.state.machines.find((x) => x.uid === uid);
      if (!m || !m.queue.length) return false;
      this.state.diamonds -= 1;
      m.queue[0].finishAt = now - 100;
      this.tick(now);
      SFX.levelUp();
      return true;
    }
    if (kind === 'pen') {
      const pen = this.state.pens.find((x) => x.uid === uid);
      if (!pen) return false;
      let any = false;
      for (const a of pen.animals) {
        if (a.status === 'eating' || a.status === 'producing') { a.status = 'ready'; a.stateAt = now; any = true; }
      }
      if (!any) return false;
      this.state.diamonds -= 1;
      SFX.levelUp();
      this.save();
      this.emit({ type: 'pen_updated', penUid: uid });
      return true;
    }
    return false;
  }

  startProduction(machineUid, recipeId) {
    const m = this.state.machines.find((x) => x.uid === machineUid);
    const rec = RECIPE_BY_ID[recipeId];
    if (!m || !rec || rec.machineId !== m.machineId) return false;
    if (rec.unlockLevel > this.state.level) {
      SFX.error();
      this.notify(`${rec.name} mở khóa ở Cấp ${rec.unlockLevel}!`, 'warn');
      return false;
    }
    if (m.queue.length >= m.slots) {
      SFX.error();
      this.notify(`Hàng đợi đã đầy (${m.slots}/${m.slots} ô). Nâng cấp ô hoặc chờ hoàn thành!`, 'warn');
      return false;
    }
    for (const [id, qty] of Object.entries(rec.ingredients)) {
      if ((this.state.inv[id] || 0) < qty) {
        SFX.error();
        this.notify(`Thiếu nguyên liệu: ${ALL_ITEMS[id]?.name || id} (cần ${qty})!`, 'warn');
        return false;
      }
    }
    for (const [id, qty] of Object.entries(rec.ingredients)) this.consumeItem(id, qty);
    const now = Date.now();
    const startAt = m.queue.length === 0 ? now : m.queue[m.queue.length - 1].finishAt;
    m.queue.push({
      recipeId: rec.id,
      startedAt: startAt,
      finishAt: startAt + rec.timeSec * 1000,
      timeSec: rec.timeSec,
    });
    SFX.craft();
    this.save();
    this.notify(`Đang chế biến ${rec.name} (${rec.timeSec}s)!`, 'good');
    this.emit({ type: 'machine_updated', machineUid });
    return true;
  }

  collectMachine(machineUid) {
    const m = this.state.machines.find((x) => x.uid === machineUid);
    if (!m || !m.ready.length) return false;
    let collected = 0;
    while (m.ready.length) {
      const recId = m.ready[0];
      const rec = RECIPE_BY_ID[recId];
      if (!this.addItem(rec.id, rec.yieldQty || 1)) break;
      m.ready.shift();
      collected += rec.yieldQty || 1;
      this.state.stats.craftCount += 1;
      this.addXp(rec.xp);
    }
    if (!collected) return false;
    SFX.harvest();
    this.save();
    this.notify(`Đã thu +${collected} thành phẩm vào Kho Barn!`, 'good');
    this.emit({ type: 'machine_updated', machineUid });
    return true;
  }

  upgradeMachineSlot(machineUid) {
    const m = this.state.machines.find((x) => x.uid === machineUid);
    if (!m) return false;
    const meta = MACHINE_BY_ID[m.machineId];
    if (m.slots >= meta.maxSlots) return false;
    if (this.state.diamonds < meta.slotUpgradeDiamonds) {
      SFX.error();
      this.notify(`Cần ${meta.slotUpgradeDiamonds} Kim Cương để mở thêm ô sản xuất!`, 'warn');
      return false;
    }
    this.state.diamonds -= meta.slotUpgradeDiamonds;
    m.slots += 1;
    SFX.levelUp();
    this.save();
    this.notify(`Đã mở rộng ${meta.name} lên ${m.slots} ô hàng đợi!`, 'good');
    this.emit({ type: 'machine_updated', machineUid });
    return true;
  }

  // ==================== VII. ORDERS, BOAT, ROADSIDE SHOP & NPC VISITOR ====================
  getUnlockedOrderableItems() {
    return Object.values(ALL_ITEMS).filter(
      (it) => it.unlockLevel <= this.state.level && ['crop', 'fruit', 'berry', 'animal_good', 'product'].includes(it.kind)
    );
  }

  generateTruckOrder() {
    const pool = this.getUnlockedOrderableItems();
    const count = 1 + Math.floor(Math.random() * Math.min(2, pool.length));
    const req = {};
    let totalVal = 0;
    for (let i = 0; i < count; i++) {
      const it = pool[Math.floor(Math.random() * pool.length)];
      const qty = it.kind === 'crop' ? 2 + Math.floor(Math.random() * 4) : 1 + Math.floor(Math.random() * 2);
      req[it.id] = (req[it.id] || 0) + qty;
      totalVal += it.sellPrice * qty;
    }
    return {
      id: this.nextUid('ord'),
      customer: ['Tiệm Bánh Làng', 'Chợ Sáng', 'Quán Cà Phê Đồi', 'Nhà Hàng Ven Sông', 'Trường Học Xã'][Math.floor(Math.random() * 5)],
      req,
      rewardCoins: Math.round(totalVal * 1.35),
      rewardXp: Math.max(12, Math.round(totalVal * 0.28)),
    };
  }

  generateBoatCrates() {
    const pool = this.getUnlockedOrderableItems();
    const crates = [];
    for (let i = 0; i < 3; i++) {
      const it = pool[Math.floor(Math.random() * pool.length)];
      const qty = it.kind === 'crop' ? 3 : 1;
      crates.push({
        id: this.nextUid('crate'),
        itemId: it.id,
        qty,
        filled: false,
        rewardCoins: Math.round(it.sellPrice * qty * 1.4),
        rewardXp: Math.max(10, Math.round(it.sellPrice * qty * 0.3)),
      });
    }
    return crates;
  }

  ensureOrders() {
    while (this.state.truckOrders.length < 4) {
      this.state.truckOrders.push(this.generateTruckOrder());
    }
    if (!this.state.boat.crates.length && this.state.boat.status === 'docked') {
      this.state.boat.crates = this.generateBoatCrates();
    }
    if (!this.state.visitor) {
      const pool = this.getUnlockedOrderableItems();
      const it = pool[Math.floor(Math.random() * pool.length)];
      const qty = it.kind === 'crop' ? 3 : 1;
      this.state.visitor = {
        name: ['Bác Hùng', 'Chị Mai', 'Chú Sơn', 'Cô Hoa'][Math.floor(Math.random() * 4)],
        itemId: it.id,
        qty,
        offerCoins: Math.round(it.sellPrice * qty * 1.25),
        offerXp: 10,
      };
    }
  }

  fulfillTruckOrder(orderId) {
    const idx = this.state.truckOrders.findIndex((o) => o.id === orderId);
    if (idx === -1) return false;
    const ord = this.state.truckOrders[idx];
    for (const [id, qty] of Object.entries(ord.req)) {
      if ((this.state.inv[id] || 0) < qty) {
        SFX.error();
        this.notify(`Thiếu ${ALL_ITEMS[id]?.name || id} (cần ${qty}) để giao đơn!`, 'warn');
        return false;
      }
    }
    for (const [id, qty] of Object.entries(ord.req)) this.consumeItem(id, qty);
    this.state.coins += ord.rewardCoins;
    this.addXp(ord.rewardXp);
    this.state.stats.truckCount += 1;
    this.state.truckOrders.splice(idx, 1);
    this.state.truckOrders.push(this.generateTruckOrder());
    this.state.truckDeliveringUntil = Date.now() + 7000;
    SFX.truck();
    this.save();
    this.notify(`Xe tải đã xuất phát! +${ord.rewardCoins} Xu, +${ord.rewardXp} XP.`, 'good');
    this.emit({ type: 'truck_depart' });
    return true;
  }

  trashTruckOrder(orderId) {
    const idx = this.state.truckOrders.findIndex((o) => o.id === orderId);
    if (idx === -1) return false;
    this.state.truckOrders[idx] = this.generateTruckOrder();
    this.save();
    this.emit({ type: 'hud' });
    return true;
  }

  fillBoatCrate(crateId) {
    if (this.state.boat.status !== 'docked') return false;
    const c = this.state.boat.crates.find((x) => x.id === crateId);
    if (!c || c.filled) return false;
    if (!this.consumeItem(c.itemId, c.qty)) {
      SFX.error();
      this.notify(`Thiếu ${ALL_ITEMS[c.itemId]?.name} (cần ${c.qty})!`, 'warn');
      return false;
    }
    c.filled = true;
    this.state.coins += c.rewardCoins;
    this.addXp(c.rewardXp);
    SFX.coin();
    this.save();
    this.notify(`Đã chất hàng lên tàu! +${c.rewardCoins} Xu, +${c.rewardXp} XP.`, 'good');
    this.emit({ type: 'hud' });
    return true;
  }

  dispatchBoat() {
    if (this.state.boat.status !== 'docked') return false;
    if (!this.state.boat.crates.every((c) => c.filled)) {
      SFX.error();
      this.notify('Cần chất đầy cả 3 thùng hàng trước khi cho tàu rời bến!', 'warn');
      return false;
    }
    this.state.coins += 180;
    this.addXp(45);
    this.state.stats.boatCount += 1;
    this.maybeDropUpgradeMaterial();
    this.state.boat.status = 'departed';
    this.state.boat.departedUntil = Date.now() + 30000;
    this.state.boat.crates = [];
    SFX.boat();
    this.save();
    this.notify('Tàu thủy đã rời bến! Nhận thưởng hoàn thành +180 Xu, +45 XP.', 'good');
    this.emit({ type: 'boat_depart' });
    return true;
  }

  listRoadsideItem(slotIdx, itemId, qty, price) {
    if (slotIdx < 0 || slotIdx >= this.state.roadsideShop.length) return false;
    if (this.state.roadsideShop[slotIdx]) return false;
    if (!this.consumeItem(itemId, qty)) return false;
    this.state.roadsideShop[slotIdx] = {
      itemId,
      qty,
      price,
      sold: false,
      sellAt: Date.now() + 10000 + Math.floor(Math.random() * 8000),
    };
    SFX.tap();
    this.save();
    this.notify(`Đã bày bán ${qty} ${ALL_ITEMS[itemId].name} giá ${price} Xu!`, 'good');
    this.emit({ type: 'hud' });
    return true;
  }

  claimRoadsideSlot(slotIdx) {
    const sl = this.state.roadsideShop[slotIdx];
    if (!sl || !sl.sold) return false;
    this.state.coins += sl.price;
    this.state.stats.salesCount += 1;
    this.state.roadsideShop[slotIdx] = null;
    SFX.coin();
    this.save();
    this.notify(`Thu +${sl.price} Xu từ Cửa Hàng Ven Đường!`, 'good');
    this.emit({ type: 'hud' });
    return true;
  }

  buyNeighborItem(offerId) {
    const off = this.state.neighborShop.find((x) => x.id === offerId);
    if (!off || off.bought) return false;
    if (this.state.coins < off.price) {
      SFX.error();
      this.notify(`Cần ${off.price} Xu!`, 'warn');
      return false;
    }
    if (!this.addItem(off.itemId, off.qty)) return false;
    this.state.coins -= off.price;
    off.bought = true;
    SFX.coin();
    this.save();
    this.notify(`Đã mua +${off.qty} ${ALL_ITEMS[off.itemId].name} từ ${off.seller}!`, 'good');
    this.emit({ type: 'hud' });
    return true;
  }

  respondVisitor(accept) {
    const v = this.state.visitor;
    if (!v) return false;
    if (accept) {
      if (!this.consumeItem(v.itemId, v.qty)) {
        SFX.error();
        this.notify(`Bạn không đủ ${v.qty} ${ALL_ITEMS[v.itemId].name} để bán cho ${v.name}!`, 'warn');
        return false;
      }
      this.state.coins += v.offerCoins;
      this.addXp(v.offerXp);
      this.state.stats.salesCount += 1;
      SFX.coin();
      this.notify(`Đã bán cho ${v.name}: +${v.offerCoins} Xu, +${v.offerXp} XP!`, 'good');
    } else {
      this.notify(`Đã từ chối ${v.name}. Khách mới sẽ ghé thăm ngay.`, 'info');
    }
    this.state.visitor = null;
    this.ensureOrders();
    this.save();
    this.emit({ type: 'hud' });
    return true;
  }

  // ==================== IX. EXPANSION, DECORATIONS & EDIT MODE ====================
  unlockLandZone(zoneId) {
    const z = LAND_ZONES.find((x) => x.id === zoneId);
    if (!z || this.state.unlockedZones.includes(zoneId)) return false;
    if (this.state.level < z.unlockLevel) {
      SFX.error();
      this.notify(`Cần đạt Cấp ${z.unlockLevel} để mở ${z.name}!`, 'warn');
      return false;
    }
    if (this.state.coins < z.costCoins || (this.state.inv.land_deed || 0) < z.reqDeed || (this.state.inv.mallet || 0) < z.reqMallet) {
      SFX.error();
      this.notify(`Cần ${z.costCoins} Xu, ${z.reqDeed} Sổ Đỏ và ${z.reqMallet} Vồ Gỗ!`, 'warn');
      return false;
    }
    this.state.coins -= z.costCoins;
    this.consumeItem('land_deed', z.reqDeed);
    this.consumeItem('mallet', z.reqMallet);
    this.state.unlockedZones.push(zoneId);
    SFX.levelUp();
    this.save();
    this.notify(`Đã mở rộng ${z.name} (+${z.bonusPlots} giới hạn ô đất)!`, 'good');
    this.emit({ type: 'reload_scene' });
    return true;
  }

  buyDecoration(decorId, gx = null, gz = null) {
    const d = DECOR_BY_ID[decorId];
    if (!d) return false;
    if (d.unlockLevel > this.state.level) {
      SFX.error();
      this.notify(`${d.name} mở khóa ở Cấp ${d.unlockLevel}!`, 'warn');
      return false;
    }
    if (this.state.coins < d.cost) {
      SFX.error();
      this.notify(`Cần ${d.cost} Xu để mua ${d.name}!`, 'warn');
      return false;
    }
    this.state.coins -= d.cost;
    const n = this.state.decorations.length;
    this.state.decorations.push({
      uid: this.nextUid('dec'),
      decorId,
      gx: gx !== null ? gx : -7.5 + (n % 5) * 2.2,
      gz: gz !== null ? gz : -5.0 - Math.floor(n / 5) * 1.8,
      rot: 0,
    });
    SFX.coin();
    this.save();
    this.notify(`Đã đặt ${d.name} lên nông trại! Bật Chế Độ Bố Trí để kéo thả vị trí.`, 'good');
    this.emit({ type: 'reload_scene' });
    return true;
  }

  moveEntity(entityType, uid, gx, gz) {
    const list =
      entityType === 'machine' ? this.state.machines
      : entityType === 'pen' ? this.state.pens
      : entityType === 'orchard' ? this.state.orchards
      : entityType === 'decor' ? this.state.decorations
      : entityType === 'plot' ? this.state.plots
      : null;
    if (!list) return false;
    const item = list.find((x) => (x.uid || x.id) === uid);
    if (!item) return false;
    item.gx = Math.max(-10, Math.min(10, Math.round(gx * 2) / 2));
    item.gz = Math.max(-8, Math.min(8, Math.round(gz * 2) / 2));
    this.save();
    return true;
  }

  rotateEntity(entityType, uid) {
    const list =
      entityType === 'machine' ? this.state.machines
      : entityType === 'pen' ? this.state.pens
      : entityType === 'decor' ? this.state.decorations
      : null;
    if (!list) return false;
    const item = list.find((x) => x.uid === uid);
    if (!item) return false;
    item.rot = ((item.rot || 0) + Math.PI / 2) % (Math.PI * 2);
    this.save();
    this.emit({ type: 'reload_scene' });
    return true;
  }

  // ==================== X. EXTRAS: QUESTS, ACHIEVEMENTS, LOGIN, WHEEL, GIFT, FISHING, PETS ====================
  claimQuest(questId) {
    const q = this.state.quests.find((x) => x.id === questId);
    if (!q || q.claimed) return false;
    if ((this.state.stats[q.stat] || 0) < q.target) return false;
    q.claimed = true;
    this.state.coins += q.rewardCoins;
    this.addXp(q.rewardXp);
    SFX.levelUp();
    this.save();
    this.notify(`Hoàn thành nhiệm vụ: +${q.rewardCoins} Xu, +${q.rewardXp} XP!`, 'good');
    this.emit({ type: 'hud' });
    return true;
  }

  claimAchievement(achId) {
    const a = ACHIEVEMENTS.find((x) => x.id === achId);
    if (!a || this.state.claimedAchievements.includes(achId)) return false;
    if ((this.state.stats[a.stat] || 0) < a.target) return false;
    this.state.claimedAchievements.push(achId);
    this.state.coins += a.rewardCoins;
    this.state.diamonds += a.rewardDiamonds;
    SFX.levelUp();
    this.save();
    this.notify(`Thành tựu "${a.title}": +${a.rewardCoins} Xu, +${a.rewardDiamonds} Kim Cương!`, 'good');
    this.emit({ type: 'hud' });
    return true;
  }

  claimDailyLogin() {
    const today = new Date().toISOString().slice(0, 10);
    if (this.state.lastLoginDay === today) {
      this.notify('Bạn đã nhận quà đăng nhập hôm nay rồi!', 'info');
      return false;
    }
    this.state.lastLoginDay = today;
    this.state.loginStreak = (this.state.loginStreak % 7) + 1;
    const rew = LOGIN_REWARDS[this.state.loginStreak - 1];
    this.state.coins += rew.coins;
    this.state.diamonds += rew.diamonds;
    if (rew.item) {
      for (const [id, qty] of Object.entries(rew.item)) this.addItem(id, qty);
    }
    SFX.levelUp();
    this.save();
    this.notify(`Điểm danh Ngày ${this.state.loginStreak}: nhận ${rew.label}!`, 'good');
    this.emit({ type: 'hud' });
    return true;
  }

  spinWheel() {
    const today = new Date().toISOString().slice(0, 10);
    const isFree = this.state.lastFreeWheelDay !== today;
    if (!isFree) {
      if (this.state.diamonds < 2) {
        SFX.error();
        this.notify('Hết lượt quay miễn phí hôm nay (cần 2 Kim Cương để quay thêm)!', 'warn');
        return null;
      }
      this.state.diamonds -= 2;
    } else {
      this.state.lastFreeWheelDay = today;
    }
    const prize = WHEEL_PRIZES[Math.floor(Math.random() * WHEEL_PRIZES.length)];
    if (prize.coins) this.state.coins += prize.coins;
    if (prize.diamonds) this.state.diamonds += prize.diamonds;
    if (prize.items) {
      for (const [id, qty] of Object.entries(prize.items)) this.addItem(id, qty);
    }
    SFX.levelUp();
    this.save();
    this.notify(`Vòng Quay May Mắn: trúng ${prize.label}!`, 'good');
    this.emit({ type: 'hud' });
    return prize;
  }

  openMysteryBox() {
    if (!this.state.mysteryBox?.active) return false;
    this.state.mysteryBox.active = false;
    this.state.mysteryBox.respawnAt = Date.now() + 90000;
    const roll = Math.random();
    if (roll < 0.4) {
      const c = 60 + Math.floor(Math.random() * 80);
      this.state.coins += c;
      this.notify(`Hộp Quà Bí Ẩn: +${c} Xu!`, 'good');
    } else if (roll < 0.7) {
      this.state.diamonds += 2;
      this.notify('Hộp Quà Bí Ẩn: +2 Kim Cương!', 'good');
    } else {
      const pick = UPGRADE_ITEMS[Math.floor(Math.random() * UPGRADE_ITEMS.length)].id;
      this.addItem(pick, 1);
      this.notify(`Hộp Quà Bí Ẩn: +1 ${ALL_ITEMS[pick].name}!`, 'good');
    }
    SFX.levelUp();
    this.save();
    this.emit({ type: 'mystery_updated' });
    return true;
  }

  goFishing() {
    const useLure = (this.state.inv.red_lure || 0) >= 1;
    if (useLure) this.consumeItem('red_lure', 1);
    const fish = FISH_SPECIES[Math.floor(Math.random() * FISH_SPECIES.length)];
    const weight = (fish.minKg + Math.random() * (fish.maxKg - fish.minKg)).toFixed(1);
    if (!this.addItem(fish.id, 1)) return null;
    this.state.stats.fishCount += 1;
    this.addXp(fish.xp);
    SFX.harvest();
    this.save();
    this.notify(`Câu được ${fish.name} (${weight} kg)! +${fish.xp} XP.`, 'good');
    this.emit({ type: 'hud' });
    return { fish, weight };
  }

  buyPet(petId) {
    const meta = PETS_CATALOG.find((p) => p.id === petId);
    if (!meta || this.state.pets.some((p) => p.id === petId)) return false;
    if (this.state.coins < meta.costCoins) {
      SFX.error();
      this.notify(`Cần ${meta.costCoins} Xu để nhận nuôi ${meta.name}!`, 'warn');
      return false;
    }
    this.state.coins -= meta.costCoins;
    this.state.pets.push({ id: petId, lastFedAt: 0 });
    SFX.levelUp();
    this.save();
    this.notify(`Chào mừng ${meta.name} đến với nông trại!`, 'good');
    this.emit({ type: 'hud' });
    return true;
  }

  feedPet(petId) {
    const pet = this.state.pets.find((p) => p.id === petId);
    const meta = PETS_CATALOG.find((p) => p.id === petId);
    if (!pet || !meta) return false;
    if (Date.now() - pet.lastFedAt < 45000) {
      this.notify(`${meta.name} vẫn đang no, hãy quay lại sau ít giây.`, 'info');
      return false;
    }
    if (!this.consumeItem(meta.feedItem, 1)) {
      SFX.error();
      this.notify(`Cần 1 ${ALL_ITEMS[meta.feedItem].name} để cho ${meta.name} ăn!`, 'warn');
      return false;
    }
    pet.lastFedAt = Date.now();
    this.addXp(meta.xpReward);
    this.maybeDropUpgradeMaterial();
    SFX.feed();
    this.save();
    this.notify(`${meta.name} rất vui! +${meta.xpReward} XP.`, 'good');
    this.emit({ type: 'hud' });
    return true;
  }

  // ==================== REAL-TIME TICK (OFFLINE-SAFE) ====================
  tick(now = Date.now()) {
    let changed = false;

    // 1. Animals: baby->juvenile->adult growth & eating->producing->ready cycle
    for (const pen of this.state.pens) {
      const meta = ANIMAL_BY_ID[pen.animalId];
      if (!meta) continue;
      for (const a of pen.animals) {
        const ageSec = (now - (a.bornAt || now)) / 1000;
        const targetStage = ageSec >= 120 ? 2 : ageSec >= 45 ? 1 : 0;
        if (targetStage > a.stage) {
          a.stage = targetStage;
          changed = true;
        }
        if (a.status === 'eating' && now - a.stateAt >= 3000) {
          a.status = 'producing';
          a.stateAt = now;
          changed = true;
        } else if (a.status === 'producing' && now - a.stateAt >= meta.prodSec * 1000) {
          a.status = 'ready';
          a.stateAt = now;
          changed = true;
        }
      }
    }

    // 2. Machine production queues
    for (const m of this.state.machines) {
      while (m.queue.length > 0 && now >= m.queue[0].finishAt) {
        const done = m.queue.shift();
        m.ready.push(done.recipeId);
        changed = true;
      }
    }

    // 3. Boat return timer
    if (this.state.boat.status === 'departed' && now >= this.state.boat.departedUntil) {
      this.state.boat.status = 'docked';
      this.state.boat.crates = this.generateBoatCrates();
      changed = true;
      this.emit({ type: 'boat_arrive' });
    }

    // 4. Roadside shop NPC buyers
    for (const sl of this.state.roadsideShop) {
      if (sl && !sl.sold && now >= sl.sellAt) {
        sl.sold = true;
        changed = true;
      }
    }

    // 5. Mystery box respawn
    if (this.state.mysteryBox && !this.state.mysteryBox.active && now >= this.state.mysteryBox.respawnAt) {
      this.state.mysteryBox.active = true;
      changed = true;
      this.emit({ type: 'mystery_updated' });
    }

    if (changed) {
      this.save();
      this.emit({ type: 'tick_update' });
    }
  }
}
