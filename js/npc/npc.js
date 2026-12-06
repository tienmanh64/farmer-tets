/**
 * Farmers 3.0 — Context-Aware Living World NPC System (Section 15)
 * - NPCs appear ONLY when their role/building is active on the farm (never dumped all at once at Lv1).
 * - Strictly decorative: NEVER creates or consumes player resources.
 */
export function createInitialNpcs() {
  return [
    {
      id: 'npc_farmer_male', name: 'Nông dân Nam', sprite: 'characters/farmer_male',
      role: 'farmer_field', minLevel: 1, state: 'walking', gx: 16.5, gy: 18.2, flipX: false,
      route: [{ gx: 14.4, gy: 18.4, act: 'tending' }, { gx: 18.2, gy: 18.4, act: 'tending' }, { gx: 16.6, gy: 21.8, act: 'resting' }],
      wpIndex: 0, waitTimer: 1.5, speed: 0.55
    },
    {
      id: 'npc_vendor', name: 'Người bán hàng', sprite: 'characters/vendor',
      role: 'vendor', minLevel: 1, state: 'tending', gx: 14.6, gy: 26.2, flipX: false,
      route: [{ gx: 14.6, gy: 26.2, act: 'tending' }],
      wpIndex: 0, waitTimer: 99, speed: 0.35
    },
    {
      id: 'npc_customer', name: 'Khách hàng', sprite: 'characters/customer',
      role: 'customer', minLevel: 1, state: 'walking', gx: 10.5, gy: 24.4, flipX: false,
      route: [{ gx: 10.5, gy: 24.4, act: 'walking' }, { gx: 15.2, gy: 25.4, act: 'shopping' }, { gx: 26.5, gy: 24.4, act: 'walking' }],
      wpIndex: 0, waitTimer: 1.0, speed: 0.85, shoppingTimer: 0
    },
    {
      id: 'npc_delivery', name: 'Người giao hàng', sprite: 'characters/delivery_worker',
      role: 'delivery', minLevel: 1, state: 'carrying', gx: 18.8, gy: 23.2, flipX: false,
      route: [{ gx: 18.8, gy: 23.2, act: 'carrying' }, { gx: 20.6, gy: 23.2, act: 'resting' }],
      wpIndex: 0, waitTimer: 2.5, speed: 0.6
    },
    {
      id: 'npc_farmer_female', name: 'Nông dân Nữ', sprite: 'characters/farmer_female',
      role: 'farmer_yard', minLevel: 2, state: 'tending', gx: 20.5, gy: 17.5, flipX: true,
      route: [{ gx: 20.5, gy: 17.5, act: 'tending' }, { gx: 22.8, gy: 18.4, act: 'tending' }, { gx: 19.6, gy: 16.8, act: 'resting' }],
      wpIndex: 0, waitTimer: 2.0, speed: 0.55
    },
    {
      id: 'npc_beekeeper', name: 'Người nuôi ong', sprite: 'characters/beekeeper',
      role: 'beekeeper', minLevel: 3, requiresBeehive: true, state: 'tending', gx: 26.5, gy: 21.5, flipX: false,
      route: [{ gx: 26.5, gy: 21.5, act: 'tending' }, { gx: 25.4, gy: 22.4, act: 'walking' }],
      wpIndex: 0, waitTimer: 2.2, speed: 0.5
    },
    {
      id: 'npc_gardener', name: 'Người làm vườn', sprite: 'characters/gardener',
      role: 'gardener', minLevel: 3, state: 'watering', gx: 13.5, gy: 15.8, flipX: false,
      route: [{ gx: 13.5, gy: 15.8, act: 'watering' }, { gx: 13.2, gy: 18.2, act: 'watering' }, { gx: 14.5, gy: 17.0, act: 'resting' }],
      wpIndex: 0, waitTimer: 2.4, speed: 0.5
    },
    {
      id: 'npc_captain', name: 'Thuyền trưởng', sprite: 'characters/captain',
      role: 'captain', minLevel: 4, requiresBoat: true, state: 'resting', gx: 27.6, gy: 11.4, flipX: false,
      route: [{ gx: 27.6, gy: 11.4, act: 'resting' }, { gx: 29.2, gy: 11.4, act: 'tending' }],
      wpIndex: 0, waitTimer: 3.0, speed: 0.45
    },
    {
      id: 'npc_worker', name: 'Nhân viên vận chuyển', sprite: 'characters/worker_wheelbarrow',
      role: 'worker', minLevel: 4, state: 'carrying', gx: 24.4, gy: 16.8, flipX: false,
      route: [{ gx: 24.4, gy: 16.8, act: 'carrying' }, { gx: 21.8, gy: 16.8, act: 'carrying' }, { gx: 23.2, gy: 18.5, act: 'resting' }],
      wpIndex: 0, waitTimer: 1.8, speed: 0.58
    }
  ];
}

