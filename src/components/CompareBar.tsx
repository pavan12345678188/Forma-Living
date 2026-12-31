import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeftRight, X } from 'lucide-react';
import { deliverySummary, getProduct, statusLabel, statusOf } from '../data/products';
import { money } from '../utils/format';
import { useUI } from '../store/useUI';
import ProductVisual from './ProductVisual';

export default function CompareBar() {
  const { compareIds, toggleCompare, clearCompare, compareOpen, setCompareOpen } = useUI();
  const list = compareIds.map((id) => getProduct(id)).filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <>
      <AnimatePresence>
        {list.length > 0 && !compareOpen && (
          <motion.div
            className="compare-bar"
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
          >
            <div className="compare-bar-items">
              <ArrowLeftRight size={15} />
              <span>Comparing ({list.length}/3):</span>
              {list.map((p) => (
                <span key={p.id} className="compare-chip">
                  {p.name}
                  <button onClick={() => toggleCompare(p.id)} aria-label={`Remove ${p.name}`}>
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
            <div className="compare-bar-actions">
              <button className="compare-clear" onClick={clearCompare}>
                Clear
              </button>
              <button
                className="button dark compact-btn"
                disabled={list.length < 2}
                onClick={() => setCompareOpen(true)}
              >
                COMPARE SIDE BY SIDE
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {compareOpen && (
          <div className="overlay-root center" role="dialog" aria-modal="true" aria-label="Compare pieces">
            <motion.div
              className="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCompareOpen(false)}
            />
            <motion.div
              className="compare-modal"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
            >
              <div className="drawer-head">
                <h2>Side-by-Side Comparison</h2>
                <button className="icon-btn" onClick={() => setCompareOpen(false)} aria-label="Close">
                  <X size={19} />
                </button>
              </div>
              <div className="compare-table-wrap">
                <table className="compare-table">
                  <thead>
                    <tr>
                      <th />
                      {list.map((p) => (
                        <th key={p.id}>
                          <div className="compare-col-head">
                            <div className="compare-thumb">
                              <ProductVisual product={p} />
                            </div>
                            <Link to={`/product/${p.id}`} onClick={() => setCompareOpen(false)}>
                              <strong>{p.name}</strong>
                            </Link>
                            <button onClick={() => toggleCompare(p.id)}>Remove</button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Price</td>
                      {list.map((p) => <td key={p.id}><strong>{money(p.basePrice)}</strong></td>)}
                    </tr>
                    <tr>
                      <td>Collection</td>
                      {list.map((p) => <td key={p.id}>{p.collection}</td>)}
                    </tr>
                    <tr>
                      <td>Dimensions (W × D × H)</td>
                      {list.map((p) => (
                        <td key={p.id}>
                          {p.sizes[p.defaultSizeIndex].width} × {p.depth} × {p.height} cm
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td>Material</td>
                      {list.map((p) => <td key={p.id}>{p.material}</td>)}
                    </tr>
                    <tr>
                      <td>Finishes</td>
                      {list.map((p) => (
                        <td key={p.id}>
                          <div className="swatch-row-mini">
                            {p.finishes.map((f) => (
                              <span key={f.name} style={{ background: f.color }} title={f.name} />
                            ))}
                          </div>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td>Availability</td>
                      {list.map((p) => {
                        const st = statusOf(p);
                        return <td key={p.id}>{statusLabel[st]} · {deliverySummary(st)}</td>;
                      })}
                    </tr>
                    <tr>
                      <td>Designer</td>
                      {list.map((p) => <td key={p.id}>{p.designer}</td>)}
                    </tr>
                    <tr>
                      <td>Weight</td>
                      {list.map((p) => <td key={p.id}>{p.weightKg} kg</td>)}
                    </tr>
                    <tr>
                      <td>Warranty</td>
                      {list.map((p) => <td key={p.id}>{p.warrantyYears} years</td>)}
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
