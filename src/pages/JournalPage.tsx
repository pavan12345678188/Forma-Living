import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { journalArticles, type JournalArticle } from '../data/editorial';
import { getProduct } from '../data/products';

const cats = ['All', 'Spaces', 'Craft', 'Architecture'];

export default function JournalPage() {
  const [cat, setCat] = useState('All');
  const [active, setActive] = useState<JournalArticle | null>(null);

  const list = journalArticles.filter((a) => cat === 'All' || a.category === cat);

  return (
    <main className="page section">
      <div className="breadcrumbs">
        <Link to="/">HOME</Link> / JOURNAL
      </div>
      <div className="shop-title">
        <div>
          <span className="eyebrow">THE FORMA JOURNAL</span>
          <h1>
            Essays on light,
            <br />
            <i>craft & living.</i>
          </h1>
        </div>
        <div className="category-pills">
          {cats.map((c) => (
            <button key={c} className={cat === c ? 'active' : ''} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="journal-grid-home">
        {list.map((art) => (
          <article
            key={art.id}
            className="journal-card clickable"
            onClick={() => setActive(art)}
          >
            <div className="journal-img">
              <img src={art.image} alt={art.title} />
            </div>
            <span className="eyebrow">
              {art.category.toUpperCase()} · {art.readTime.toUpperCase()} · {art.date.toUpperCase()}
            </span>
            <h3>{art.title}</h3>
            <p>{art.excerpt}</p>
            <span className="text-link">
              READ ESSAY <ArrowUpRight size={14} />
            </span>
          </article>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <div className="overlay-root center" role="dialog" aria-modal="true" aria-label={active.title}>
            <motion.div
              className="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActive(null)}
            />
            <motion.article
              className="article-modal"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
            >
              <button className="modal-close" onClick={() => setActive(null)} aria-label="Close article">
                <X size={19} />
              </button>
              <div className="article-hero">
                <img src={active.image} alt={active.title} />
              </div>
              <div className="article-body">
                <span className="eyebrow">
                  {active.category.toUpperCase()} · BY {active.author.toUpperCase()} ·{' '}
                  {active.readTime.toUpperCase()}
                </span>
                <h2>{active.title}</h2>
                {active.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
                <div className="article-mentions">
                  <span className="label">FEATURED IN THIS ESSAY</span>
                  <div>
                    {active.featuredProducts.map((pid) => {
                      const prod = getProduct(pid);
                      if (!prod) return null;
                      return (
                        <Link
                          key={pid}
                          to={`/product/${pid}`}
                          className="filter-chip"
                          onClick={() => setActive(null)}
                        >
                          {prod.name} <ArrowUpRight size={12} />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.article>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
