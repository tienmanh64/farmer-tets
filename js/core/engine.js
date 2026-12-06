/**
 * Farmers 3.0 — Core Game Engine Orchestrator
 * Cleanly zoned Lv1 starter farm inside the 44x44 continuous world,
 * plus automatic non-destructive coordinate migration from 20x20 saves!
 */
import { EventBus } from './event-bus.js';
import { WorldManager } from '../world/world.js';
import { InventorySystem } from '../inventory/inventory.js';
import { EconomySystem } from '../economy/economy.js';
import { ProgressionSystem } from '../progression/progression.js';
import { FarmingSystem } from '../farming/farming.js';
import { AnimalsSystem } from '../animals/animals.js';
import { ProductionSystem } from '../production/production.js';
import { OrdersSystem } from '../orders/orders.js';
import { BoatSystem } from '../boats/boats.js';
import { BeekeepingSystem } from '../beekeeping/beekeeping.js';
import { ShopSystem } from '../shop/shop.js';
import { NpcSystem, createInitialNpcs } from '../npc/npc.js';
import { BuildingSystem } from '../building/building.js';
import { SaveManager } from '../save/save.js';
import { CloudSyncAdapter } from '../save/cloud-sync.js';

export function createStarterState(now = Date.now()) {
  return {
    worldVersion: 3,
    farmName: 'Farmers',
    level: 1,
    xp: 0,
    coins: 280,
    diamonds: 15,
    siloCapacity: 50,
    barnCapacity: 50,
    unlockedExpansion: false,
    inventory: {
      wheat: 8,
      corn: 5,
      chicken_feed: 4,
      egg: 2,
      nail: 2,
      plank: 2
    },
    // Clean 3x2 starter cropland (gx 14..16, gy 19..20)
    plots: [
      { id: 'plot_1', gx: 14, gy: 19, cropId: 'wheat', plantedAt: now - 20000 },
      { id: 'plot_2', gx: 15, gy: 19, cropId: 'wheat', plantedAt: now - 20000 },
      { id: 'plot_3', gx: 16, gy: 19, cropId: 'corn',  plantedAt: now - 12000 },
      { id: 'plot_4', gx: 14, gy: 20, cropId: null,    plantedAt: 0 },
      { id: 'plot_5', gx: 15, gy: 20, cropId: null,    plantedAt: 0 },
      { id: 'plot_6', gx: 16, gy: 20, cropId: null,    plantedAt: 0 }
    ],
    // Well-spaced master zoning (zero crowding!)
    buildings: [
      { id: 'bld_farmhouse', type: 'farmhouse',   name: 'Nhà nông trại',  gx: 15, gy: 14, footprint: [3, 3], sprite: 'buildings/farmhouse' },
      { id: 'bld_barn',      type: 'barn',        name: 'Nhà kho',        gx: 20, gy: 14, footprint: [2, 2], sprite: 'buildings/barn' },
      { id: 'bld_silo',      type: 'silo',        name: 'Silo',           gx: 23, gy: 14, footprint: [1, 1], sprite: 'buildings/silo' },
      { id: 'bld_dock',      type: 'dock',        name: 'Bến cảng',       gx: 28, gy: 10, footprint: [2, 2], sprite: 'buildings/dock' },
      { id: 'bld_orders',    type: 'order_board', name: 'Bảng đơn hàng',  gx: 18, gy: 22, footprint: [1, 1], sprite: 'buildings/order_board' },
      { id: 'bld_market',    type: 'market',      name: 'Quầy ven đường', gx: 14, gy: 25, footprint: [2, 2], sprite: 'buildings/market' }
    ],
    // Starter Feed Mill spaced cleanly in Production Zone
    machines: [
      { id: 'mach_feed_mill_1', type: 'feed_mill', gx: 24, gy: 17, footprint: [2, 2], queue: [], readyOutputs: [] }
    ],
    // Starter Chicken Pen spaced cleanly in Livestock Zone
    pens: [
      {
        id: 'pen_chicken_1', animalType: 'chicken', gx: 20, gy: 19, footprint: [2, 2],
        animals: [
          { id: 'chicken_1', state: 'hungry', visualSubState: 'walking', fedAt: 0, ox: -0.35, oy: -0.1, flipX: false },
          { id: 'chicken_2', state: 'ready',  visualSubState: 'goofy',   fedAt: now - 30000, ox: 0.25, oy: 0.15, flipX: true },
          { id: 'chicken_3', state: 'hungry', visualSubState: 'goofy',   fedAt: 0, ox: 0.05, oy: -0.3, flipX: false }
        ]
      }
    ],
    beehive: null,
    roads: [],
    decorations: [
      { id: 'dec_1', type: 'tree_flowering', gx: 13, gy: 14 },
      { id: 'dec_2', type: 'bush_pink',      gx: 18, gy: 16 },
      { id: 'dec_3', type: 'bush_white',     gx: 19, gy: 16 },
      { id: 'dec_4', type: 'tree_apple',     gx: 25, gy: 14 },
      { id: 'dec_5', type: 'tree_leafy',     gx: 12, gy: 25 },
      { id: 'dec_6', type: 'rocks',          gx: 23, gy: 21 }
    ],
    orders: [],
    truck: {
      status: 'idle', departedAt: 0, tripDurationSec: 10,
      pendingCoins: 0, pendingXp: 0, rewardClaimed: true, progress: 0
    },
    boat: {
      unlocked: false, status: 'docked', crates: [],
      departedAt: 0, transitSec: 20, riverX: 0,
      bonusCoins: 100, bonusXp: 40, pendingBonusCoins: 0, pendingBonusXp: 0, rewardClaimed: true
    },
    shopSlots: [null, null, null, null],
    npcs: createInitialNpcs()
  };
}

