import * as THREE from 'three';

const cache = new Map<string, THREE.CanvasTexture>();

function createCanvas(size = 256): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

export function getWoodBump(): THREE.CanvasTexture {
  const key = 'wood-bump';
  if (cache.has(key)) return cache.get(key)!;
  const [canvas, ctx] = createCanvas(256);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y++) {
    const wave = Math.sin(y * 0.14) * 14 + Math.sin(y * 0.04) * 20;
    const tone = Math.floor(118 + Math.sin((y + wave) * 0.25) * 28 + (Math.random() - 0.5) * 14);
    ctx.fillStyle = `rgb(${tone},${tone},${tone})`;
    ctx.fillRect(0, y, 256, 1);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  cache.set(key, tex);
  return tex;
}

export function getFabricBump(coarse = false): THREE.CanvasTexture {
  const key = coarse ? 'boucle-bump' : 'linen-bump';
  if (cache.has(key)) return cache.get(key)!;
  const [canvas, ctx] = createCanvas(256);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);
  if (coarse) {
    // Tactile looped bouclé texture
    for (let i = 0; i < 4200; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      const r = 1.2 + Math.random() * 2.2;
      const v = Math.floor(85 + Math.random() * 140);
      ctx.fillStyle = `rgba(${v},${v},${v},0.45)`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Fine woven linen cross-hatch
    for (let i = 0; i < 256; i += 3) {
      const v = 105 + Math.floor(Math.random() * 45);
      ctx.fillStyle = `rgba(${v},${v},${v},0.55)`;
      ctx.fillRect(i, 0, 1.5, 256);
      const h = 105 + Math.floor(Math.random() * 45);
      ctx.fillStyle = `rgba(${h},${h},${h},0.45)`;
      ctx.fillRect(0, i, 256, 1.5);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(coarse ? 3.2 : 4, coarse ? 3.2 : 4);
  cache.set(key, tex);
  return tex;
}

export function getStoneBump(): THREE.CanvasTexture {
  const key = 'stone-bump';
  if (cache.has(key)) return cache.get(key)!;
  const [canvas, ctx] = createCanvas(256);
  ctx.fillStyle = '#909090';
  ctx.fillRect(0, 0, 256, 256);
  // Subtle travertine horizontal veining
  for (let y = 0; y < 256; y += 2) {
    const shade = 120 + Math.sin(y * 0.08) * 26 + (Math.random() - 0.5) * 22;
    ctx.fillStyle = `rgba(${shade},${shade},${shade},0.65)`;
    ctx.fillRect(0, y, 256, 2);
  }
  for (let i = 0; i < 320; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const w = 4 + Math.random() * 18;
    const h = 1 + Math.random() * 2.5;
    const v = 55 + Math.floor(Math.random() * 45);
    ctx.fillStyle = `rgba(${v},${v},${v},0.35)`;
    ctx.fillRect(x, y, w, h);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  cache.set(key, tex);
  return tex;
}

export function getFloorPlanks(baseHex = '#cfc0a9'): THREE.CanvasTexture {
  const key = `floor-${baseHex}`;
  if (cache.has(key)) return cache.get(key)!;
  const [canvas, ctx] = createCanvas(512);
  const col = new THREE.Color(baseHex);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  const plankH = 64;
  for (let row = 0; row < 8; row++) {
    const y = row * plankH;
    const shift = (row % 2 === 0 ? 0 : 128);
    for (let x = -128; x < 512; x += 256) {
      const tint = (Math.random() - 0.5) * 0.07;
      const c = col.clone().offsetHSL(0, 0, tint);
      ctx.fillStyle = `#${c.getHexString()}`;
      ctx.fillRect(x + shift, y, 255, plankH - 1);
      // Subtle grain lines
      for (let g = 0; g < 10; g++) {
        ctx.fillStyle = `rgba(60,44,28,${0.03 + Math.random() * 0.04})`;
        ctx.fillRect(x + shift, y + Math.random() * plankH, 255, 1);
      }
      ctx.fillStyle = 'rgba(65,50,35,0.18)';
      ctx.fillRect(x + shift, y + plankH - 1, 256, 1);
      ctx.fillRect(x + shift + 255, y, 1, plankH);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3.5, 3.5);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.set(key, tex);
  return tex;
}
