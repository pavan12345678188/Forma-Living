import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, OrbitControls } from '@react-three/drei';
import { getProduct } from '../../data/products';
import { ProceduralFurniture } from './FurnitureModels';
import { getFloorPlanks } from './textures';

export type PlacedPiece = {
  instanceId: string;
  productId: string;
  x: number; // meters from room center
  z: number; // meters from room center
  rotationDeg: number;
  finishIndex: number;
};

export type RoomTheme = {
  id: string;
  name: string;
  wall: string;
  floor: string;
  rug: string;
};

export const roomThemes: RoomTheme[] = [
  { id: 'plaster', name: 'Warm Plaster', wall: '#ebe4d8', floor: '#d3c2ab', rug: '#f0eae0' },
  { id: 'limestone', name: 'Soft Limestone', wall: '#dfd9ce', floor: '#b8a894', rug: '#e7e0d4' },
  { id: 'smoked', name: 'Smoked Oak', wall: '#d6cec2', floor: '#7d6854', rug: '#ddd5c8' },
  { id: 'chalk', name: 'Gallery Chalk', wall: '#f3f1ec', floor: '#cbb9a1', rug: '#e4ddd2' },
];

function RoomPiece({ piece }: { piece: PlacedPiece }) {
  const p = getProduct(piece.productId);
  if (!p) return null;
  const fin = p.finishes[piece.finishIndex] ?? p.finishes[0];
  const frame = p.frameFinishes[0];
  // Convert studio model units (~1 unit ≈ 1 m) cleanly
  const scaleFactor = p.kind === 'lamp' ? 0.72 : p.kind === 'pendant' ? 0.7 : 0.78;
  return (
    <group
      position={[piece.x, p.kind === 'pendant' ? 0.65 : 0, piece.z]}
      rotation={[0, (piece.rotationDeg * Math.PI) / 180, 0]}
      scale={[scaleFactor, scaleFactor, scaleFactor]}
    >
      <ProceduralFurniture
        kind={p.kind}
        tone={fin.color}
        materialType={fin.materialType}
        frameTone={frame.color}
        frameMaterialType={frame.materialType}
      />
    </group>
  );
}

export default function RoomPreview3D({
  roomWidth,
  roomDepth,
  theme,
  pieces,
}: {
  roomWidth: number;
  roomDepth: number;
  theme: RoomTheme;
  pieces: PlacedPiece[];
}) {
  const floorTex = getFloorPlanks(theme.floor);
  const wallH = 2.8;
  return (
    <div className="room3d-wrap">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [roomWidth * 0.9, 4.4, roomDepth * 1.15], fov: 38 }}
      >
        <color attach="background" args={['#eae4d9']} />
        <ambientLight intensity={0.72} />
        <directionalLight
          position={[5, 8, 5]}
          intensity={2.1}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <Suspense fallback={null}>
          {/* Floor */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[roomWidth, roomDepth]} />
            <meshStandardMaterial map={floorTex} roughness={0.85} />
          </mesh>
          {/* Area Rug */}
          <mesh position={[0, 0.008, 0.1]} receiveShadow>
            <boxGeometry args={[Math.min(roomWidth - 1, 3.2), 0.016, Math.min(roomDepth - 0.9, 2.2)]} />
            <meshStandardMaterial color={theme.rug} roughness={0.98} />
          </mesh>
          {/* Back Wall */}
          <mesh position={[0, wallH / 2, -roomDepth / 2]} receiveShadow>
            <boxGeometry args={[roomWidth, wallH, 0.1]} />
            <meshStandardMaterial color={theme.wall} roughness={0.95} />
          </mesh>
          {/* Left Wall */}
          <mesh position={[-roomWidth / 2, wallH / 2, 0]} receiveShadow>
            <boxGeometry args={[0.1, wallH, roomDepth]} />
            <meshStandardMaterial color={theme.wall} roughness={0.95} />
          </mesh>
          {/* Furniture Pieces */}
          {pieces.map((pc) => (
            <RoomPiece key={pc.instanceId} piece={pc} />
          ))}
          <Environment preset="apartment" />
        </Suspense>
        <ContactShadows position={[0, 0.015, 0]} opacity={0.26} scale={roomWidth + 2} blur={2.4} />
        <OrbitControls
          makeDefault
          target={[0, 0.5, 0]}
          enablePan
          minDistance={2.5}
          maxDistance={12}
          maxPolarAngle={Math.PI / 2 - 0.06}
        />
      </Canvas>
    </div>
  );
}
