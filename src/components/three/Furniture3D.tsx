import React, { Component, Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { FinishOption, FurnitureKind } from '../../data/products';
import { ProceduralFurniture } from './FurnitureModels';
import { getFloorPlanks } from './textures';

export type CameraView = 'free' | 'front' | 'side' | 'top' | 'detail';
export type LightingMood = 'gallery' | 'evening' | 'crisp';
export type StudioBackdrop = 'pedestal' | 'room';

const camPresets: Record<CameraView, [number, number, number]> = {
  free: [3.2, 2.05, 3.8],
  front: [0, 1.25, 4.9],
  side: [4.9, 1.25, 0],
  top: [0, 5.6, 0.05],
  detail: [1.55, 1.2, 1.85],
};

const moodConfig: Record<
  LightingMood,
  {
    bg: string;
    ambient: number;
    keyColor: string;
    keyIntensity: number;
    fillIntensity: number;
    lampGlow: number;
    env: 'apartment' | 'sunset' | 'studio';
  }
> = {
  gallery: {
    bg: '#eae4d9',
    ambient: 0.72,
    keyColor: '#fff8ec',
    keyIntensity: 2.1,
    fillIntensity: 0.6,
    lampGlow: 0.45,
    env: 'apartment',
  },
  evening: {
    bg: '#cfc5b6',
    ambient: 0.34,
    keyColor: '#ffc88c',
    keyIntensity: 1.8,
    fillIntensity: 0.3,
    lampGlow: 1.35,
    env: 'sunset',
  },
  crisp: {
    bg: '#f2efe9',
    ambient: 0.88,
    keyColor: '#ffffff',
    keyIntensity: 2.35,
    fillIntensity: 0.85,
    lampGlow: 0.25,
    env: 'studio',
  },
};

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function CameraRig({
  view,
  resetToken,
  autoRotate,
}: {
  view: CameraView;
  resetToken: number;
  autoRotate: boolean;
}) {
  const { camera } = useThree();
  const controls = useThree((s) => s.controls) as { target: THREE.Vector3; update: () => void } | null;
  const targetPos = useRef(new THREE.Vector3(...camPresets[view]));
  const lerping = useRef(false);

  useEffect(() => {
    targetPos.current.set(...camPresets[view]);
    lerping.current = true;
  }, [view, resetToken]);

  useFrame((_, delta) => {
    if (!lerping.current || autoRotate) return;
    camera.position.lerp(targetPos.current, Math.min(1, delta * 5.2));
    controls?.target.lerp(new THREE.Vector3(0, 0.72, 0), Math.min(1, delta * 5.2));
    controls?.update();
    if (camera.position.distanceTo(targetPos.current) < 0.03) {
      lerping.current = false;
    }
  });

  return null;
}

function DimensionGuides({
  widthCm,
  depthCm,
  heightCm,
  scaleX,
}: {
  widthCm: number;
  depthCm: number;
  heightCm: number;
  scaleX: number;
}) {
  const w = Math.max(0.8, (widthCm / 100) * 1.15) * scaleX;
  const d = Math.max(0.6, (depthCm / 100) * 1.05);
  const h = Math.max(0.5, (heightCm / 100) * 1.25);

  const lineGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d));
  return (
    <group position={[0, h / 2, 0]}>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial color="#8a7459" transparent opacity={0.45} />
      </lineSegments>
      <Html position={[0, -h / 2 + 0.04, d / 2 + 0.16]} center>
        <span className="dim-pill">{widthCm} cm W</span>
      </Html>
      <Html position={[w / 2 + 0.22, 0, 0]} center>
        <span className="dim-pill">{heightCm} cm H</span>
      </Html>
      <Html position={[-w / 2 - 0.16, -h / 2 + 0.04, 0]} center>
        <span className="dim-pill">{depthCm} cm D</span>
      </Html>
    </group>
  );
}

function HumanScaleSilhouette({ offsetX }: { offsetX: number }) {
  // Subtle minimalist 172 cm architectural figure for scale perception
  return (
    <group position={[offsetX, 0, -0.3]}>
      <mesh position={[0, 0.86, 0]} castShadow>
        <capsuleGeometry args={[0.16, 1.05, 8, 16]} />
        <meshStandardMaterial color="#b4aa9c" transparent opacity={0.38} roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.62, 0]} castShadow>
        <sphereGeometry args={[0.125, 16, 16]} />
        <meshStandardMaterial color="#b4aa9c" transparent opacity={0.38} roughness={0.9} />
      </mesh>
      <Html position={[0, 1.88, 0]} center>
        <span className="dim-pill subtle">172 cm ref</span>
      </Html>
    </group>
  );
}

