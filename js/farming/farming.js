/**
 * Farming System (Section 04)
 * Plant, batch swipe-plant, 5 visual growth stages, timestamp offline growth,
 * harvest & swipe-harvest (+2 yield to Silo, +XP), buy new plots.
 */
import { CROP_MAP } from '../config/content.js';
import { getLevelInfo } from '../config/progression.js';

export class FarmingSystem {
  constructor(state, inventory, economy, progression, world, bus) {
    this.state = state;
    this.inventory = inventory;
    this.economy = economy;
    this.progression = progression;
    this.world = world;
    this.bus = bus;
  }

  getPlotStatus(plot, now = Date.now()) {
    if (!plot.cropId) {
      return { state: 'empty', stageIndex: -1, progress: 0, remainingSec: 0, sprite: null };
    }
    const crop = CROP_MAP[plot.cropId];
    if (!crop) return { state: 'empty', stageIndex: -1, progress: 0, remainingSec: 0, sprite: null };
    const elapsedSec = Math.max(0, (now - plot.plantedAt) / 1000);
    const progress = Math.min(1, elapsedSec / crop.growSec);
    const remainingSec = Math.max(0, Math.ceil(crop.growSec - elapsedSec));
    if (progress >= 1) {
      return { state: 'ready', stageIndex: 4, progress: 1, remainingSec: 0, sprite: crop.stages[4] };
    }
    // 4 pre-ripe visual stages: 0=seeded, 1=sprout, 2=young, 3=growing
    const stageIndex = Math.min(3, Math.floor(progress * 4));
    return { state: 'growing', stageIndex, progress, remainingSec, sprite: crop.stages[stageIndex] };
  }

  plant(plotId, cropId, now = Date.now()) {
    const plot = this.state.plots.find(p => p.id === plotId);
    const crop = CROP_MAP[cropId];
    if (!plot || !crop) return { ok: false, reason: 'Ô đất hoặc hạt giống không hợp lệ.' };
    if (plot.cropId) return { ok: false, reason: 'Ô đất đang có cây.' };
    if (crop.unlockLevel > this.state.level) {
      return { ok: false, reason: `Mở khóa ${crop.name} ở Cấp ${crop.unlockLevel}.` };
    }
    // Hay Day style: use 1 seed from Silo if available; if 0 in Silo, buy 1 seed with coins so player never soft-locks
    if (this.inventory.has(cropId, 1)) {
      this.inventory.consume(cropId, 1);
    } else if (this.economy.canAffordCoins(crop.seedCost)) {
      this.economy.spendCoins(crop.seedCost);
    } else {
      return { ok: false, reason: `Không đủ hạt ${crop.name} hoặc xu (${crop.seedCost} xu).` };
    }
    plot.cropId = cropId;
    plot.plantedAt = now;
    this.bus.emit('farming:planted', { plot, crop });
    return { ok: true, plot };
  }

  harvest(plotId, now = Date.now()) {
    const plot = this.state.plots.find(p => p.id === plotId);
    if (!plot || !plot.cropId) return { ok: false, reason: 'Ô đất trống.' };
    const status = this.getPlotStatus(plot, now);
    if (status.state !== 'ready') return { ok: false, reason: `Còn ${status.remainingSec} giây nữa mới chín.` };
    const crop = CROP_MAP[plot.cropId];
    const addRes = this.inventory.add(crop.id, crop.yieldQty);
    if (!addRes.ok) return addRes; // Silo full -> do NOT lose crop!
    plot.cropId = null;
    plot.plantedAt = 0;
    this.progression.addXp(crop.xp);
    this.bus.emit('farming:harvested', { plot, crop, qty: crop.yieldQty, xp: crop.xp });
    return { ok: true, crop, qty: crop.yieldQty, xp: crop.xp };
  }

  getNextPlotCost() {
    return 15 + Math.max(0, this.state.plots.length - 6) * 10;
  }

  buyPlot(gx, gy) {
    const maxPlots = getLevelInfo(this.state.level).maxPlots;
    if (this.state.plots.length >= maxPlots) {
      return { ok: false, reason: `Tối đa ${maxPlots} ô đất ở Cấp ${this.state.level}.` };
    }
    if (!this.world.isTileBuildable(gx, gy, this.state)) {
      return { ok: false, reason: 'Vị trí này không thể đặt ô đất.' };
    }
    const cost = this.getNextPlotCost();
    if (!this.economy.spendCoins(cost)) {
      return { ok: false, reason: `Cần ${cost} xu để mua thêm ô đất.` };
    }
    const plot = { id: `plot_${Date.now()}_${Math.floor(Math.random() * 999)}`, gx, gy, cropId: null, plantedAt: 0 };
    this.state.plots.push(plot);
    this.bus.emit('farming:plotAdded', plot);
    return { ok: true, plot };
  }
}
