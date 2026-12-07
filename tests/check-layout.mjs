// Chạy: node tests/check-layout.mjs   — kiểm tra bố cục + asset mà không cần trình duyệt
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { FARM } from '../data/farm.js?v=5'; import { World } from '../js/world.js?v=5';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'assets/manifest.json'), 'utf8'));
let fail = 0; const bad = (m) => { fail++; console.log('✗', m); };
const world = new World(FARM);
world.warnings.forEach(bad);
for (const k of world.neededKeys()) {
  const m = manifest[k]; if (!m) { bad('thiếu key manifest: ' + k); continue; }
  if (!fs.existsSync(path.join(root, 'assets', m.file))) bad('thiếu file: ' + m.file);
}
for (const [k, m] of Object.entries(manifest)) if (m.type === 'sheet') {
  const [fw, fh] = m.frame; if (m.frames > m.cols * Math.ceil(m.frames / m.cols)) bad('sheet sai: ' + k);
}
const ents = world.entities.length;
console.log(`${fail ? '' : '✓ '}${ents} entity, ${world.neededKeys().length} asset key, ${fail} lỗi`);
process.exit(fail ? 1 : 0);