function RoomBackdrop() {
  const floorTex = getFloorPlanks('#cfc1ad');
  return (
    <group>
      {/* Oak plank floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.005, 0]} receiveShadow>
        <planeGeometry args={[14, 14]} />
        <meshStandardMaterial map={floorTex} roughness={0.82} />
      </mesh>
      {/* Woven wool rug */}
      <mesh position={[0, 0.006, 0]} receiveShadow>
        <boxGeometry args={[4.4, 0.015, 3.0]} />
        <meshStandardMaterial color="#e6dfd2" roughness={0.98} />
      </mesh>
      {/* Limewash back & side walls */}
      <mesh position={[0, 2.6, -2.5]} receiveShadow>
        <planeGeometry args={[14, 5.4]} />
        <meshStandardMaterial color="#ebe5da" roughness={0.95} />
      </mesh>
      <mesh position={[-3.4, 2.6, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[14, 5.4]} />
        <meshStandardMaterial color="#e3dccf" roughness={0.95} />
      </mesh>
      {/* Baseboard skirting */}
      <mesh position={[0, 0.07, -2.48]}>
        <boxGeometry args={[14, 0.14, 0.04]} />
        <meshStandardMaterial color="#dcd5c8" roughness={0.8} />
      </mesh>
    </group>
  );
}

function CaptureHelper({
  captureRef,
}: {
  captureRef?: React.MutableRefObject<(() => string | null) | null>;
}) {
  const { gl, scene, camera } = useThree();
  useEffect(() => {
    if (!captureRef) return;
    captureRef.current = () => {
      gl.render(scene, camera);
      return gl.domElement.toDataURL('image/png');
    };
    return () => {
      captureRef.current = null;
    };
  }, [gl, scene, camera, captureRef]);
  return null;
}

export type Furniture3DProps = {
  kind: FurnitureKind;
  tone: string;
  materialType?: FinishOption['materialType'];
  frameTone?: string;
  frameMaterialType?: FinishOption['materialType'];
  scaleX?: number;
  view?: CameraView;
  autoRotate?: boolean;
  mood?: LightingMood;
  backdrop?: StudioBackdrop;
  showDims?: boolean;
  showScale?: boolean;
  dims?: { w: number; d: number; h: number };
  resetToken?: number;
  height?: number | string;
  captureRef?: React.MutableRefObject<(() => string | null) | null>;
};

export default function Furniture3D({
  kind,
  tone,
  materialType = 'fabric',
  frameTone = '#6b4d35',
  frameMaterialType = 'wood',
  scaleX = 1,
  view = 'free',
  autoRotate = false,
  mood = 'gallery',
  backdrop = 'pedestal',
  showDims = false,
  showScale = false,
  dims = { w: 120, d: 80, h: 78 },
  resetToken = 0,
  height = '100%',
  captureRef,
}: Furniture3DProps) {
  const m = moodConfig[mood];

  return (
    <div
      className="viewer"
      style={{
        height,
        background: `radial-gradient(circle at 50% 35%, ${m.bg}, #cfc6b8)`,
      }}
    >
      <WebGLErrorBoundary
        fallback={
          <div className="viewer-fallback">
            <p>Interactive 3D view requires WebGL support.</p>
          </div>
        }
      >
        <Canvas
          shadows
          dpr={[1, 2]}
          gl={{ antialias: true, preserveDrawingBuffer: true }}
          camera={{ position: camPresets.free, fov: 35 }}
        >
          <color attach="background" args={[m.bg]} />
          <ambientLight intensity={m.ambient} />
          <directionalLight
            position={[4.5, 6.8, 4.2]}
            color={m.keyColor}
            intensity={m.keyIntensity}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-bias={-0.0004}
          />
          <directionalLight position={[-4, 3, -3]} intensity={m.fillIntensity} color="#dfe6f0" />

          <Suspense fallback={null}>
            {backdrop === 'room' && <RoomBackdrop />}
            <ProceduralFurniture
              kind={kind}
              tone={tone}
              materialType={materialType}
              frameTone={frameTone}
              frameMaterialType={frameMaterialType}
              scaleX={scaleX}
              lightIntensity={m.lampGlow}
            />
            {showDims && (
              <DimensionGuides
                widthCm={dims.w}
                depthCm={dims.d}
                heightCm={dims.h}
                scaleX={scaleX}
              />
            )}
            {showScale && <HumanScaleSilhouette offsetX={Math.max(1.35, scaleX * 1.45)} />}
            <Environment preset={m.env} />
          </Suspense>

          <ContactShadows
            position={[0, 0.008, 0]}
            opacity={mood === 'evening' ? 0.42 : 0.28}
            scale={7.5}
            blur={2.4}
            far={3.5}
          />

          <OrbitControls
            makeDefault
            target={[0, 0.72, 0]}
            autoRotate={autoRotate}
            autoRotateSpeed={1.1}
            enablePan={false}
            minDistance={2.1}
            maxDistance={8.5}
            minPolarAngle={0.05}
            maxPolarAngle={Math.PI / 2 - 0.04}
          />
          <CameraRig view={view} resetToken={resetToken} autoRotate={autoRotate} />
          <CaptureHelper captureRef={captureRef} />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
