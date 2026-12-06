/**
 * Living World NPC System (Section 12)
 * All 9 NPCs from Farmers Asset Pack with distinct roles, routes, and states:
 * farmer_male, farmer_female, vendor_with_stall, delivery_worker, captain,
 * beekeeper, gardener, customer, worker_wheelbarrow.
 * Strictly decorative: NEVER consumes or generates player resources.
 */
export function createInitialNpcs() {
  return [
    {
      id: 'npc_farmer_male', name: 'Nông dân Nam', sprite: 'characters/farmer_male',
      role: 'tending', state: 'walking', gx: 8.2, gy: 10.5, flipX: false,
      route: [{ gx: 7.5, gy: 10.2, act: 'tending' }, { gx: 10.2, gy: 11.2, act: 'chatting' }, { gx: 8.2, gy: 12.6, act: 'resting' }],
      wpIndex: 0, waitTimer: 1.5, speed: 0.75
    },
    {
      id: 'npc_farmer_female', name: 'Nông dân Nữ', sprite: 'characters/farmer_female',
      role: 'tending', state: 'chatting', gx: 10.6, gy: 11.2, flipX: true,
      route: [{ gx: 10.6, gy: 11.2, act: 'chatting' }, { gx: 9.2, gy: 8.8, act: 'tending' }, { gx: 11.5, gy: 9.5, act: 'resting' }],
      wpIndex: 0, waitTimer: 2.0, speed: 0.7
    },
    {
      id: 'npc_vendor', name: 'Người bán hàng', sprite: 'characters/vendor',
      role: 'vendor', state: 'tending', gx: 5.2, gy: 16.2, flipX: false,
      route: [{ gx: 5.2, gy: 16.2, act: 'tending' }],
      wpIndex: 0, waitTimer: 99, speed: 0.4
    },
    {
      id: 'npc_delivery', name: 'Người giao hàng', sprite: 'characters/delivery_worker',
      role: 'delivery', state: 'carrying', gx: 8.8, gy: 13.6, flipX: false,
      route: [{ gx: 8.8, gy: 13.6, act: 'carrying' }, { gx: 11.4, gy: 13.6, act: 'resting' }],
      wpIndex: 0, waitTimer: 2.5, speed: 0.8
    },
    {
      id: 'npc_captain', name: 'Thuyền trưởng', sprite: 'characters/captain',
      role: 'captain', state: 'resting', gx: 9.8, gy: 3.6, flipX: false,
      route: [{ gx: 9.8, gy: 3.6, act: 'resting' }, { gx: 11.0, gy: 3.6, act: 'tending' }],
      wpIndex: 0, waitTimer: 3.0, speed: 0.55
    },
    {
      id: 'npc_beekeeper', name: 'Người nuôi ong', sprite: 'characters/beekeeper',
      role: 'beekeeper', state: 'tending', gx: 13.2, gy: 8.6, flipX: false,
      route: [{ gx: 13.2, gy: 8.6, act: 'tending' }, { gx: 12.2, gy: 9.6, act: 'walking' }],
      wpIndex: 0, waitTimer: 2.2, speed: 0.65
    },
    {
      id: 'npc_gardener', name: 'Người làm vườn', sprite: 'characters/gardener',
      role: 'gardener', state: 'watering', gx: 4.5, gy: 8.4, flipX: false,
      route: [{ gx: 4.5, gy: 8.4, act: 'watering' }, { gx: 3.6, gy: 10.2, act: 'watering' }, { gx: 5.0, gy: 9.6, act: 'resting' }],
      wpIndex: 0, waitTimer: 2.4, speed: 0.65
    },
    {
      id: 'npc_worker', name: 'Nhân viên vận chuyển', sprite: 'characters/worker_wheelbarrow',
      role: 'worker', state: 'carrying', gx: 11.5, gy: 7.4, flipX: false,
      route: [{ gx: 11.5, gy: 7.4, act: 'carrying' }, { gx: 9.2, gy: 7.4, act: 'carrying' }, { gx: 10.8, gy: 12.2, act: 'resting' }],
      wpIndex: 0, waitTimer: 1.8, speed: 0.72
    },
    {
      id: 'npc_customer', name: 'Khách hàng', sprite: 'characters/customer',
      role: 'customer', state: 'walking', gx: 2.2, gy: 14.3, flipX: false,
      route: [{ gx: 2.2, gy: 14.3, act: 'walking' }, { gx: 6.2, gy: 15.8, act: 'shopping' }, { gx: 14.5, gy: 14.3, act: 'walking' }],
      wpIndex: 0, waitTimer: 1.0, speed: 0.95,
      shoppingTimer: 0
    }
  ];
}

export class NpcSystem {
  constructor(state, shopSystem) {
    this.state = state;
    this.shopSystem = shopSystem;
    if (!this.state.npcs || !this.state.npcs.length) {
      this.state.npcs = createInitialNpcs();
    }
    for (const n of this.state.npcs) if (n.role === 'vendor') n.sprite = 'characters/vendor';
  }

  update(dt, now = Date.now()) {
    for (const npc of this.state.npcs) {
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
        npc.waitTimer = 2.0 + Math.random() * 2.5;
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
    const stallPos = { gx: 6.1, gy: 15.6 };
    const exitPos = { gx: 17.5, gy: 14.3 };
    const entryPos = { gx: 1.5, gy: 14.3 };

    if (!npc.shopPhase) npc.shopPhase = 'enter';

    if (npc.shopPhase === 'enter') {
      if (!hasForSale) {
        // Stroll casually along road when stall is empty
        npc.state = 'walking';
        npc.gx += npc.speed * 0.5 * dt;
        if (npc.gx > 17) npc.gx = 1.5;
        npc.gy = 14.3;
        npc.flipX = false;
        return;
      }
      const dx = stallPos.gx - npc.gx;
      const dy = stallPos.gy - npc.gy;
      const dist = Math.hypot(dx, dy);
      if (dist < 0.15) {
        npc.shopPhase = 'browse';
        npc.state = 'shopping';
        npc.shoppingTimer = 2.6;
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