function migrateToWorldV3(st) {
  if (!st || st.worldVersion >= 3) return st;
  // Non-destructive migration from 20x20 world to 44x44 world: offset coordinates by (+10, +10)
  const shift = (arr) => {
    if (!Array.isArray(arr)) return;
    for (const o of arr) {
      if (typeof o.gx === 'number') o.gx += 10;
      if (typeof o.gy === 'number') o.gy += 10;
    }
  };
  shift(st.plots);
  shift(st.machines);
  shift(st.pens);
  shift(st.roads);
  shift(st.decorations);
  if (st.beehive) { st.beehive.gx += 10; st.beehive.gy += 10; }
  // Snap core landmark buildings to new clean zoning
  const fresh = createStarterState();
  st.buildings = fresh.buildings;
  st.npcs = createInitialNpcs();
  st.worldVersion = 3;
  return st;
}

export class GameEngine {
  constructor() {
    this.bus = new EventBus();
    this.saveManager = new SaveManager();
    this.cloudSync = new CloudSyncAdapter();
    this.world = new WorldManager();

    const loaded = this.saveManager.load();
    this.state = loaded?.state ? migrateToWorldV3(loaded.state) : createStarterState();
    this.world.applyStateOverrides(this.state);

    this.economy = new EconomySystem(this.state, this.bus);
    this.inventory = new InventorySystem(this.state, this.bus);
    this.progression = new ProgressionSystem(this.state, this.economy, this.inventory, this.bus);
    this.farming = new FarmingSystem(this.state, this.inventory, this.economy, this.progression, this.world, this.bus);
    this.animals = new AnimalsSystem(this.state, this.inventory, this.economy, this.progression, this.bus);
    this.production = new ProductionSystem(this.state, this.inventory, this.progression, this.bus);
    this.orders = new OrdersSystem(this.state, this.inventory, this.economy, this.progression, this.bus);
    this.boats = new BoatSystem(this.state, this.inventory, this.economy, this.progression, this.bus);
    this.beekeeping = new BeekeepingSystem(this.state, this.inventory, this.economy, this.progression, this.world, this.bus);
    this.shop = new ShopSystem(this.state, this.inventory, this.economy, this.bus);
    this.npc = new NpcSystem(this.state, this.shop);
    this.building = new BuildingSystem(this.state, this.economy, this.inventory, this.world, this.beekeeping, this.bus);

    const now = Date.now();
    this.orders.ensureOrders();
    this.shop.ensureSlots();
    this.animals.syncOffline(now);
    this.production.update(now);
    this.orders.update(now);
    this.boats.update(now);
    this.beekeeping.update(0, now);

    this.autoSaveTimer = 0;
  }

  tick(dt, now = Date.now()) {
    this.animals.update(dt, now);
    this.production.update(now);
    this.orders.update(now);
    this.boats.update(now);
    this.beekeeping.update(dt, now);
    this.npc.update(dt, now);

    this.autoSaveTimer += dt;
    if (this.autoSaveTimer >= 5) {
      this.autoSaveTimer = 0;
      this.saveManager.save(this.state);
    }
  }

  saveNow() {
    return this.saveManager.save(this.state);
  }
}
