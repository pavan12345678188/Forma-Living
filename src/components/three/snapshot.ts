import * as THREE from 'three';
import type { FinishOption, FurnitureKind } from '../../data/products';
import { buildFurnitureGroup } from './FurnitureModels';

// Single shared offscreen WebGLRenderer so we can render crisp studio thumbnails
// for ALL 12 products & finish swatches without hitting browser WebGL context limits.
let renderer: THREE.WebGLRenderer | null = null;
const snapshotCache = new Map<string, string>();
const queue: Array<() => void> = [];
let pumping = false;

function getRenderer() {
  if (renderer) return renderer;
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(420, 420);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  return renderer;
}

function renderOne(
  kind: FurnitureKind,
  tone: string,
  materialType: FinishOption['materialType'],
  frameTone: string,
  frameMaterialType: FinishOption['materialType']
): string {
  const r = getRenderer();
  const scene = new THREE.Scene();

  const amb = new THREE.AmbientLight('#fffaf2', 1.15);
  scene.add(amb);
  const key = new THREE.DirectionalLight('#fff5e4', 2.0);
  key.position.set(4, 6, 4.5);
  scene.add(key);
  const rim = new THREE.DirectionalLight('#e8eef5', 0.85);
  rim.position.set(-4, 3, -3);
  scene.add(rim);
  const fill = new THREE.HemisphereLight('#f8f4ed', '#9c8f7d', 0.9);
  scene.add(fill);

  const model = buildFurnitureGroup({
    kind,
    tone,
    materialType,
    frameTone,
    frameMaterialType,
    lightIntensity: 0.45,
  });
  scene.add(model);

  const box = new THREE.Box3().setFromObject(model);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  // Soft studio ground shadow disc
  const shadowGeo = new THREE.CircleGeometry(Math.max(size.x, size.z) * 0.68, 32);
  const shadowMat = new THREE.MeshBasicMaterial({
    color: '#6b5e4c',
    transparent: true,
    opacity: 0.14,
  });
  const shadow = new THREE.Mesh(shadowGeo, shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(center.x, 0.002, center.z);
  scene.add(shadow);

  const maxDim = Math.max(size.x, size.y, size.z);
  const dist = maxDim * 2.15;
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(center.x + dist * 0.68, center.y + dist * 0.42, center.z + dist * 0.88);
  camera.lookAt(center);

  r.render(scene, camera);
  const dataUrl = r.domElement.toDataURL('image/png');

  scene.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
      else obj.material.dispose();
    }
  });
  return dataUrl;
}

function pump() {
  if (pumping || queue.length === 0) return;
  pumping = true;
  requestAnimationFrame(() => {
    const task = queue.shift();
    if (task) task();
    pumping = false;
    pump();
  });
}

export function requestSnapshot(
  kind: FurnitureKind,
  tone: string,
  materialType: FinishOption['materialType'] = 'fabric',
  frameTone = '#6b4d35',
  frameMaterialType: FinishOption['materialType'] = 'wood'
): Promise<string | null> {
  const key = `${kind}|${tone}|${materialType}|${frameTone}|${frameMaterialType}`;
  if (snapshotCache.has(key)) return Promise.resolve(snapshotCache.get(key)!);

  return new Promise((resolve) => {
    queue.push(() => {
      try {
        if (snapshotCache.has(key)) {
          resolve(snapshotCache.get(key)!);
          return;
        }
        const url = renderOne(kind, tone, materialType, frameTone, frameMaterialType);
        snapshotCache.set(key, url);
        resolve(url);
      } catch {
        resolve(null);
      }
    });
    pump();
  });
}
