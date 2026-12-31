import { useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { FinishOption, FurnitureKind } from '../../data/products';
import { getFabricBump, getStoneBump, getWoodBump } from './textures';

export type ModelProps = {
  kind: FurnitureKind;
  tone: string;
  materialType?: FinishOption['materialType'];
  frameTone?: string;
  frameMaterialType?: FinishOption['materialType'];
  scaleX?: number;
  lightIntensity?: number;
};

function makeMat(
  color: string,
  matType: FinishOption['materialType'] = 'fabric',
  extra: Partial<THREE.MeshStandardMaterialParameters> = {}
) {
  let roughness = 0.85;
  let metalness = 0.0;
  let bumpMap: THREE.Texture | null = null;
  let bumpScale = 0.012;

  if (matType === 'boucle') {
    roughness = 0.96;
    bumpMap = getFabricBump(true);
    bumpScale = 0.028;
  } else if (matType === 'fabric') {
    roughness = 0.9;
    bumpMap = getFabricBump(false);
    bumpScale = 0.012;
  } else if (matType === 'leather') {
    roughness = 0.42;
    metalness = 0.05;
    bumpMap = getFabricBump(false);
    bumpScale = 0.005;
  } else if (matType === 'wood') {
    roughness = 0.56;
    bumpMap = getWoodBump();
    bumpScale = 0.01;
  } else if (matType === 'stone') {
    roughness = 0.78;
    bumpMap = getStoneBump();
    bumpScale = 0.02;
  } else if (matType === 'metal') {
    roughness = 0.3;
    metalness = 0.78;
  } else if (matType === 'glass') {
    roughness = 0.25;
    metalness = 0.08;
  }

  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
    bumpMap: bumpMap || undefined,
    bumpScale: bumpMap ? bumpScale : 0,
    ...extra,
  });
}

function rBox(w: number, h: number, d: number, seg = 3, rad = 0.05) {
  return new RoundedBoxGeometry(w, h, d, seg, Math.min(rad, w / 2.2, h / 2.2, d / 2.2));
}

