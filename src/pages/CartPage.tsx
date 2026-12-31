import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Gift, Heart, Minus, Plus, ShieldCheck, ShoppingBag, Tag, Trash2 } from 'lucide-react';
import { computeDiscount, useCart } from '../store/useCart';
import { useWishlist } from '../store/useWishlist';
import { useUI } from '../store/useUI';
import { getProduct, products } from '../data/products';
import { FREE_DELIVERY_THRESHOLD, STANDARD_DELIVERY_FEE, WHITE_GLOVE_FEE, money } from '../utils/format';
import ProductVisual from '../components/ProductVisual';
import ProductCard from '../components/ProductCard';

export default function CartPage() {
  const {
    items,
    promoCode,
    giftNote,
    whiteGlove,
    setQty,
    removeItem,
    applyPromo,
    clearPromo,
    setGiftNote,
    setWhiteGlove,
  } = useCart();
  const toggleWish = useWishlist((s) => s.toggle);
  const pushToast = useUI((s) => s.pushToast);
  const [code, setCode] = useState('');

  const subtotal = items.reduce((a, x) => a + x.price * x.qty, 0);
  const discount = computeDiscount(subtotal, promoCode);
  const deliveryFee =
    subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : whiteGlove ? WHITE_GLOVE_FEE : STANDARD_DELIVERY_FEE;
  const total = Math.max(0, subtotal - discount + deliveryFee);

  const handlePromo = (e: FormEvent) => {
    e.preventDefault();
    const res = applyPromo(code, subtotal);
    pushToast(res.message, res.ok ? 'success' : 'warn');
    if (res.ok) setCode('');
  };

  return (
    <main className="page section cart-page">
      <div className="breadcrumbs">
        <Link to="/">HOME</Link> / YOUR BAG
      </div>
      <h1>
        Your bag <span>({items.reduce((a, b) => a + b.qty, 0)})</span>
      </h1>

      {!items.length ? (
        <div className="empty-state centered">
          <ShoppingBag size={40} strokeWidth={1.2} />
          <h2>Your bag is waiting.</h2>
          <p>Discover handcrafted seating, tables, and lighting designed to live with you.</p>
          <Link to="/shop" className="button dark">
            EXPLORE THE COLLECTION <ArrowRight size={15} />
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-lines">
            {items.map((line) => {
              const p = getProduct(line.id);
              const finIdx = p
                ? Math.max(0, p.finishes.findIndex((f) => f.name === line.finishName))
                : 0;
              return (
                <div className="cart-line-v3" key={line.key}>
                  <Link to={`/product/${line.id}`} className="cart-thumb-v3">
                    {p && <ProductVisual product={p} finishIndex={finIdx} />}
                  </Link>
                  <div className="cart-product-v3">
                    <div className="cart-line-head">
                      <div>
                        <Link to={`/product/${line.id}`}>
                          <h3>{line.name}</h3>
                        </Link>
                        <p className="variant-line">
                          <span className="swatch-dot" style={{ background: line.finishColor }} />
                          {line.finishName} · {line.frameName} · {line.width} cm
                        </p>
                        <small className="sku-mini">SKU: {line.sku}</small>
                      </div>
                      <strong>{money(line.price * line.qty)}</strong>
                    </div>

                    <div className="cart-line-actions">
                      <div className="qty">
                        <button onClick={() => setQty(line.key, line.qty - 1)} aria-label="Decrease">
                          <Minus size={13} />
                        </button>
                        <span>{line.qty}</span>
                        <button onClick={() => setQty(line.key, line.qty + 1)} aria-label="Increase">
                          <Plus size={13} />
                        </button>
                      </div>
                      <button
                        className="text-action-btn"
                        onClick={() => {
                          toggleWish(line.id);
                          removeItem(line.key);
                          pushToast(`Moved ${line.name} to saved.`);
                        }}
                      >
                        <Heart size={13} /> Save for later
                      </button>
                      <button
                        className="text-action-btn danger"
                        onClick={() => removeItem(line.key)}
                      >
                        <Trash2 size={13} /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Gift note & white-glove options */}
            <div className="cart-extras">
              <label className="white-glove-opt">
                <input
                  type="checkbox"
                  checked={whiteGlove}
                  onChange={(e) => setWhiteGlove(e.target.checked)}
                />
                <div>
                  <strong>White-Glove Room Placement & Assembly</strong>
                  <span>
                    In-room assembly, levelling, and 100% packaging removal (complimentary above{' '}
                    {money(FREE_DELIVERY_THRESHOLD)}).
                  </span>
                </div>
                <b>{subtotal >= FREE_DELIVERY_THRESHOLD ? 'FREE' : money(WHITE_GLOVE_FEE)}</b>
              </label>

              <div className="gift-note-box">
                <label>
                  <span>
                    <Gift size={14} /> Complimentary handwritten studio note (optional)
                  </span>
                  <textarea
                    rows={2}
                    placeholder="Add a personal message or delivery gate note..."
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                  />
                </label>
              </div>
            </div>
          </div>

          <aside className="summary">
            <h2>Order summary</h2>

            {promoCode ? (
              <div className="promo-applied">
                <span>
                  <Tag size={13} /> {promoCode} (−{money(discount)})
                </span>
                <button onClick={clearPromo}>Remove</button>
              </div>
            ) : (
              <form className="promo-form" onSubmit={handlePromo}>
                <input
                  placeholder="Promo code (FORMA10 / TRADE15)"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                />
                <button type="submit">APPLY</button>
              </form>
            )}

            <div className="sum-row">
              <span>Subtotal</span>
              <b>{money(subtotal)}</b>
            </div>
            {discount > 0 && (
              <div className="sum-row discount-row">
                <span>Discount ({promoCode})</span>
                <b>−{money(discount)}</b>
              </div>
            )}
            <div className="sum-row">
              <span>{whiteGlove ? 'White-glove delivery' : 'Standard delivery'}</span>
              <b>{deliveryFee === 0 ? 'Complimentary' : money(deliveryFee)}</b>
            </div>
            <div className="sum-row total">
              <span>Total</span>
              <b>{money(total)}</b>
            </div>

            <Link to="/checkout" className="button dark full">
              CONTINUE TO CHECKOUT <ArrowRight size={15} />
            </Link>
            <p className="summary-note">
              <ShieldCheck size={13} /> Prices include GST. Secure demo checkout—no payment charged.
            </p>
          </aside>
        </div>
      )}

      <section className="section pdp-related">
        <div className="section-heading">
          <div>
            <span className="eyebrow">CONSIDER ADDING</span>
            <h2>Thoughtful pairings.</h2>
          </div>
        </div>
        <div className="product-grid cols-4">
          {products
            .filter((p) => !items.some((i) => i.id === p.id))
            .slice(0, 4)
            .map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
        </div>
      </section>
    </main>
  );
}
