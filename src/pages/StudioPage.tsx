import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Box, Grid, Plus, RotateCw, ShoppingBag, Trash2 } from 'lucide-react';
import { getProduct, products, statusOf } from '../data/products';
import { makeSku, money } from '../utils/format';
import { useCart } from '../store/useCart';
import { useUI } from '../store/useUI';
import RoomPreview3D, { roomThemes, type PlacedPiece } from '../components/three/RoomPreview3D';
import ProductVisual from '../components/ProductVisual';

const roomPresets = [
  { id: 'compact', label: 'Compact Living · 4 × 3 m', w: 4, d: 3 },
  { id: 'standard', label: 'Classic Living · 5 × 4 m', w: 5, d: 4 },
  { id: 'grand', label: 'Open Loft · 6.5 × 4.8 m', w: 6.5, d: 4.8 },
];

const initialLayout: PlacedPiece[] = [
  { instanceId: 'p1', productId: 'sunday-sofa', x: 0, z: -1.1, rotationDeg: 0, finishIndex: 0 },
  { instanceId: 'p2', productId: 'terra-coffee', x: 0, z: 0.25, rotationDeg: 0, finishIndex: 0 },
  { instanceId: 'p3', productId: 'rowan-chair', x: 1.6, z: 0.1, rotationDeg: -38, finishIndex: 0 },
  { instanceId: 'p4', productId: 'mira-lamp', x: -1.75, z: -1.1, rotationDeg: 0, finishIndex: 0 },
];

