/**
 * Farmers Foundation 1.0 — Core Game Engine Orchestrator
 * Cleanly coordinates all independent system modules (Sections 04 & 18).
 */
import { SaveManager } from '../systems/save.js';
import { AuthManager } from '../systems/auth.js';
import { InventorySystem } from '../systems/inventory.js';
import { EconomySystem } from '../systems/economy.js';
import { ProgressionSystem } from '../systems/progression.js';
import { FarmingSystem } from '../systems/farming.js';
import { AnimalsSystem } from '../systems/animals.js';
import { ProductionSystem } from '../systems/production.js';
import { OrdersSystem } from '../systems/orders.js';
import { BoatSystem } from '../systems/boat.js';
import { ShopSystem } from '../systems/shop.js';

export function createStarterState() {
  const now = Date.now();
  // Section 04: Exact starter farm layout (6 plots, 1 chicken pen, 1 feed mill, locked boat)
  const plots = [
    { id: 'plot_1', gx: 5, gy: 11, cropId: 'wheat', plantedAt: now - 16000 },
    { id: 'plot_2', gx: 6, gy: 11, cropId: 'wheat', plantedAt: now - 16000 },
    { id: 'plot_3', gx: 7, gy: 11, cropId: 'wheat', plantedAt: now - 16000 },
    { id: 'plot_4', gx: 5, gy: 12, cropId: null, plantedAt: 0 },
    { id: 'plot_5', gx: 6, gy: 12, cropId: null, plantedAt: 0 },
    { id: 'plot_6', gx: 7, gy: 12, cropId: null, plantedAt: 0 },
  ];

  return {
    farmName: 'Farmers',
    level: 1,
    xp: 0,
    coins: 260,
    diamonds: 15,
    siloCap: 50,
    barnCap: 50,
    siloLevel: 1,
    barnLevel: 1,
    inv: {
      wheat: 6,
      corn: 4,
      chicken_feed: 4,
      egg: 2,
      nail: 1,
      screw: 1,
      wood_panel: 1,
      bolt: 1,
      plank: 1,
      duct_tape: 1,
    },
    plots,
    pens: [
      {
        id: 'pen_chicken',
        animalId: 'chicken',
        gx: 5.5,
        gy: 7.8,
        animals: [
          { id: 'chk_1', status: 'hungry', stateAt: now, ox: -0.45, oy: -0.25, vx: 0, vy: 0, facing: 1, nextMoveAt: now + 1800 },
          { id: 'chk_2', status: 'ready',  stateAt: now - 30000, ox: 0.45, oy: 0.25, vx: 0, vy: 0, facing: -1, nextMoveAt: now + 2600 },
        ],
      },
    ],
    machines: [
      { id: 'mach_feed_mill', machineId: 'feed_mill', gx: 11.0, gy: 10.0, slots: 2, queue: [], ready: [] },
    ],
    orders: [],
    truck: { active: false, startedAt: 0, durationMs: 6500, pendingCoins: 0, pendingXp: 0, paid: true },
    boat: { status: 'locked', stateAt: 0, returnAt: 0, crates: [] },
    shopSlots: [null, null, null, null, null, null],
    _savedAt: now,
  };
}

export class GameEngine {
  constructor() {
    this.state = null;
    this.listeners = new Set();
    this.saveManager = new SaveManager();
    this.auth = new AuthManager();
    this.inventory = new InventorySystem(this);
    this.economy = new EconomySystem(this);
    this.progression = new ProgressionSystem(this);
    this.farming = new FarmingSystem(this);
    this.animals = new AnimalsSystem(this);
    this.production = new ProductionSystem(this);
    this.orders = new OrdersSystem(this);
    this.boat = new BoatSystem(this);
    this.shop = new ShopSystem(this);
  }

  onChange(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit(event) {
    for (const fn of this.listeners) fn(this.state, event);
  }

  notify(text, kind = 'info') {
    this.emit({ type: 'toast', text, kind });
  }

  init() {
    const local = this.saveManager.loadLocal();
    this.state = local ? { ...createStarterState(), ...local } : createStarterState();
    this.orders.ensureOrders();
    this.tick(Date.now());
    this.save();

    if (!local) {
      this.saveManager.recoverIDB().then((rec) => {
        if (rec) {
          this.state = { ...createStarterState(), ...rec };
          this.orders.ensureOrders();
          this.tick(Date.now());
          this.notify('Đã khôi phục tiến trình nông trại.', 'good');
          this.emit({ type: 'hud' });
        }
      });
    }
    return this.state;
  }

  save() {
    this.saveManager.save(this.state);
  }

  reset() {
    this.saveManager.clear();
    this.state = createStarterState();
    this.orders.ensureOrders();
    this.save();
    this.emit({ type: 'hud' });
    this.notify('Đã khởi tạo lại nông trại mới.', 'good');
  }

  tick(now = Date.now()) {
    const c1 = this.animals.tick(now);
    const c2 = this.production.tick(now);
    const c3 = this.orders.tick(now);
    const c4 = this.boat.tick(now);
    const c5 = this.shop.tick(now);
    if (c1 || c2 || c3 || c4 || c5) {
      this.save();
      this.emit({ type: 'tick' });
    }
  }
}