export function buildFurnitureGroup({
  kind,
  tone,
  materialType = 'fabric',
  frameTone = '#6b4d35',
  frameMaterialType = 'wood',
  scaleX = 1,
  lightIntensity = 0.55,
}: ModelProps): THREE.Group {
  const root = new THREE.Group();
  const primary = makeMat(tone, materialType);
  const frame = makeMat(frameTone, frameMaterialType);
  const inner = new THREE.Group();

  const add = (
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    pos: [number, number, number],
    rot?: [number, number, number],
    cast = true
  ) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(...pos);
    if (rot) m.rotation.set(...rot);
    m.castShadow = cast;
    m.receiveShadow = true;
    inner.add(m);
    return m;
  };

  if (kind === 'chair') {
    // Rowan Lounge Chair — sculpted walnut frame + pitched cushions
    add(rBox(1.14, 0.2, 0.96, 4, 0.07), primary, [0, 0.58, 0.05], [-0.08, 0, 0]);
    add(rBox(1.12, 0.84, 0.2, 4, 0.07), primary, [0, 1.0, -0.34], [-0.24, 0, 0]);
    // Wooden rails & seat cradle
    add(rBox(1.26, 0.065, 0.96, 2, 0.02), frame, [0, 0.45, 0.02], [-0.08, 0, 0]);
    [-0.6, 0.6].forEach((x) => {
      // Front leg
      add(new THREE.CylinderGeometry(0.036, 0.026, 0.86, 16), frame, [x, 0.42, 0.41], [0.05, 0, 0]);
      // Rear angled leg
      add(new THREE.CylinderGeometry(0.036, 0.026, 1.06, 16), frame, [x, 0.5, -0.38], [-0.22, 0, 0]);
      // Sculpted sloped arm
      add(rBox(0.085, 0.055, 0.92, 3, 0.022), frame, [x, 0.85, -0.02], [0.04, 0, 0]);
      // Side stretcher
      add(rBox(0.05, 0.055, 0.86, 2, 0.015), frame, [x, 0.34, 0.01], [-0.04, 0, 0]);
    });
    // Rear top rail
    add(rBox(1.24, 0.065, 0.06, 2, 0.02), frame, [0, 1.02, -0.5]);
  } else if (kind === 'dining-chair') {
    // Nook Dining Chair — steam-bent ash & woven cord seat
    add(rBox(0.76, 0.055, 0.72, 3, 0.018), primary, [0, 0.72, 0.02]);
    // Subtle woven seat rail border
    [-0.36, 0.36].forEach((x) => {
      add(new THREE.CylinderGeometry(0.028, 0.022, 0.74, 14), frame, [x, 0.36, 0.34], [0.05, 0, 0]);
      add(new THREE.CylinderGeometry(0.028, 0.022, 1.28, 14), frame, [x, 0.62, -0.32], [-0.1, 0, 0]);
      add(rBox(0.042, 0.04, 0.68, 2, 0.012), frame, [x, 0.28, 0]);
    });
    // Curved wishbone-style crest backrest
    const torusGeo = new THREE.TorusGeometry(0.42, 0.036, 14, 36, Math.PI * 0.95);
    add(torusGeo, frame, [0, 1.18, -0.26], [Math.PI * 0.42, 0, Math.PI * 0.025]);
    // Back vertical splats
    [-0.14, 0, 0.14].forEach((x) => {
      add(rBox(0.03, 0.46, 0.025, 2, 0.008), frame, [x, 0.98, -0.36], [-0.12, 0, 0]);
    });
  } else if (kind === 'sofa') {
    // Sunday Modular Sofa — deep rounded bouclé modules on recessed plinth
    add(rBox(2.42, 0.12, 1.0, 2, 0.02), frame, [0, 0.06, -0.02]);
    // Three modular seat cushions
    const segW = 0.82;
    [-segW, 0, segW].forEach((x) => {
      add(rBox(segW - 0.015, 0.42, 1.08, 4, 0.1), primary, [x, 0.32, 0.06]);
      // Soft back cushions
      add(rBox(segW - 0.02, 0.56, 0.34, 4, 0.12), primary, [x, 0.72, -0.32], [-0.1, 0, 0]);
    });
    // Wrap-around wide low rounded arms
    [-1.33, 1.33].forEach((x) => {
      add(rBox(0.32, 0.66, 1.14, 4, 0.13), primary, [x, 0.43, 0.02]);
    });
    // Continuous low back shell
    add(rBox(2.96, 0.64, 0.24, 4, 0.1), primary, [0, 0.48, -0.45]);
    // Accent linen pillow
    const pillowMat = makeMat(
      new THREE.Color(tone).offsetHSL(0, 0.03, -0.06).getStyle(),
      'fabric'
    );
    add(rBox(0.46, 0.42, 0.15, 4, 0.07), pillowMat, [-0.88, 0.68, -0.08], [-0.28, 0.35, -0.06]);
  } else if (kind === 'daybed') {
    // Solis Atelier Daybed — crisp mattress pad, bolster & oak trestle
    add(rBox(2.26, 0.09, 1.02, 3, 0.02), frame, [0, 0.38, 0]);
    add(rBox(2.22, 0.22, 0.98, 4, 0.06), primary, [0, 0.53, 0]);
    // Cylindrical bolster
    add(new THREE.CylinderGeometry(0.13, 0.13, 0.92, 24), primary, [-0.86, 0.74, 0], [Math.PI / 2, 0, 0]);
    [-0.86, 0.86].forEach((x) => {
      [-0.4, 0.4].forEach((z) => {
        add(new THREE.CylinderGeometry(0.038, 0.028, 0.38, 16), frame, [x, 0.19, z]);
      });
      add(rBox(0.055, 0.055, 0.82, 2, 0.015), frame, [x, 0.18, 0]);
    });
  } else if (kind === 'dining-table') {
    // Arlo Dining Table — beveled solid oak slab + architectural pillars
    add(rBox(2.6, 0.1, 1.24, 4, 0.025), primary, [0, 0.92, 0]);
    // Chamfered under-apron
    add(rBox(2.35, 0.06, 1.0, 2, 0.015), frame, [0, 0.85, 0]);
    [-0.92, 0.92].forEach((x) => {
      add(rBox(0.2, 0.86, 0.86, 3, 0.04), frame, [x, 0.43, 0]);
    });
    // Cross stretcher bar
    add(rBox(1.8, 0.055, 0.12, 2, 0.012), frame, [0, 0.28, 0]);
  } else if (kind === 'side-table') {
    // Forma Stone Side Table — monolithic fluted interlocking plinth
    add(new THREE.CylinderGeometry(0.56, 0.56, 0.12, 42), primary, [0, 0.76, 0]);
    add(new THREE.CylinderGeometry(0.38, 0.41, 0.68, 20), primary, [0, 0.35, 0]);
    // Interlocking architectural fins
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2;
      const fin = rBox(0.11, 0.66, 0.92, 2, 0.02);
      add(fin, primary, [0, 0.33, 0], [0, angle, 0]);
    }
  } else if (kind === 'coffee-table') {
    // Terra Oval Coffee Table — honed travertine oval + walnut cylinder pillars
    const topGeo = new THREE.CylinderGeometry(0.95, 0.95, 0.11, 48);
    const top = new THREE.Mesh(topGeo, primary);
    top.scale.set(1.22, 1, 0.72);
    top.position.set(0, 0.48, 0);
    top.castShadow = true;
    top.receiveShadow = true;
    inner.add(top);
    [-0.64, 0.64].forEach((x) => {
      add(new THREE.CylinderGeometry(0.19, 0.2, 0.44, 30), frame, [x, 0.22, 0]);
    });
  } else if (kind === 'desk') {
    // Vea Writing Desk — slim drawer fascia + tapered legs
    add(rBox(2.15, 0.065, 0.96, 3, 0.018), primary, [0, 0.95, 0]);
    add(rBox(2.0, 0.12, 0.86, 2, 0.018), primary, [0, 0.86, 0]);
    // Twin drawer handles
    const brass = makeMat('#b4986c', 'metal');
    [-0.5, 0.5].forEach((x) => {
      add(rBox(0.22, 0.018, 0.025, 2, 0.008), brass, [x, 0.86, 0.44]);
    });
    // Tapered legs
    [-0.95, 0.95].forEach((x) => {
      [-0.38, 0.38].forEach((z) => {
        add(new THREE.CylinderGeometry(0.036, 0.022, 0.84, 16), frame, [x, 0.42, z]);
      });
    });
  } else if (kind === 'lamp') {
    // Mira Floor Lamp — weighted brass base, slender stem, glowing linen shade
    add(new THREE.CylinderGeometry(0.38, 0.41, 0.055, 42), frame, [0, 0.028, 0]);
    add(new THREE.CylinderGeometry(0.022, 0.026, 2.02, 16), frame, [0, 1.03, 0]);
    add(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 16), frame, [0, 1.05, 0]);
    const shadeMat = makeMat(tone, 'fabric', {
      emissive: new THREE.Color('#ffdfa0'),
      emissiveIntensity: lightIntensity,
      side: THREE.DoubleSide,
    });
    add(new THREE.CylinderGeometry(0.36, 0.46, 0.52, 42, 1, true), shadeMat, [0, 2.04, 0], undefined, false);
    const bulbMat = new THREE.MeshStandardMaterial({
      color: '#fff4d6',
      emissive: '#ffcf7d',
      emissiveIntensity: Math.max(0.2, lightIntensity * 2.2),
    });
    add(new THREE.SphereGeometry(0.08, 16, 16), bulbMat, [0, 2.02, 0], undefined, false);
  } else if (kind === 'pendant') {
    // Lume Alabaster Pendant — ribbed dome suspended from brass rod
    add(new THREE.CylinderGeometry(0.18, 0.18, 0.04, 28), frame, [0, 2.38, 0]);
    add(new THREE.CylinderGeometry(0.018, 0.018, 1.15, 12), frame, [0, 1.8, 0]);
    add(new THREE.CylinderGeometry(0.085, 0.095, 0.12, 24), frame, [0, 1.24, 0]);
    const glassMat = makeMat(tone, 'glass', {
      emissive: new THREE.Color('#ffe8bc'),
      emissiveIntensity: lightIntensity,
      side: THREE.DoubleSide,
    });
    // Sculpted dome using LatheGeometry
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const angle = t * Math.PI * 0.5;
      pts.push(new THREE.Vector2(Math.sin(angle) * 0.68, Math.cos(angle) * 0.42));
    }
    const domeGeo = new THREE.LatheGeometry(pts, 48);
    add(domeGeo, glassMat, [0, 0.82, 0], undefined, false);
  } else if (kind === 'credenza') {
    // Kanso Fluted Credenza — rounded cabinet + vertical tambour slats + brass pulls
    add(rBox(2.5, 0.68, 0.72, 4, 0.08), primary, [0, 0.62, 0]);
    // Front vertical fluting slats
    const slats = 26;
    for (let i = 0; i < slats; i++) {
      const x = -1.12 + (i / (slats - 1)) * 2.24;
      add(new THREE.CylinderGeometry(0.018, 0.018, 0.6, 8), primary, [x, 0.62, 0.355]);
    }
    // Recessed brass pulls
    [-0.12, 0.12].forEach((x) => {
      add(rBox(0.025, 0.16, 0.03, 2, 0.008), frame, [x, 0.64, 0.38]);
    });
    // Short tapered legs
    [-1.02, -0.35, 0.35, 1.02].forEach((x) => {
      [-0.24, 0.24].forEach((z) => {
        add(new THREE.CylinderGeometry(0.038, 0.025, 0.3, 16), primary, [x, 0.15, z]);
      });
    });
  } else if (kind === 'bookshelf') {
    // Bren Architectural Shelf — staggered oak uprights + 5 shelves
    const levels = [0.1, 0.54, 0.98, 1.42, 1.86, 2.26];
    levels.forEach((y) => {
      add(rBox(1.88, 0.048, 0.52, 2, 0.012), primary, [0, y, 0]);
    });
    // Outer frame sides
    [-0.92, 0.92].forEach((x) => {
      add(rBox(0.048, 2.2, 0.52, 2, 0.012), primary, [x, 1.18, 0]);
    });
    // Asymmetric interior dividers
    const dividers: [number, number][] = [
      [-0.26, 0.32],
      [0.32, 0.76],
      [-0.4, 1.2],
      [0.2, 1.64],
      [-0.22, 2.06],
    ];
    dividers.forEach(([x, y]) => {
      add(rBox(0.042, 0.42, 0.5, 2, 0.01), frame, [x, y, 0]);
    });
    // Subtle ceramic vessel decor on one shelf
    const ceramic = makeMat('#dfd6c8', 'stone');
    add(new THREE.CylinderGeometry(0.075, 0.11, 0.22, 20), ceramic, [0.55, 1.11, 0]);
  }

  inner.scale.set(scaleX, 1, 1);

  // Normalize vertical grounding so bottom sits cleanly at y = 0
  const box = new THREE.Box3().setFromObject(inner);
  if (isFinite(box.min.y)) {
    inner.position.y -= box.min.y;
  }

  root.add(inner);
  return root;
}

export function ProceduralFurniture(props: ModelProps) {
  const group = useMemo(
    () => buildFurnitureGroup(props),
    [
      props.kind,
      props.tone,
      props.materialType,
      props.frameTone,
      props.frameMaterialType,
      props.scaleX,
      props.lightIntensity,
    ]
  );
  return <primitive object={group} />;
}
