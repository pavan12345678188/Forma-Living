import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { products } from '../data/products';
import { journalArticles, showrooms } from '../data/editorial';
import { money } from '../utils/format';
import { useUI } from '../store/useUI';
import ProductVisual from './ProductVisual';

const trending = ['Bouclé Sofa', 'Travertine', 'Walnut', 'Floor Lamp', 'Dining', 'Credenza'];

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useUI();
  const [q, setQ] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQ('');
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && searchOpen) setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen, setSearchOpen]);

  const matchedProducts = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return products.slice(0, 6);
    return products.filter((p) =>
      `${p.name} ${p.category} ${p.material} ${p.designer} ${p.collection} ${p.rooms.join(' ')}`
        .toLowerCase()
        .includes(term)
    );
  }, [q]);

  const matchedJournal = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return journalArticles.slice(0, 2);
    return journalArticles.filter((a) =>
      `${a.title} ${a.category} ${a.excerpt}`.toLowerCase().includes(term)
    );
  }, [q]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <div className="overlay-root center" role="dialog" aria-modal="true" aria-label="Search">
          <motion.div
            className="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
          />
          <motion.div
            className="search-modal"
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            <div className="search-modal-head">
              <Search size={18} />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search pieces, materials, designers, or rooms..."
                aria-label="Search catalog"
              />
              <button className="icon-btn" onClick={() => setSearchOpen(false)} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            {!q && (
              <div className="search-trending">
                <span className="eyebrow">POPULAR</span>
                <div>
                  {trending.map((t) => (
                    <button key={t} onClick={() => setQ(t)}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="search-results">
              <div className="search-group">
                <span className="eyebrow">PIECES ({matchedProducts.length})</span>
                {matchedProducts.length ? (
                  <div className="search-product-list">
                    {matchedProducts.map((p) => (
                      <Link
                        key={p.id}
                        to={`/product/${p.id}`}
                        className="search-item"
                        onClick={() => setSearchOpen(false)}
                      >
                        <div className="search-thumb">
                          <ProductVisual product={p} />
                        </div>
                        <div className="search-item-meta">
                          <strong>{p.name}</strong>
                          <span>
                            {p.category} · {p.material}
                          </span>
                        </div>
                        <b>{money(p.basePrice)}</b>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="search-empty">No pieces match “{q}”.</p>
                )}
              </div>

              {matchedJournal.length > 0 && (
                <div className="search-group">
                  <span className="eyebrow">JOURNAL & SHOWROOMS</span>
                  <div className="search-links">
                    {matchedJournal.map((a) => (
                      <Link
                        key={a.id}
                        to="/journal"
                        className="search-text-link"
                        onClick={() => setSearchOpen(false)}
                      >
                        <span>
                          <b>{a.title}</b> · {a.category}
                        </span>
                        <ArrowUpRight size={14} />
                      </Link>
                    ))}
                    {!q &&
                      showrooms.map((s) => (
                        <Link
                          key={s.id}
                          to="/showrooms"
                          className="search-text-link"
                          onClick={() => setSearchOpen(false)}
                        >
                          <span>
                            <b>{s.city} Showroom</b> · {s.neighborhood}
                          </span>
                          <ArrowUpRight size={14} />
                        </Link>
                      ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
