/**
 * Building, Placement, Moving, Roads, Decor & Land Expansion System (Section 14)
 * Enforces footprint collision; moving a machine preserves its production queue & ready outputs.
 */
import { ANIMAL_MAP, MACHINE_MAP, DECOR_MAP } from '../config/content.js';

export class BuildingSystem {
  constructor(state, economy, inventory, world, beekeeping, bus) {
    this.state = state;
    this.economy = economy;
    this.inventory = inventory;
    this.world = world;
    this.beekeeping = beekeeping;
    this.bus = bus;
  }

  placeMachine(machineType, gx, gy) {
    const def = MACHINE_MAP[machineType];
    if (!def) return { ok: false, reason: 'Nhà máy không hợp lệ.' };
    if (def.unlockLevel > this.state.level) return { ok: false, reason: `Mở khóa ${def.name} ở Cấp ${def.unlockLevel}.` };
    if (this.state.machines.some(m => m.type === machineType)) return { ok: false, reason: `Bạn đã xây ${def.name} rồi.` };
    const [fw, fh] = def.footprint;
    if (!this.world.canPlaceFootprint(gx, gy, fw, fh, this.state)) {
      return { ok: false, reason: 'Vị trí đặt bị trùng hoặc vướng vật cản.' };
    }
    if (!this.economy.spendCoins(def.buildCost)) {
      return { ok: false, reason: `Cần ${def.buildCost} xu để xây ${def.name}.` };
    }
    const machine = {
      id: `mach_${machineType}_${Date.now()}`,
      type: machineType,
      gx, gy,
      footprint: [fw, fh],
      queue: [],
      readyOutputs: []
    };
    this.state.machines.push(machine);
    this.bus.emit('building:placed', machine);
    return { ok: true, machine };
  }

  placePen(animalType, gx, gy) {
    const def = ANIMAL_MAP[animalType];
    if (!def) return { ok: false, reason: 'Chuồng không hợp lệ.' };
    if (def.unlockLevel > this.state.level) return { ok: false, reason: `Mở khóa chuồng ${def.name} ở Cấp ${def.unlockLevel}.` };
    if (this.state.pens.some(p => p.animalType === animalType)) return { ok: false, reason: `Đã có chuồng ${def.name}.` };
    if (!this.world.canPlaceFootprint(gx, gy, 2, 2, this.state)) {
      return { ok: false, reason: 'Vị trí đặt chuồng bị vướng.' };
    }
    if (!this.economy.spendCoins(def.penCost)) {
      return { ok: false, reason: `Cần ${def.penCost} xu để xây chuồng ${def.name}.` };
    }
    const pen = {
      id: `pen_${animalType}_${Date.now()}`,
      animalType,
      gx, gy,
      footprint: [2, 2],
      animals: def.aquatic ? [] : [
        { id: `${animalType}_init_1`, state: 'hungry', visualSubState: 'hungry', fedAt: 0, ox: -0.25, oy: 0.1, flipX: false },
        { id: `${animalType}_init_2`, state: 'hungry', visualSubState: 'hungry', fedAt: 0, ox: 0.25, oy: -0.1, flipX: true }
      ]
    };
    this.state.pens.push(pen);
    this.bus.emit('building:placed', pen);
    return { ok: true, pen };
  }

  placeDecorOrRoad(decorId, gx, gy) {
    const def = DECOR_MAP[decorId];
    if (!def) return { ok: false, reason: 'Vật trang trí không hợp lệ.' };
    if (def.unlockLevel > this.state.level) return { ok: false, reason: `Mở khóa ở Cấp ${def.unlockLevel}.` };
    if (!this.world.isTileBuildable(gx, gy, this.state)) {
      return { ok: false, reason: 'Vị trí này không thể đặt.' };
    }
    if (!this.economy.spendCoins(def.cost)) {
      return { ok: false, reason: `Cần ${def.cost} xu.` };
    }
    if (def.type === 'road') {
      this.state.roads.push({ id: `road_${gx}_${gy}`, gx, gy, tile: 'dirt_path' });
      this.world.applyStateOverrides(this.state);
      this.bus.emit('building:roadPlaced', { gx, gy });
      return { ok: true };
    }
    const d = { id: `dec_${decorId}_${Date.now()}`, type: decorId, gx, gy };
    this.state.decorations.push(d);
    this.bus.emit('building:decorPlaced', d);
    return { ok: true, decor: d };
  }

  moveEntity(entityKind, entityId, gx, gy) {
    let target = null;
    let fw = 2, fh = 2;
    if (entityKind === 'machine') {
      target = this.state.machines.find(m => m.id === entityId);
      if (target) [fw, fh] = target.footprint || [2, 2];
    } else if (entityKind === 'pen') {
      target = this.state.pens.find(p => p.id === entityId);
    } else if (entityKind === 'building') {
      target = this.state.buildings.find(b => b.id === entityId);
      if (target) [fw, fh] = target.footprint || [2, 2];
    } else if (entityKind === 'beehive' && this.state.beehive?.id === entityId) {
      target = this.state.beehive;
    } else if (entityKind === 'plot') {
      target = this.state.plots.find(p => p.id === entityId);
      fw = 1; fh = 1;
    }
    if (!target) return { ok: false, reason: 'Không tìm thấy đối tượng cần di chuyển.' };
    if (!this.world.canPlaceFootprint(gx, gy, fw, fh, this.state, target.id)) {
      return { ok: false, reason: 'Vị trí mới bị vướng công trình khác.' };
    }
    // Preserves machine queue, readyOutputs, animal states, and crop growth timestamps!
    target.gx = gx;
    target.gy = gy;
    this.bus.emit('building:moved', { entityKind, target });
    return { ok: true, target };
  }

  unlockExpansion() {
    if (this.state.unlockedExpansion) return { ok: false, reason: 'Khu đất mở rộng đã được mở khóa.' };
    if (this.state.level < 5) return { ok: false, reason: 'Cần đạt Cấp 5 để mở rộng đất.' };
    if (!this.economy.canAffordCoins(300)) return { ok: false, reason: 'Cần 300 xu để mở rộng khu đất phía Đông.' };
    this.economy.spendCoins(300);
    this.state.unlockedExpansion = true;
    this.world.applyStateOverrides(this.state);
    this.bus.emit('building:expanded');
    return { ok: true };
  }
}
