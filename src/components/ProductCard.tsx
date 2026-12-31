import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, Eye, Heart, Plus, Star } from 'lucide-react';
import {
  computeVariantPrice,
  statusLabel,
  statusOf,
  type Product,
} from '../data/products';
import { makeSku, money } from '../utils/format';
import { useWishlist } from '../store/useWishlist';
import { useCart } from '../store/useCart';
import { useUI } from '../store/useUI';
import ProductVisual from './ProductVisual';

export default function ProductCard({
  p,
  showCompare = false,
}: {
  p: Product;
  showCompare?: boolean;
}) {
  const [finishIdx, setFinishIdx] = useState(0);
  const status = statusOf(p);
  const wishIds = useWishlist((s) => s.ids);
  const toggleWish = useWishlist((s) => s.toggle);
  const addItem = useCart((s) => s.addItem);
  const { setCartOpen, setQuickViewId, toggleCompare, compareIds, pushToast } = useUI();

  const saved = wishIds.includes(p.id);
  const compared = compareIds.includes(p.id);
  const price = computeVariantPrice(p, p.defaultSizeIndex, finishIdx, 0);
  const finish = p.finishes[finishIdx] ?? p.finishes[0];
  const size = p.sizes[p.defaultSizeIndex];
  const frame = p.frameFinishes[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (status === 'out') {
      pushToast(`${p.name} is currently out of stock.`, 'warn');
      return;
    }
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
    pushToast(`Added ${p.name} (${finish.name}) to bag.`, 'success');
    setCartOpen(true);
  };

  const handleWish = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const nowSaved = toggleWish(p.id);
    pushToast(nowSaved ? `Saved ${p.name}` : `Removed ${p.name} from saved.`);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewId(p.id);
  };

  const handleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleCompare(p.id);
  };

  return (
    <article className="product-card">
      <Link to={`/product/${p.id}`} className="product-art">
        <ProductVisual product={p} finishIndex={finishIdx} />

        <div className="card-badges">
          {p.tag && <span className="tag">{p.tag}</span>}
          {p.oldPrice && <span className="tag sale">SAVE {Math.round(((p.oldPrice - p.basePrice) / p.oldPrice) * 100)}%</span>}
          <span className="tag tag-3d">3D</span>
        </div>

        <div className="card-top-actions">
          <button
            className={`card-icon-btn ${saved ? 'active' : ''}`}
            onClick={handleWish}
            aria-label={saved ? 'Remove from saved' : 'Save piece'}
          >
            <Heart size={14} fill={saved ? 'currentColor' : 'none'} />
          </button>
          {showCompare && (
            <button
              className={`card-icon-btn ${compared ? 'active' : ''}`}
              onClick={handleCompare}
              aria-label="Compare piece"
              title="Compare"
            >
              <ArrowLeftRight size={13} />
            </button>
          )}
        </div>

        <div className="card-hover-bar">
          <button className="card-action-btn" onClick={handleQuickView}>
            <Eye size={13} /> QUICK VIEW
          </button>
          <button
            className="card-action-btn primary"
            onClick={handleQuickAdd}
            disabled={status === 'out'}
          >
            <Plus size={13} /> {status === 'out' ? 'WAITLIST' : 'ADD TO BAG'}
          </button>
        </div>
      </Link>

      <div className="product-meta">
        <div className="product-meta-top">
          <Link to={`/product/${p.id}`}>
            <h3>{p.name}</h3>
          </Link>
          <div className="price-stack">
            {p.oldPrice && <span className="old-price">{money(p.oldPrice)}</span>}
            <strong>{money(price)}</strong>
          </div>
        </div>
        <p className="product-mat">{p.material}</p>
        <div className="product-meta-bottom">
          <div className="card-swatches" role="group" aria-label="Finish preview">
            {p.finishes.slice(0, 4).map((f, i) => (
              <button
                key={f.name}
                className={i === finishIdx ? 'active' : ''}
                style={{ background: f.color }}
                title={f.name}
                aria-label={`Preview ${f.name}`}
                onClick={(e) => {
                  e.preventDefault();
                  setFinishIdx(i);
                }}
              />
            ))}
          </div>
          <div className="card-rating-stock">
            <span className="rating-mini">
              <Star size={11} fill="currentColor" /> {p.rating.toFixed(1)}
            </span>
            <span className={`dot-stock ${status}`} title={statusLabel[status]} />
          </div>
        </div>
      </div>
    </article>
  );
}
