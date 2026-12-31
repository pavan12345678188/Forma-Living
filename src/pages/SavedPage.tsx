import { Link } from 'react-router-dom';
import { Heart, Share2, ShoppingBag } from 'lucide-react';
import { getProduct, statusOf } from '../data/products';
import { makeSku } from '../utils/format';
import { useWishlist } from '../store/useWishlist';
import { useCart } from '../store/useCart';
import { useUI } from '../store/useUI';
import ProductCard from '../components/ProductCard';

export default function SavedPage() {
  const { ids } = useWishlist();
  const addItem = useCart((s) => s.addItem);
  const { setCartOpen, pushToast } = useUI();

  const list = ids.map((id) => getProduct(id)).filter((x): x is NonNullable<typeof x> => Boolean(x));

  const addAll = () => {
    let added = 0;
    list.forEach((p) => {
      if (statusOf(p) === 'out') return;
      const fin = p.finishes[0];
      const sz = p.sizes[p.defaultSizeIndex];
      addItem({
        id: p.id,
        name: p.name,
        finishName: fin.name,
        finishColor: fin.color,
        frameName: p.frameFinishes[0].name,
        width: sz.width,
        sku: makeSku(p.skuPrefix, sz.width, fin.name),
        price: p.basePrice,
        qty: 1,
      });
      added++;
    });
    if (added) {
      pushToast(`Added ${added} saved pieces to bag.`, 'success');
      setCartOpen(true);
    } else {
      pushToast('No saved pieces are currently available.', 'warn');
    }
  };

  const shareList = () => {
    const text = `My FORMA Living shortlist: ${list.map((p) => p.name).join(', ')}`;
    navigator.clipboard?.writeText(text).catch(() => {});
    pushToast('Saved shortlist copied to clipboard!', 'success');
  };

  return (
    <main className="page section">
      <div className="breadcrumbs">
        <Link to="/">HOME</Link> / SAVED PIECES
      </div>
      <div className="shop-title">
        <div>
          <span className="eyebrow">CURATED SHORTLIST</span>
          <h1>
            Saved <i>pieces.</i>
          </h1>
        </div>
        {list.length > 0 && (
          <div className="hero-cta-row">
            <button className="button outline" onClick={shareList}>
              <Share2 size={14} /> SHARE LIST
            </button>
            <button className="button dark" onClick={addAll}>
              <ShoppingBag size={14} /> ADD ALL TO BAG
            </button>
          </div>
        )}
      </div>

      {list.length ? (
        <div className="product-grid cols-4">
          {list.map((p) => (
            <ProductCard key={p.id} p={p} showCompare />
          ))}
        </div>
      ) : (
        <div className="empty-state centered">
          <Heart size={38} strokeWidth={1.2} />
          <h2>No saved pieces yet.</h2>
          <p>Tap the heart icon on any silhouette to build your room shortlist.</p>
          <Link to="/shop" className="button dark">
            EXPLORE COLLECTION
          </Link>
        </div>
      )}
    </main>
  );
}
