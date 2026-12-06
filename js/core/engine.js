/**
 * Farmers Core Game Engine — Central State Orchestrator
 * Coordinates all 15+ modular systems with a single shared state tree.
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
    plots: [
      { id: 'plot_1', gx: 5, gy: 10, cropId: 'wheat', plantedAt: now - 20000 },
      { id: 'plot_2', gx: 6, gy: 10, cropId: 'wheat', plantedAt: now - 20000 },
      { id: 'plot_3', gx: 7, gy: 10, cropId: 'corn',  plantedAt: now - 12000 },
      { id: 'plot_4', gx: 5, gy: 11, cropId: null,    plantedAt: 0 },
      { id: 'plot_5', gx: 6, gy: 11, cropId: null,    plantedAt: 0 },
      { id: 'plot_6', gx: 7, gy: 11, cropId: null,    plantedAt: 0 }
    ],
    buildings: [
      { id: 'bld_farmhouse', type: 'farmhouse', name: 'Nhà nông trại', gx: 4, gy: 4, footprint: [3, 3], sprite: 'buildings/farmhouse', drawW: 255 },
      { id: 'bld_barn',      type: 'barn',      name: 'Nhà kho',       gx: 8, gy: 4, footprint: [2, 2], sprite: 'buildings/barn',      drawW: 200 },
      { id: 'bld_silo',      type: 'silo',      name: 'Silo',          gx: 10, gy: 4, footprint: [1, 1], sprite: 'buildings/silo',     drawW: 125 },
      { id: 'bld_dock',      type: 'dock',      name: 'Bến thuyền',    gx: 10, gy: 2, footprint: [2, 2], sprite: 'buildings/dock',     drawW: 185 },
      { id: 'bld_orders',    type: 'order_board', name: 'Bảng đơn hàng', gx: 8, gy: 13, footprint: [1, 1], sprite: 'buildings/order_board', drawW: 112 },
      { id: 'bld_market',    type: 'market',    name: 'Quầy ven đường', gx: 4, gy: 15, footprint: [2, 2], sprite: 'buildings/market',   drawW: 178 }
    ],
    machines: [
      { id: 'mach_feed_mill_1', type: 'feed_mill', gx: 11, gy: 6, footprint: [2, 2], queue: [], readyOutputs: [] }
    ],
    pens: [
      {
        id: 'pen_chicken_1', animalType: 'chicken', gx: 10, gy: 10, footprint: [2, 2],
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
      { id: 'dec_1', type: 'tree_leafy',     gx: 1, gy: 4 },
      { id: 'dec_2', type: 'tree_pine',      gx: 2, gy: 5 },
      { id: 'dec_3', type: 'tree_apple',     gx: 13, gy: 4 },
      { id: 'dec_4', type: 'tree_flowering', gx: 3, gy: 8 },
      { id: 'dec_5', type: 'bush_pink',      gx: 8, gy: 8 },
      { id: 'dec_6', type: 'bush_white',     gx: 9, gy: 8 },
      { id: 'dec_7', type: 'tree_leafy',     gx: 1, gy: 15 },
      { id: 'dec_8', type: 'tree_pine',      gx: 15, gy: 16 },
      { id: 'dec_9', type: 'rocks',          gx: 13, gy: 12 }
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

export class GameEngine {
  constructor() {
    this.bus = new EventBus();
    this.saveManager = new SaveManager();
    this.cloudSync = new CloudSyncAdapter();
    this.world = new WorldManager();

    const loaded = this.saveManager.load();
    this.state = loaded?.state || createStarterState();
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

    // Offline catch-up on boot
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
