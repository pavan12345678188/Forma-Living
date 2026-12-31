import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Heart, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { computeDiscount, useCart } from '../store/useCart';
import { useWishlist } from '../store/useWishlist';
import { useUI } from '../store/useUI';
import { getProduct } from '../data/products';
import { FREE_DELIVERY_THRESHOLD, money } from '../utils/format';
import ProductVisual from './ProductVisual';

export default function CartDrawer() {
  const { items, promoCode, setQty, removeItem, applyPromo, clearPromo } = useCart();
  const toggleWish = useWishlist((s) => s.toggle);
  const { cartOpen, setCartOpen, pushToast } = useUI();
  const [code, setCode] = useState('');
  const navigate = useNavigate();

  const subtotal = items.reduce((a, x) => a + x.price * x.qty, 0);
  const discount = computeDiscount(subtotal, promoCode);
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);
  const estTotal = Math.max(0, subtotal - discount);

  const handlePromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromo(code, subtotal);
    pushToast(res.message, res.ok ? 'success' : 'warn');
    if (res.ok) setCode('');
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <div className="overlay-root" role="dialog" aria-modal="true" aria-label="Shopping bag">
          <motion.div
            className="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
          />
          <motion.aside
            className="drawer-panel right"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          >
            <div className="drawer-head">
              <h2>
                Your Bag <span>({items.reduce((a, b) => a + b.qty, 0)})</span>
              </h2>
              <button className="icon-btn" onClick={() => setCartOpen(false)} aria-label="Close bag">
                <X size={20} />
              </button>
            </div>

            {items.length > 0 && (
              <div className="delivery-progress">
                <p>
                  {remaining === 0 ? (
                    <>
                      You’ve unlocked <strong>complimentary white-glove delivery</strong>.
                    </>
                  ) : (
                    <>
                      Add <strong>{money(remaining)}</strong> more for complimentary white-glove
                      delivery.
                    </>
                  )}
                </p>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${progress}%` }} />
                </div>
              </div>
            )}

            <div className="drawer-body">
              {!items.length ? (
                <div className="drawer-empty">
                  <ShoppingBag size={36} strokeWidth={1.3} />
                  <h3>Your bag is quiet.</h3>
                  <p>Explore handcrafted pieces designed to anchor your space for years.</p>
                  <button
                    className="button dark"
                    onClick={() => {
                      setCartOpen(false);
                      navigate('/shop');
                    }}
                  >
                    EXPLORE COLLECTION <ArrowRight size={15} />
                  </button>
                </div>
              ) : (
                items.map((line) => {
                  const p = getProduct(line.id);
                  const finIdx = p ? Math.max(0, p.finishes.findIndex((f) => f.name === line.finishName)) : 0;
                  return (
                    <div className="drawer-line" key={line.key}>
                      <Link
                        to={`/product/${line.id}`}
                        className="drawer-thumb"
                        onClick={() => setCartOpen(false)}
                      >
                        {p && <ProductVisual product={p} finishIndex={finIdx} />}
                      </Link>
                      <div className="drawer-line-info">
                        <div className="drawer-line-top">
                          <Link to={`/product/${line.id}`} onClick={() => setCartOpen(false)}>
                            <strong>{line.name}</strong>
                          </Link>
                          <button
                            className="icon-btn tiny"
                            onClick={() => removeItem(line.key)}
                            aria-label="Remove item"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <p className="variant-line">
                          <span className="swatch-dot" style={{ background: line.finishColor }} />
                          {line.finishName} · {line.width} cm
                        </p>
                        <p className="variant-sub">{line.frameName}</p>
                        <div className="drawer-line-bottom">
                          <div className="qty compact">
                            <button onClick={() => setQty(line.key, line.qty - 1)} aria-label="Decrease">
                              <Minus size={12} />
                            </button>
                            <span>{line.qty}</span>
                            <button onClick={() => setQty(line.key, line.qty + 1)} aria-label="Increase">
                              <Plus size={12} />
                            </button>
                          </div>
                          <strong>{money(line.price * line.qty)}</strong>
                        </div>
                        <button
                          className="save-for-later"
                          onClick={() => {
                            toggleWish(line.id);
                            removeItem(line.key);
                            pushToast(`Moved ${line.name} to saved pieces.`);
                          }}
                        >
                          <Heart size={11} /> Save for later
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {items.length > 0 && (
              <div className="drawer-foot">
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
                      placeholder="Promo code (e.g. FORMA10)"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                    />
                    <button type="submit">APPLY</button>
                  </form>
                )}

                <div className="drawer-totals">
                  <div>
                    <span>Subtotal</span>
                    <span>{money(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="discount-row">
                      <span>Privilege discount</span>
                      <span>−{money(discount)}</span>
                    </div>
                  )}
                  <div className="grand">
                    <span>Estimated total</span>
                    <strong>{money(estTotal)}</strong>
                  </div>
                </div>

                <div className="drawer-actions">
                  <Link
                    to="/checkout"
                    className="button dark full"
                    onClick={() => setCartOpen(false)}
                  >
                    PROCEED TO CHECKOUT <ArrowRight size={15} />
                  </Link>
                  <Link
                    to="/cart"
                    className="button outline full"
                    onClick={() => setCartOpen(false)}
                  >
                    VIEW FULL BAG
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