export default function StudioPage() {
  const [preset, setPreset] = useState(roomPresets[1]);
  const [theme, setTheme] = useState(roomThemes[0]);
  const [pieces, setPieces] = useState<PlacedPiece[]>(initialLayout);
  const [selectedId, setSelectedId] = useState<string>('p1');
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');

  const addItem = useCart((s) => s.addItem);
  const { setCartOpen, pushToast } = useUI();

  const selectedPiece = pieces.find((x) => x.instanceId === selectedId);
  const selectedProduct = selectedPiece ? getProduct(selectedPiece.productId) : undefined;

  const totals = useMemo(() => {
    let price = 0;
    let footprintArea = 0;
    pieces.forEach((pc) => {
      const p = getProduct(pc.productId);
      if (!p) return;
      price += p.basePrice;
      footprintArea += p.footprintM[0] * p.footprintM[1];
    });
    const roomArea = preset.w * preset.d;
    const coverage = Math.min(100, Math.round((footprintArea / roomArea) * 100));
    return { price, coverage, roomArea };
  }, [pieces, preset]);

  const addPiece = (productId: string) => {
    const id = `pc-${Date.now()}`;
    setPieces((prev) => [
      ...prev,
      {
        instanceId: id,
        productId,
        x: (Math.random() - 0.5) * 1.6,
        z: (Math.random() - 0.5) * 1.2,
        rotationDeg: 0,
        finishIndex: 0,
      },
    ]);
    setSelectedId(id);
    pushToast(`Placed ${getProduct(productId)?.name} in room.`);
  };

  const updateSelected = (patch: Partial<PlacedPiece>) => {
    setPieces((prev) =>
      prev.map((pc) => (pc.instanceId === selectedId ? { ...pc, ...patch } : pc))
    );
  };

  const removeSelected = () => {
    setPieces((prev) => prev.filter((pc) => pc.instanceId !== selectedId));
    setSelectedId('');
  };

  const addEntireRoomToBag = () => {
    let added = 0;
    pieces.forEach((pc) => {
      const p = getProduct(pc.productId);
      if (!p || statusOf(p) === 'out') return;
      const fin = p.finishes[pc.finishIndex] ?? p.finishes[0];
      const sz = p.sizes[p.defaultSizeIndex];
      addItem({
        id: p.id,
        name: p.name,
        finishName: fin.name,
        finishColor: fin.color,
        frameName: p.frameFinishes[0].name,
        width: sz.width,
        sku: makeSku(p.skuPrefix, sz.width, fin.name),
        price: p.basePrice + (fin.priceDelta || 0),
        qty: 1,
      });
      added++;
    });
    if (added > 0) {
      pushToast(`Added ${added} room pieces to your bag!`, 'success');
      setCartOpen(true);
    }
  };

  const maxX = preset.w / 2 - 0.45;
  const maxZ = preset.d / 2 - 0.45;

  return (
    <main className="page studio-page">
      <div className="studio-header">
        <div>
          <span className="eyebrow">INTERACTIVE 3D ROOM PLANNER</span>
          <h1>
            Compose your <i>sanctuary.</i>
          </h1>
        </div>
        <div className="studio-header-stats">
          <div>
            <span>ROOM AREA</span>
            <strong>{totals.roomArea.toFixed(1)} m²</strong>
          </div>
          <div>
            <span>COVERAGE</span>
            <strong className={totals.coverage > 48 ? 'warn-txt' : ''}>{totals.coverage}%</strong>
          </div>
          <div>
            <span>ROOM TOTAL</span>
            <strong>{money(totals.price)}</strong>
          </div>
          <button
            className="button dark"
            disabled={!pieces.length}
            onClick={addEntireRoomToBag}
          >
            <ShoppingBag size={15} /> ADD ROOM TO BAG
          </button>
        </div>
      </div>

      <div className="planner-layout">
        {/* LEFT CATALOG */}
        <aside className="planner-catalog">
          <div className="planner-sec">
            <span className="label">ROOM DIMENSIONS</span>
            <div className="preset-stack">
              {roomPresets.map((rp) => (
                <button
                  key={rp.id}
                  className={preset.id === rp.id ? 'on' : ''}
                  onClick={() => setPreset(rp)}
                >
                  {rp.label}
                </button>
              ))}
            </div>
          </div>

          <div className="planner-sec">
            <span className="label">WALL & FLOOR PALETTE</span>
            <div className="theme-grid">
              {roomThemes.map((t) => (
                <button
                  key={t.id}
                  className={theme.id === t.id ? 'on' : ''}
                  onClick={() => setTheme(t)}
                >
                  <span className="theme-swatch">
                    <i style={{ background: t.wall }} />
                    <b style={{ background: t.floor }} />
                  </span>
                  <small>{t.name}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="planner-sec">
            <span className="label">ADD FURNITURE</span>
            <div className="planner-add-list">
              {products.map((p) => (
                <button key={p.id} className="planner-add-row" onClick={() => addPiece(p.id)}>
                  <div className="planner-mini-thumb">
                    <ProductVisual product={p} />
                  </div>
                  <div>
                    <strong>{p.name}</strong>
                    <small>{money(p.basePrice)}</small>
                  </div>
                  <Plus size={14} />
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* CENTER VIEWPORT */}
        <div className="planner-viewport">
          <div className="planner-mode-bar">
            <button className={viewMode === '3d' ? 'on' : ''} onClick={() => setViewMode('3d')}>
              <Box size={14} /> 3D Room View
            </button>
            <button className={viewMode === '2d' ? 'on' : ''} onClick={() => setViewMode('2d')}>
              <Grid size={14} /> 2D Floorplan
            </button>
            <span className="planner-tip">
              {viewMode === '3d'
                ? 'Drag to orbit · Scroll to zoom · Right-drag to pan'
                : 'Click any piece on the grid to position & rotate'}
            </span>
          </div>

          {viewMode === '3d' ? (
            <RoomPreview3D
              roomWidth={preset.w}
              roomDepth={preset.d}
              theme={theme}
              pieces={pieces}
            />
          ) : (
            <div className="floorplan-stage">
              <div
                className="floorplan-room"
                style={{
                  aspectRatio: `${preset.w} / ${preset.d}`,
                  background: theme.floor,
                  borderColor: theme.wall,
                }}
              >
                <div className="floorplan-rug" style={{ background: theme.rug }} />
                {pieces.map((pc) => {
                  const p = getProduct(pc.productId);
                  if (!p) return null;
                  const fin = p.finishes[pc.finishIndex] ?? p.finishes[0];
                  const leftPct = ((pc.x + preset.w / 2) / preset.w) * 100;
                  const topPct = ((pc.z + preset.d / 2) / preset.d) * 100;
                  const wPct = (p.footprintM[0] / preset.w) * 100;
                  const dPct = (p.footprintM[1] / preset.d) * 100;
                  return (
                    <button
                      key={pc.instanceId}
                      className={`fp-piece ${selectedId === pc.instanceId ? 'selected' : ''}`}
                      style={{
                        left: `${leftPct}%`,
                        top: `${topPct}%`,
                        width: `${Math.max(8, wPct)}%`,
                        height: `${Math.max(8, dPct)}%`,
                        background: fin.color,
                        transform: `translate(-50%, -50%) rotate(${pc.rotationDeg}deg)`,
                      }}
                      onClick={() => setSelectedId(pc.instanceId)}
                    >
                      <span>{p.name.split(' ')[0]}</span>
                    </button>
                  );
                })}
                <div className="fp-dim-w">{preset.w} m</div>
                <div className="fp-dim-d">{preset.d} m</div>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT INSPECTOR */}
        <aside className="planner-inspector">
          <span className="label">PLACED IN ROOM ({pieces.length})</span>
          <div className="placed-list">
            {pieces.map((pc) => {
              const p = getProduct(pc.productId);
              if (!p) return null;
              return (
                <button
                  key={pc.instanceId}
                  className={selectedId === pc.instanceId ? 'on' : ''}
                  onClick={() => setSelectedId(pc.instanceId)}
                >
                  <span>{p.name}</span>
                  <small>{money(p.basePrice)}</small>
                </button>
              );
            })}
          </div>

          {selectedPiece && selectedProduct ? (
            <div className="inspector-controls">
              <div className="detail-line" />
              <h3>{selectedProduct.name}</h3>
              <p className="small-note">
                Footprint: {selectedProduct.footprintM[0]} × {selectedProduct.footprintM[1]} m
              </p>

              <label className="slider-field">
                <span>Move Left / Right ({selectedPiece.x.toFixed(1)} m)</span>
                <input
                  type="range"
                  min={-maxX}
                  max={maxX}
                  step={0.1}
                  value={selectedPiece.x}
                  onChange={(e) => updateSelected({ x: Number(e.target.value) })}
                />
              </label>

              <label className="slider-field">
                <span>Move Back / Forward ({selectedPiece.z.toFixed(1)} m)</span>
                <input
                  type="range"
                  min={-maxZ}
                  max={maxZ}
                  step={0.1}
                  value={selectedPiece.z}
                  onChange={(e) => updateSelected({ z: Number(e.target.value) })}
                />
              </label>

              <label className="slider-field">
                <span>
                  <RotateCw size={12} /> Rotate ({selectedPiece.rotationDeg}°)
                </span>
                <input
                  type="range"
                  min={-180}
                  max={180}
                  step={15}
                  value={selectedPiece.rotationDeg}
                  onChange={(e) => updateSelected({ rotationDeg: Number(e.target.value) })}
                />
              </label>

              <div>
                <span className="label">FINISH</span>
                <div className="swatches compact">
                  {selectedProduct.finishes.map((f, i) => (
                    <button
                      key={f.name}
                      className={selectedPiece.finishIndex === i ? 'sel' : ''}
                      style={{ background: f.color }}
                      title={f.name}
                      onClick={() => updateSelected({ finishIndex: i })}
                    />
                  ))}
                </div>
              </div>

              <div className="inspector-actions">
                <Link to={`/product/${selectedProduct.id}`} className="button outline compact-btn">
                  Inspect Piece
                </Link>
                <button className="danger-btn" onClick={removeSelected}>
                  <Trash2 size={14} /> Remove
                </button>
              </div>
            </div>
          ) : (
            <p className="muted-p">Select a piece to adjust its position, angle, or finish.</p>
          )}
        </aside>
      </div>
    </main>
  );
}
