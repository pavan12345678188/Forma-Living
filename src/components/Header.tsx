import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
  ArrowUpRight,
  Compass,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../store/useCart';
import { useWishlist } from '../store/useWishlist';
import { useUI } from '../store/useUI';
import { useAccount } from '../store/useAccount';
import { categories, products } from '../data/products';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const loc = useLocation();

  const bagCount = useCart((s) => s.items.reduce((a, b) => a + b.qty, 0));
  const wishCount = useWishlist((s) => s.ids.length);
  const signedIn = useAccount((s) => s.signedIn);
  const { setCartOpen, setSearchOpen, setSwatchOpen, announcementDismissed, dismissAnnouncement } =
    useUI();

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [loc.pathname, loc.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setSearchOpen]);

  return (
    <div className="header-wrap">
      {!announcementDismissed && (
        <div className="announcement">
          <span>
            Complimentary white-glove delivery on orders above ₹75,000 · Use code <b>FORMA10</b> for
            10% off
          </span>
          <button
            className="announcement-close"
            onClick={dismissAnnouncement}
            aria-label="Dismiss announcement"
          >
            <X size={13} />
          </button>
        </div>
      )}

      <header
        className={`header ${scrolled ? 'scrolled' : ''}`}
        onMouseLeave={() => setMegaOpen(false)}
      >
        <Link className="brand" to="/">
          <span className="brand-mark">F</span>
          <span>
            FORMA
            <small>LIVING</small>
          </span>
        </Link>

        <nav className="nav" aria-label="Main navigation">
          <button
            className={`nav-trigger ${loc.pathname === '/shop' ? 'active' : ''}`}
            onMouseEnter={() => setMegaOpen(true)}
            onClick={() => setMegaOpen((v) => !v)}
            aria-expanded={megaOpen}
          >
            SHOP <ChevronDown size={12} />
          </button>
          <Link to="/studio" className={loc.pathname === '/studio' ? 'active' : ''}>
            <Compass size={12} style={{ marginRight: 5 }} />
            3D ROOM STUDIO
          </Link>
          <Link to="/story" className={loc.pathname === '/story' ? 'active' : ''}>
            OUR STORY
          </Link>
          <Link to="/journal" className={loc.pathname === '/journal' ? 'active' : ''}>
            JOURNAL
          </Link>
          <Link to="/showrooms" className={loc.pathname === '/showrooms' ? 'active' : ''}>
            SHOWROOMS
          </Link>
        </nav>

        <div className="head-actions">
          <button
            className="icon-btn search-pill"
            onClick={() => setSearchOpen(true)}
            aria-label="Search collection"
          >
            <Search size={17} />
            <span className="search-kbd">⌘K</span>
          </button>
          <Link to="/saved" className="icon-btn" aria-label={`Saved pieces (${wishCount})`}>
            <Heart size={18} />
            {wishCount > 0 && <span className="badge-dot">{wishCount}</span>}
          </Link>
          <Link
            to="/account"
            className="icon-btn"
            aria-label={signedIn ? 'Your account' : 'Sign in'}
          >
            <User size={18} />
            {signedIn && <span className="signed-dot" />}
          </Link>
          <button
            className="bag-btn"
            onClick={() => setCartOpen(true)}
            aria-label={`Open bag (${bagCount})`}
          >
            <ShoppingBag size={17} />
            <span>BAG ({bagCount})</span>
          </button>
          <button
            className="mobile-menu"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        <AnimatePresence>
          {megaOpen && (
            <motion.div
              className="mega-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <div className="mega-inner">
                <div>
                  <span className="eyebrow">BY CATEGORY</span>
                  <ul>
                    {categories.map((c) => (
                      <li key={c}>
                        <Link
                          to={c === 'All' ? '/shop' : `/shop?category=${encodeURIComponent(c)}`}
                          onClick={() => setMegaOpen(false)}
                        >
                          {c === 'All' ? 'All Furniture (12)' : c}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="eyebrow">BY ROOM</span>
                  <ul>
                    {['Living', 'Dining', 'Bedroom', 'Study'].map((r) => (
                      <li key={r}>
                        <Link to={`/shop?room=${r}`} onClick={() => setMegaOpen(false)}>
                          {r} Room
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="eyebrow">SERVICES</span>
                  <ul>
                    <li>
                      <Link to="/studio" onClick={() => setMegaOpen(false)}>
                        Interactive Room Studio
                      </Link>
                    </li>
                    <li>
                      <button
                        className="mega-link-btn"
                        onClick={() => {
                          setMegaOpen(false);
                          setSwatchOpen(true);
                        }}
                      >
                        Order Free Swatch Box
                      </button>
                    </li>
                    <li>
                      <Link to="/showrooms" onClick={() => setMegaOpen(false)}>
                        Book Showroom Visit
                      </Link>
                    </li>
                  </ul>
                </div>
                <Link
                  to="/product/sunday-sofa"
                  className="mega-feature"
                  onClick={() => setMegaOpen(false)}
                >
                  <img src="/images/hero-living.jpg" alt="Sunday Modular Sofa" />
                  <div>
                    <span className="eyebrow">FEATURED</span>
                    <strong>Sunday Modular Sofa</strong>
                    <span className="mega-cta">
                      Explore in 3D <ArrowUpRight size={13} />
                    </span>
                  </div>
                </Link>
              </div>
              <div className="mega-strip">
                <span>
                  {products.filter((p) => p.isNew).length} new architectural releases for Collection
                  2026
                </span>
                <Link to="/shop" onClick={() => setMegaOpen(false)} className="text-link">
                  VIEW FULL CATALOG <ArrowUpRight size={13} />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="mobile-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
            >
              <Link to="/shop">Shop All Furniture</Link>
              <Link to="/studio">3D Room Studio</Link>
              <Link to="/story">Our Story</Link>
              <Link to="/journal">Journal</Link>
              <Link to="/showrooms">Showrooms</Link>
              <Link to="/saved">Saved Pieces ({wishCount})</Link>
              <Link to="/account">Account & Orders</Link>
              <button
                className="mobile-drawer-btn"
                onClick={() => {
                  setMobileOpen(false);
                  setSwatchOpen(true);
                }}
              >
                Order Free Swatch Box
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
