import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Box, Check, Image as ImageIcon, Star, X } from 'lucide-react';
import {
  computeVariantPrice,
  deliverySummary,
  getProduct,
  statusLabel,
  statusOf,
} from '../data/products';
import { makeSku, money } from '../utils/format';
import { useUI } from '../store/useUI';
import { useCart } from '../store/useCart';
import ProductVisual from './ProductVisual';
import Furniture3D from './three/Furniture3D';

export default function QuickViewModal() {
  const { quickViewId, setQuickViewId, setCartOpen, pushToast } = useUI();
  const addItem = useCart((s) => s.addItem);
  const p = quickViewId ? getProduct(quickViewId) : undefined;

  const [finishIdx, setFinishIdx] = useState(0);
  const [sizeIdx, setSizeIdx] = useState(0);
  const [mode3D, setMode3D] = useState(false);

  useEffect(() => {
    if (p) {
      setFinishIdx(0);
      setSizeIdx(p.defaultSizeIndex);
      setMode3D(!p.image);
    }
  }, [p]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && quickViewId) setQuickViewId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [quickViewId, setQuickViewId]);

  if (!p) return null;
  const finish = p.finishes[finishIdx] ?? p.finishes[0];
  const frame = p.frameFinishes[0];
  const size = p.sizes[sizeIdx] ?? p.sizes[p.defaultSizeIndex];
  const price = computeVariantPrice(p, sizeIdx, finishIdx, 0);
  const status = statusOf(p);

  const handleAdd = () => {
    addItem({
      id: p.id,
      name: p.name,
      finishName: finish.name,
      finishColor: finish.color,
      frameName: frame.name,
      width: size.width,
      sku: makeSku(p.skuPrefix, size.width, finish.name),
      price,
      qty: 1,
    });
    setQuickViewId(null);
    pushToast(`Added ${p.name} to bag.`, 'success');
    setCartOpen(true);
  };

  return (
    <AnimatePresence>
      {quickViewId && (
        <div className="overlay-root center" role="dialog" aria-modal="true" aria-label={p.name}>
          <motion.div
            className="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickViewId(null)}
          />
          <motion.div
            className="quickview-modal"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.22 }}
          >
            <button
              className="modal-close"
              onClick={() => setQuickViewId(null)}
              aria-label="Close quick view"
            >
              <X size={18} />
            </button>

            <div className="qv-media">
              {mode3D ? (
                <Furniture3D
                  kind={p.kind}
                  tone={finish.color}
                  materialType={finish.materialType}
                  frameTone={frame.color}
                  frameMaterialType={frame.materialType}
                  scaleX={size.width / p.sizes[p.defaultSizeIndex].width}
                  autoRotate
                  height="100%"
                />
              ) : (
                <ProductVisual product={p} finishIndex={finishIdx} />
              )}
              <div className="qv-mode-toggle">
                {p.image && (
                  <button className={!mode3D ? 'on' : ''} onClick={() => setMode3D(false)}>
                    <ImageIcon size={13} /> Photo
                  </button>
                )}
                <button className={mode3D ? 'on' : ''} onClick={() => setMode3D(true)}>
                  <Box size={13} /> Live 3D
                </button>
              </div>
            </div>

            <div className="qv-body">
              <span className="eyebrow">
                {p.collection.toUpperCase()} · {p.category.toUpperCase()}
              </span>
              <h2>{p.name}</h2>
              <div className="qv-price-row">
                <strong>{money(price)}</strong>
                <span className="rating-mini">
                  <Star size={12} fill="currentColor" /> {p.rating.toFixed(1)} ({p.reviewCount})
                </span>
              </div>
              <p className="qv-desc">{p.description}</p>

              <div className="qv-field">
                <span className="label">FINISH: {finish.name}</span>
                <div className="swatches compact">
                  {p.finishes.map((f, i) => (
                    <button
                      key={f.name}
                      className={i === finishIdx ? 'sel' : ''}
                      style={{ background: f.color }}
                      onClick={() => setFinishIdx(i)}
                      aria-label={f.name}
                    />
                  ))}
                </div>
              </div>

              {p.sizes.length > 1 && (
                <div className="qv-field">
                  <span className="label">SIZE</span>
                  <div className="size-options compact">
                    {p.sizes.map((s, i) => (
                      <button
                        key={s.label}
                        className={i === sizeIdx ? 'on' : ''}
                        onClick={() => setSizeIdx(i)}
                      >
                        {s.width} cm
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <p className={`stock-inline ${status}`}>
                <Check size={13} /> {statusLabel[status]} · Delivery {deliverySummary(status)}
              </p>

              <div className="qv-actions">
                <button
                  className="button dark full"
                  disabled={status === 'out'}
                  onClick={handleAdd}
                >
                  {status === 'out' ? 'CURRENTLY OUT OF STOCK' : `ADD TO BAG · ${money(price)}`}
                </button>
                <Link
                  to={`/product/${p.id}`}
                  className="button outline full"
                  onClick={() => setQuickViewId(null)}
                >
                  OPEN FULL 3D STUDIO <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
