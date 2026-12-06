/**
 * Animals System — 4 Foundation Species (Chicken, Cow, Pig, Sheep) inside empty pens.
 * Independent animal movement & states: hungry -> eating (3s) -> producing -> ready -> collect -> hungry.
 */
import { ANIMAL_MAP } from '../config/content.js';

export class AnimalsSystem {
  constructor(engine) {
    this.engine = engine;
  }

  buyPen(animalId) {
    const meta = ANIMAL_MAP[animalId];
    if (!meta) return false;
    if (meta.unlockLevel > this.engine.state.level) {
      this.engine.notify(`Chuồng ${meta.name} mở khóa ở Cấp ${meta.unlockLevel}.`, 'warn');
      return false;
    }
    if (this.engine.state.pens.some((p) => p.animalId === animalId)) {
      this.engine.notify(`Bạn đã có chuồng ${meta.name}.`, 'info');
      return false;
    }
    if (!this.engine.economy.spendCoins(meta.penCost)) {
      this.engine.notify(`Cần ${meta.penCost} Xu để xây chuồng ${meta.name}.`, 'warn');
      return false;
    }
    const idx = this.engine.state.pens.length;
    const slots = [[5, 7], [5, 4.5], [12, 7], [12, 10]];
    const [gx, gy] = slots[idx % slots.length];
    this.engine.state.pens.push({
      id: `pen_${animalId}`,
      animalId,
      gx,
      gy,
      animals: [],
    });
    this.engine.save();
    this.engine.notify(`Đã xây chuồng ${meta.name}. Hãy mua vật nuôi vào chuồng.`, 'good');
    this.engine.emit({ type: 'hud' });
    return true;
  }

  buyAnimal(penId) {
    const pen = this.engine.state.pens.find((p) => p.id === penId);
    if (!pen) return false;
    const meta = ANIMAL_MAP[pen.animalId];
    if (pen.animals.length >= 4) {
      this.engine.notify('Chuồng đã đủ tối đa 4 con.', 'warn');
      return false;
    }
    if (!this.engine.economy.spendCoins(meta.animalCost)) {
      this.engine.notify(`Cần ${meta.animalCost} Xu để mua ${meta.name}.`, 'warn');
      return false;
    }
    const idx = pen.animals.length;
    pen.animals.push({
      id: `${pen.animalId}_${Date.now()}_${idx}`,
      status: 'hungry', // Never auto-produces without feeding
      stateAt: Date.now(),
      ox: (idx % 2 === 0 ? -0.45 : 0.45),
      oy: (idx < 2 ? -0.35 : 0.35),
      vx: 0,
      vy: 0,
      facing: 1,
      nextMoveAt: Date.now() + 1500 + idx * 700,
    });
    this.engine.save();
    this.engine.notify(`Đã mua 1 ${meta.name}. Hãy cho ăn bằng ${meta.feedName}.`, 'good');
    this.engine.emit({ type: 'hud' });
    return true;
  }

  feed(penId, animalId = null) {
    const pen = this.engine.state.pens.find((p) => p.id === penId);
    if (!pen) return false;
    const meta = ANIMAL_MAP[pen.animalId];
    const list = animalId
      ? pen.animals.filter((a) => a.id === animalId && a.status === 'hungry')
      : pen.animals.filter((a) => a.status === 'hungry');
    if (!list.length) return false;

    let fed = 0;
    const now = Date.now();
    for (const a of list) {
      if (!this.engine.inventory.consume(meta.feedId, 1)) break;
      a.status = 'eating';
      a.stateAt = now;
      fed += 1;
    }
    if (!fed) {
      this.engine.notify(`Hết ${meta.feedName}. Hãy xay thêm ở Máy Thức Ăn Chăn Nuôi.`, 'warn');
      return false;
    }
    this.engine.save();
    this.engine.emit({ type: 'animal_fed', pen, count: fed, meta });
    return true;
  }

  collect(penId, animalId = null) {
    const pen = this.engine.state.pens.find((p) => p.id === penId);
    if (!pen) return false;
    const meta = ANIMAL_MAP[pen.animalId];
    const list = animalId
      ? pen.animals.filter((a) => a.id === animalId && a.status === 'ready')
      : pen.animals.filter((a) => a.status === 'ready');
    if (!list.length) return false;

    let got = 0;
    const now = Date.now();
    for (const a of list) {
      if (!this.engine.inventory.add(meta.productId, 1)) break;
      a.status = 'hungry';
      a.stateAt = now;
      this.engine.progression.addXp(meta.xp);
      got += 1;
    }
    if (!got) return false;
    this.engine.save();
    this.engine.emit({ type: 'animal_collected', pen, count: got, meta });
    return true;
  }

  tick(now) {
    let changed = false;
    for (const pen of this.engine.state.pens) {
      const meta = ANIMAL_MAP[pen.animalId];
      if (!meta) continue;
      for (const a of pen.animals) {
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
    return changed;
  }
}
