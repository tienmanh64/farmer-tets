/**
 * Farming System — 5 Foundation Crops, 5 Growth Stages, 1 Seed -> 2 Harvest, Direct Growth (No Forced Watering).
 */
import { CROP_MAP } from '../config/content.js';
import { getMaxPlotsForLevel } from '../config/progression.js';

export class FarmingSystem {
  constructor(engine) {
    this.engine = engine;
  }

  getProgress(plot, now = Date.now()) {
    if (!plot.cropId) return { stage: -1, ready: false, remainSec: 0, pct: 0 };
    const crop = CROP_MAP[plot.cropId];
    if (!crop) return { stage: -1, ready: false, remainSec: 0, pct: 0 };
    const elapsed = Math.max(0, (now - plot.plantedAt) / 1000);
    const pct = Math.min(1, elapsed / crop.growSec);
    const remainSec = Math.max(0, Math.ceil(crop.growSec - elapsed));
    // 5 distinct stages: 0=seed, 1=sprout, 2=growing, 3=near_mature, 4=mature
    const stage = pct >= 1 ? 4 : Math.min(3, Math.floor(pct * 4));
    return { stage, ready: pct >= 1, remainSec, pct };
  }

  plant(plotId, cropId) {
    const plot = this.engine.state.plots.find((p) => p.id === plotId);
    const crop = CROP_MAP[cropId];
    if (!plot || !crop || plot.cropId) return false;
    if (crop.unlockLevel > this.engine.state.level) {
      this.engine.notify(`${crop.name} mở khóa ở Cấp ${crop.unlockLevel}.`, 'warn');
      return false;
    }
    if (this.engine.inventory.count(cropId) >= 1) {
      this.engine.inventory.consume(cropId, 1);
    } else if (this.engine.economy.canSpendCoins(crop.seedCost)) {
      this.engine.economy.spendCoins(crop.seedCost);
    } else {
      this.engine.notify(`Không đủ hạt giống hoặc ${crop.seedCost} Xu để gieo ${crop.name}.`, 'warn');
      return false;
    }
    plot.cropId = cropId;
    plot.plantedAt = Date.now();
    this.engine.save();
    this.engine.emit({ type: 'planted', plot, crop });
    return true;
  }

  harvest(plotId) {
    const plot = this.engine.state.plots.find((p) => p.id === plotId);
    if (!plot || !plot.cropId) return false;
    const prog = this.getProgress(plot);
    if (!prog.ready) return false;
    const crop = CROP_MAP[plot.cropId];
    if (!this.engine.inventory.add(crop.id, 2)) return false;
    plot.cropId = null;
    plot.plantedAt = 0;
    this.engine.progression.addXp(crop.xp);
    this.engine.save();
    this.engine.emit({ type: 'harvested', plot, crop, qty: 2 });
    return true;
  }

  buyPlot() {
    const st = this.engine.state;
    const maxP = getMaxPlotsForLevel(st.level);
    if (st.plots.length >= maxP) {
      this.engine.notify(`Đã đạt tối đa ${maxP} ô đất ở Cấp ${st.level}. Lên cấp để mở thêm.`, 'warn');
      return false;
    }
    const cost = 20 + st.plots.length * 8;
    if (!this.engine.economy.spendCoins(cost)) {
      this.engine.notify(`Cần ${cost} Xu để mua thêm ô đất.`, 'warn');
      return false;
    }
    const idx = st.plots.length;
    const col = idx % 6;
    const row = Math.floor(idx / 6);
    st.plots.push({ id: `plot_${idx + 1}`, gx: 5 + col, gy: 11 + row, cropId: null, plantedAt: 0 });
    this.engine.save();
    this.engine.notify('Đã mua thêm 1 ô đất trồng.', 'good');
    this.engine.emit({ type: 'hud' });
    return true;
  }
}