export function isNpcActiveInWorld(npc, state) {
  if (npc.minLevel && (state.level || 1) < npc.minLevel) return false;
  if (npc.requiresBeehive && !state.beehive) return false;
  if (npc.requiresBoat && !(state.level >= 4 || state.boat?.unlocked)) return false;
  if (npc.role === 'delivery' && state.truck?.status === 'idle' && (state.level || 1) < 2) return false;
  if (npc.role === 'customer' && !state.shopSlots?.some(s => s && !s.sold)) return false;
  return true;
}

export class NpcSystem {
  constructor(state, shopSystem) {
    this.state = state;
    this.shopSystem = shopSystem;
    if (!this.state.npcs || !this.state.npcs.length) {
      this.state.npcs = createInitialNpcs();
    }
    for (const npc of this.state.npcs) {
      if (npc.role === 'vendor' || npc.sprite === 'characters/vendor_with_stall') {
        npc.sprite = 'characters/vendor';
      }
    }
  }

  update(dt, now = Date.now()) {
    for (const npc of this.state.npcs) {
      if (!isNpcActiveInWorld(npc, this.state)) continue;
      if (npc.role === 'customer') {
        this.updateCustomer(npc, dt, now);
        continue;
      }
      if (!npc.route || npc.route.length <= 1) continue;
      if (npc.waitTimer > 0) {
        npc.waitTimer -= dt;
        continue;
      }
      const target = npc.route[npc.wpIndex];
      const dx = target.gx - npc.gx;
      const dy = target.gy - npc.gy;
      const dist = Math.hypot(dx, dy);
      if (dist < 0.08) {
        npc.state = target.act || 'resting';
        npc.waitTimer = 2.4 + Math.random() * 2.5;
        npc.wpIndex = (npc.wpIndex + 1) % npc.route.length;
      } else {
        npc.state = 'walking';
        const step = Math.min(dist, npc.speed * dt);
        npc.gx += (dx / dist) * step;
        npc.gy += (dy / dist) * step;
        npc.flipX = dx < 0;
      }
    }
  }

  updateCustomer(npc, dt, now) {
    const hasForSale = this.state.shopSlots.some(s => s && !s.sold);
    const stallPos = { gx: 15.2, gy: 25.4 };
    const exitPos = { gx: 26.5, gy: 24.4 };
    const entryPos = { gx: 10.5, gy: 24.4 };

    if (!npc.shopPhase) npc.shopPhase = 'enter';

    if (npc.shopPhase === 'enter') {
      if (!hasForSale) return;
      const dx = stallPos.gx - npc.gx;
      const dy = stallPos.gy - npc.gy;
      const dist = Math.hypot(dx, dy);
      if (dist < 0.15) {
        npc.shopPhase = 'browse';
        npc.state = 'shopping';
        npc.shoppingTimer = 2.4;
      } else {
        npc.state = 'walking';
        const step = Math.min(dist, npc.speed * dt);
        npc.gx += (dx / dist) * step;
        npc.gy += (dy / dist) * step;
        npc.flipX = dx < 0;
      }
    } else if (npc.shopPhase === 'browse') {
      npc.shoppingTimer -= dt;
      if (npc.shoppingTimer <= 0) {
        this.shopSystem.buyOldestByNpc(now);
        npc.shopPhase = 'leave';
      }
    } else if (npc.shopPhase === 'leave') {
      const dx = exitPos.gx - npc.gx;
      const dy = exitPos.gy - npc.gy;
      const dist = Math.hypot(dx, dy);
      if (dist < 0.2) {
        npc.gx = entryPos.gx;
        npc.gy = entryPos.gy;
        npc.shopPhase = 'enter';
      } else {
        npc.state = 'walking';
        const step = Math.min(dist, npc.speed * dt);
        npc.gx += (dx / dist) * step;
        npc.gy += (dy / dist) * step;
        npc.flipX = dx < 0;
      }
    }
  }
}
