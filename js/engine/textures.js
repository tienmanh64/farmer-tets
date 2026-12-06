/**
 * Procedural Painterly 2.5D Cartoon Textures (CanvasTexture for Three.js)
 * Eliminates flat plastic colors — gives sunlit meadow grass, warm dirt roads,
 * furrowed soil, shimmering water, and striped market awning.
 */
import * as THREE from 'three';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function createGrassTexture() {
  const c = makeCanvas(512, 512);
  const g = c.getContext('2d');
  // Rich sunlit Hay Day-style meadow base
  const grad = g.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, '#72c42b');
  grad.addColorStop(0.5, '#68b924');
  grad.addColorStop(1, '#78ca30');
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 512);

  // Soft painterly dappled light patches
  for (let i = 0; i < 45; i++) {
    const x = (i * 97) % 512;
    const y = (i * 151) % 512;
    const r = 24 + (i % 5) * 14;
    g.fillStyle = i % 2 === 0 ? 'rgba(166, 232, 74, 0.22)' : 'rgba(72, 148, 22, 0.16)';
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }

  // Crisp grass blade tufts
  for (let i = 0; i < 420; i++) {
    const x = (i * 73 + (i % 7) * 19) % 512;
    const y = (i * 131 + (i % 5) * 23) % 512;
    g.strokeStyle = i % 3 === 0 ? '#9be84d' : i % 3 === 1 ? '#4ea119' : '#85d637';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x - 3, y - 8);
    g.moveTo(x, y);
    g.lineTo(x + 3, y - 7);
    g.stroke();
  }

  // Tiny wild meadow flowers
  const flowerCols = ['#fffbeb', '#fef08a', '#fbcfe8'];
  for (let i = 0; i < 28; i++) {
    const x = (i * 193 + 29) % 512;
    const y = (i * 257 + 41) % 512;
    g.fillStyle = flowerCols[i % flowerCols.length];
    g.beginPath();
    g.arc(x, y, 2.6, 0, Math.PI * 2);
    g.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 9);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createDirtRoadTexture() {
  const c = makeCanvas(256, 256);
  const g = c.getContext('2d');
  g.fillStyle = '#b4692c';
  g.fillRect(0, 0, 256, 256);

  // Warm center packed earth & soft wheel ruts
  const grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#8c5323');
  grad.addColorStop(0.14, '#bd7232');
  grad.addColorStop(0.32, '#a35e26');
  grad.addColorStop(0.5, '#c97e3b');
  grad.addColorStop(0.68, '#a35e26');
  grad.addColorStop(0.86, '#bd7232');
  grad.addColorStop(1, '#8c5323');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);

  // Subtle pebbles & grain
  for (let i = 0; i < 240; i++) {
    const x = (i * 67) % 256;
    const y = (i * 113) % 256;
    g.fillStyle = i % 2 === 0 ? 'rgba(255, 224, 178, 0.22)' : 'rgba(84, 42, 12, 0.24)';
    g.beginPath();
    g.arc(x, y, 1.5 + (i % 3), 0, Math.PI * 2);
    g.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(10, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSoilTexture() {
  const c = makeCanvas(256, 256);
  const g = c.getContext('2d');
  g.fillStyle = '#7c4319';
  g.fillRect(0, 0, 256, 256);

  // Tilled farm furrows (exact cozy plowed soil look)
  for (let y = 10; y < 256; y += 32) {
    const rg = g.createLinearGradient(0, y - 10, 0, y + 18);
    rg.addColorStop(0, '#5a2d0c');
    rg.addColorStop(0.45, '#9b5723');
    rg.addColorStop(1, '#5a2d0c');
    g.fillStyle = rg;
    g.fillRect(8, y - 10, 240, 26);
  }
  // Wooden border frame hint
  g.strokeStyle = '#4e270a';
  g.lineWidth = 10;
  g.strokeRect(5, 5, 246, 246);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createWaterTexture() {
  const c = makeCanvas(256, 256);
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#1e88b5');
  grad.addColorStop(0.5, '#29a8d8');
  grad.addColorStop(1, '#1c7ea8');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);

  g.strokeStyle = 'rgba(224, 247, 255, 0.35)';
  g.lineWidth = 3;
  for (let i = 0; i < 18; i++) {
    const x = (i * 47) % 220;
    const y = (i * 61) % 240 + 8;
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x + 18, y - 5, x + 36, y);
    g.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createStripedAwningTexture() {
  const c = makeCanvas(256, 128);
  const g = c.getContext('2d');
  for (let i = 0; i < 8; i++) {
    g.fillStyle = i % 2 === 0 ? '#dc2626' : '#fffbeb';
    g.fillRect(i * 32, 0, 32, 128);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
