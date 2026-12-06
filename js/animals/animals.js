/**
 * Animals System (Section 05)
 * Chicken, Cow, Pig, Sheep with 7 distinct states:
 * hungry, eating, producing, ready, resting, walking, goofy.
 * Supports swipe-feeding across multiple animals; never produces without feed.
 */
import { ANIMAL_MAP } from '../config/content.js';

export class AnimalsSystem {
  constructor(state, inventory, economy, progression, bus) {
    this.state = state;
    this.inventory = inventory;
    this.economy = economy;
    this.progression = progression;
    this.bus = bus;
  }

  syncOffline(now = Date.now()) {
    for (const pen of this.state.pens) {
      const def = ANIMAL_MAP[pen.animalType];
      if (!def) continue;
      for (const a of pen.animals) {
        if ((a.state === 'eating' || a.state === 'producing') && a.fedAt > 0) {
          const elapsed = (now - a.fedAt) / 1000;
          if (elapsed >= def.produceSec) {
            a.state = 'ready';
          } else if (elapsed >= 3 && a.state === 'eating') {
            a.state = 'producing';
          }
        }
      }
    }
  }

  update(dt, now = Date.now()) {
    for (const pen of this.state.pens) {
      const def = ANIMAL_MAP[pen.animalType];
      if (!def) continue;
      for (const a of pen.animals) {
        if (a.state === 'eating' || a.state === 'producing') {
          const elapsed = (now - a.fedAt) / 1000;
          if (elapsed >= def.produceSec) {
            a.state = 'ready';
          } else if (elapsed >= 3 && a.state === 'eating') {
            a.state = 'producing';
          }
        }
        // Decorative wandering & goofy behavior inside pen (NEVER alters production)
        a.behaviorTimer = (a.behaviorTimer ?? 2) - dt;
        if (a.behaviorTimer <= 0) {
          a.behaviorTimer = 2.2 + Math.random() * 2.8;
          if (a.state === 'hungry' || a.state === 'resting' || a.state === 'walking' || a.state === 'goofy') {
            const roll = Math.random();
            if (a.fedAt === 0) {
              // Unfed animals cycle between hungry, walking, goofy, resting while waiting for food
              a.visualSubState = roll < 0.4 ? 'walking' : roll < 0.7 ? 'goofy' : roll < 0.85 ? 'resting' : 'hungry';
            }
          } else if (a.state === 'producing') {
            a.visualSubState = Math.random() < 0.5 ? 'walking' : 'resting';
          } else if (a.state === 'ready') {
            a.visualSubState = 'goofy';
          }
          a.targetOx = (Math.random() - 0.5) * 0.9;
          a.targetOy = (Math.random() - 0.5) * 0.9;
        }
        // Smooth local movement inside pen
        const ox = a.ox ?? 0;
        const oy = a.oy ?? 0;
        const tx = a.targetOx ?? 0;
        const ty = a.targetOy ?? 0;
        if (a.visualSubState === 'walking' || a.state === 'producing' || def.aquatic) {
          const dx = tx - ox;
          const dy = ty - oy;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.03) {
            const step = Math.min(dist, dt * 0.35);
            const nx = Math.max(-0.4, Math.min(0.4, ox + (dx / dist) * step));
            const ny = Math.max(-0.4, Math.min(0.4, oy + (dy / dist) * step));
            const minSpace = def.aquatic ? 0.17 : 0.25;
            if (!pen.animals.some(other => other !== a && Math.hypot((other.ox || 0)-nx,(other.oy || 0)-ny) < minSpace)) { a.ox = nx; a.oy = ny; }
            a.flipX = dx < 0;
          }
        }
      }
    }
  }

  triggerGoofy(animalId) {
    for (const pen of this.state.pens) {
      const a = pen.animals.find(x => x.id === animalId);
      if (a) {
        a.visualSubState = 'goofy';
        a.behaviorTimer = 2.5;
        this.bus.emit('animals:goofy', { pen, animal: a });
        return { ok: true };
      }
    }
    return { ok: false };
  }

  feedAnimal(penId, animalId, now = Date.now()) {
    const pen = this.state.pens.find(p => p.id === penId);
    if (!pen) return { ok: false, reason: 'Không tìm thấy chuồng.' };
    const def = ANIMAL_MAP[pen.animalType];
    const animal = pen.animals.find(a => a.id === animalId);
    if (!animal) return { ok: false, reason: 'Không tìm thấy vật nuôi.' };
    if (animal.state !== 'hungry') return { ok: false, reason: 'Vật nuôi chưa đói.' };
    if (!this.inventory.consume(def.feedId, 1)) {
      return { ok: false, reason: `Thiếu ${def.feedName}! Hãy làm ở Máy thức ăn.` };
    }
    animal.state = 'eating';
    animal.visualSubState = 'eating';
    animal.fedAt = now;
    this.bus.emit('animals:fed', { pen, animal, def });
    return { ok: true, animal };
  }

  feedPenAll(penId, now = Date.now()) {
    const pen = this.state.pens.find(p => p.id === penId);
    if (!pen) return { ok: false, fed: 0, reason: 'Không tìm thấy chuồng.' };
    let fed = 0;
    let lastReason = '';
    for (const a of pen.animals) {
      if (a.state === 'hungry') {
        const res = this.feedAnimal(penId, a.id, now);
        if (res.ok) fed++;
        else { lastReason = res.reason; break; }
      }
    }
    if (fed === 0) return { ok: false, fed: 0, reason: lastReason || 'Tất cả vật nuôi trong chuồng đã ăn rồi.' };
    return { ok: true, fed };
  }

  collectAnimal(penId, animalId) {
    const pen = this.state.pens.find(p => p.id === penId);
    if (!pen) return { ok: false, reason: 'Không tìm thấy chuồng.' };
    const def = ANIMAL_MAP[pen.animalType];
    const animal = pen.animals.find(a => a.id === animalId);
    if (!animal || animal.state !== 'ready') return { ok: false, reason: 'Chưa có sản phẩm để thu.' };
    const addRes = this.inventory.add(def.productId, 1);
    if (!addRes.ok) return addRes; // Barn full -> keep product on animal!
    if (def.aquatic) {
      pen.animals = pen.animals.filter(a => a.id !== animal.id); // Harvested fish/shrimp/crab leave the pond.
    } else {
      animal.state = 'hungry';
      animal.visualSubState = 'hungry';
      animal.fedAt = 0;
    }
    this.progression.addXp(def.xp);
    this.bus.emit('animals:collected', { pen, animal, def });
    return { ok: true, productId: def.productId, xp: def.xp };
  }

  collectPenAll(penId) {
    const pen = this.state.pens.find(p => p.id === penId);
    if (!pen) return { ok: false, collected: 0, reason: 'Không tìm thấy chuồng.' };
    let collected = 0;
    let lastReason = '';
    for (const a of [...pen.animals]) {
      if (a.state === 'ready') {
        const res = this.collectAnimal(penId, a.id);
        if (res.ok) collected++;
        else { lastReason = res.reason; break; }
      }
    }
    if (collected === 0) return { ok: false, collected: 0, reason: lastReason || 'Chưa có sản phẩm sẵn sàng.' };
    return { ok: true, collected };
  }

  buyAnimal(penId) {
    const pen = this.state.pens.find(p => p.id === penId);
    if (!pen) return { ok: false, reason: 'Không tìm thấy chuồng.' };
    const def = ANIMAL_MAP[pen.animalType];
    if (def.unlockLevel > this.state.level) return { ok: false, reason: 'Chưa đủ cấp để mua.' };
    if (pen.animals.length >= def.maxPerPen) {
      return { ok: false, reason: `Chuồng đã đạt tối đa ${def.maxPerPen} con.` };
    }
    const spots = [[-.35,-.35],[.35,.35],[-.35,.35],[.35,-.35],[0,0],[.35,0],[-.35,0],[0,.35],[0,-.35]];
    const spot = spots.find(([x,y])=>!pen.animals.some(a=>Math.hypot((a.ox||0)-x,(a.oy||0)-y)<0.23));
    if (!spot) return { ok: false, reason: 'Khu nuôi đang quá chật; hãy thử lại sau.' };
    if (!this.economy.spendCoins(def.animalCost)) {
      return { ok: false, reason: `Cần ${def.animalCost} xu để mua ${def.name}.` };
    }
    const animal = {
      id: `${def.id}_${Date.now()}_${Math.floor(Math.random() * 999)}`,
      state: 'hungry',
      visualSubState: 'hungry',
      fedAt: 0,
      ox: spot[0],
      oy: spot[1],
      flipX: false
    };
    pen.animals.push(animal);
    this.bus.emit('animals:bought', { pen, animal });
    return { ok: true, animal };
  }
}
