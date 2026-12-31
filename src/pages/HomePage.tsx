import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Compass,
  Leaf,
  MapPin,
  Plus,
  ShieldCheck,
  Sparkles,
  Sun,
  Truck,
} from 'lucide-react';
import { getProduct, products } from '../data/products';
import {
  journalArticles,
  materialLibrary,
  pressQuotes,
  shopTheRoomHotspots,
  showrooms,
} from '../data/editorial';
import { money } from '../utils/format';
import { useCart } from '../store/useCart';
import { useUI } from '../store/useUI';
import ProductCard from '../components/ProductCard';
import ProductVisual from '../components/ProductVisual';
import Furniture3D, { type LightingMood } from '../components/three/Furniture3D';

export default function HomePage() {
  const [activeHotspot, setActiveHotspot] = useState(shopTheRoomHotspots[1].id);
  const [hero3DFinish, setHero3DFinish] = useState(0);
  const [hero3DMood, setHero3DMood] = useState<LightingMood>('gallery');
  const [activeMat, setActiveMat] = useState(materialLibrary[0].id);

  const addItem = useCart((s) => s.addItem);
  const { setCartOpen, setSwatchOpen, pushToast } = useUI();

  const rowan = getProduct('rowan-chair')!;
  const currentHotspot = shopTheRoomHotspots.find((h) => h.id === activeHotspot)!;
  const hotspotProduct = getProduct(currentHotspot.productId)!;
  const selectedMat = materialLibrary.find((m) => m.id === activeMat) || materialLibrary[0];

  const featuredEdit = products.filter((p) => p.featured).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);

  return (
    <main className="home">
      {/* HERO */}
      <section className="hero">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow">THE ART OF SLOW LIVING · COLLECTION 2026</span>
          <h1>
            Make room
            <br />
            for <i>meaning.</i>
          </h1>
          <p>
            Architectural furniture shaped with quiet discipline. Explore every piece in live
            interactive 3D, tailor finishes in real time, and compose your room before it arrives.
          </p>
          <div className="hero-cta-row">
            <Link className="button dark" to="/shop">
              DISCOVER COLLECTION <ArrowUpRight size={15} />
            </Link>
            <Link className="button outline" to="/studio">
              <Compass size={15} /> 3D ROOM STUDIO
            </Link>
          </div>
          <div className="hero-foot">
            <span>01 / CONSIDERED DESIGN</span>
            <span>02 / HONEST MATERIALS</span>
            <span>03 / LIVE 3D ATELIER</span>
          </div>
        </motion.div>

        <motion.div
          className="hero-media"
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85 }}
        >
          <img src="/images/hero-living.jpg" alt="Sunlit FORMA Living architectural interior" />
          <div className="hero-media-top">
            <span>FORM STUDY Nº 08</span>
            <span>THE ATELIER SERIES</span>
          </div>
          <Link to="/product/sunday-sofa" className="hero-float-card">
            <div>
              <span className="eyebrow">FEATURED IN SCENE</span>
              <strong>Sunday Modular Sofa</strong>
              <small>From {money(110000)} · Made to order</small>
            </div>
            <span className="float-arrow">
              <ArrowUpRight size={16} />
            </span>
          </Link>
        </motion.div>
      </section>

      {/* PROMISE STRIP */}
      <section className="promise-strip">
        <div>
          <Truck size={16} />
          <span>Complimentary White-Glove Delivery above ₹75k</span>
        </div>
        <div>
          <Box size={16} />
          <span>Interactive 3D & Dual-Finish Configurator</span>
        </div>
        <div>
          <Leaf size={16} />
          <span>FSC Certified Timber & OEKO-TEX® Fabrics</span>
        </div>
        <div>
          <ShieldCheck size={16} />
          <span>Up to 12-Year Structural Warranty</span>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">SHOP BY CATEGORY</span>
            <h2>Objects for living.</h2>
          </div>
          <Link to="/shop" className="text-link">
            VIEW ALL 12 PIECES <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="category-grid-v3">
          {[
            {
              title: 'Sofas & Daybeds',
              sub: 'Cloud-soft architectural comfort.',
              to: '/shop?category=Sofas',
              img: '/images/sunday-sofa.jpg',
              count: '2 pieces',
            },
            {
              title: 'Seating',
              sub: 'Sculpted walnut & woven cord.',
              to: '/shop?category=Seating',
              img: '/images/rowan-chair.jpg',
              count: '2 pieces',
            },
            {
              title: 'Tables & Desks',
              sub: 'Travertine, cast stone & solid oak.',
              to: '/shop?category=Tables',
              img: '/images/terra-coffee.jpg',
              count: '4 pieces',
            },
            {
              title: 'Lighting',
              sub: 'Warm brass & diffused alabaster.',
              to: '/shop?category=Lighting',
              img: '/images/mira-lamp.jpg',
              count: '2 pieces',
            },
          ].map((c) => (
            <Link key={c.title} to={c.to} className="cat-card-v3">
              <div className="cat-img-wrap">
                <img src={c.img} alt={c.title} loading="lazy" />
              </div>
              <div className="cat-meta">
                <div>
                  <h3>{c.title}</h3>
                  <p>{c.sub}</p>
                </div>
                <span className="cat-count">{c.count} ↗</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* THE EDIT */}
      <section className="section edit-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE EDIT</span>
            <h2>Pieces worth keeping.</h2>
          </div>
          <Link to="/shop" className="text-link">
            EXPLORE COLLECTION <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="product-grid">
          {featuredEdit.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      {/* SHOP THE ROOM */}
      <section className="section shop-room-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">INTERACTIVE SCENE</span>
            <h2>Shop the room.</h2>
          </div>
          <Link to="/studio" className="text-link">
            CUSTOMIZE IN 3D STUDIO <Compass size={15} />
          </Link>
        </div>

        <div className="room-hotspot-grid">
          <div className="room-canvas-photo">
            <img src="/images/shop-the-room.jpg" alt="Shop the FORMA living room" />
            {shopTheRoomHotspots.map((hs, idx) => (
              <button
                key={hs.id}
                className={`hotspot-pin ${activeHotspot === hs.id ? 'active' : ''}`}
                style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                onClick={() => setActiveHotspot(hs.id)}
                aria-label={`Inspect ${hs.label}`}
              >
                <span>{idx + 1}</span>
              </button>
            ))}
          </div>

          <aside className="room-spotlight">
            <span className="eyebrow">IN THIS LIVING ROOM</span>
            <div className="room-spot-visual">
              <ProductVisual product={hotspotProduct} />
            </div>
            <h3>{hotspotProduct.name}</h3>
            <p className="room-spot-mat">{hotspotProduct.material}</p>
            <strong className="room-spot-price">{money(hotspotProduct.basePrice)}</strong>
            <p className="room-spot-desc">{hotspotProduct.description}</p>
            <div className="room-spot-actions">
              <button
                className="button dark full"
                onClick={() => {
                  const fin = hotspotProduct.finishes[0];
                  const sz = hotspotProduct.sizes[hotspotProduct.defaultSizeIndex];
                  addItem({
                    id: hotspotProduct.id,
                    name: hotspotProduct.name,
                    finishName: fin.name,
                    finishColor: fin.color,
                    frameName: hotspotProduct.frameFinishes[0].name,
                    width: sz.width,
                    sku: `FM-${hotspotProduct.skuPrefix}-${sz.width}`,
                    price: hotspotProduct.basePrice,
                    qty: 1,
                  });
                  pushToast(`Added ${hotspotProduct.name} to bag.`, 'success');
                  setCartOpen(true);
                }}
              >
                <Plus size={14} /> ADD TO BAG
              </button>
              <Link to={`/product/${hotspotProduct.id}`} className="button outline full">
                VIEW IN 3D <ArrowUpRight size={14} />
              </Link>
            </div>
            <div className="room-pin-list">
              {shopTheRoomHotspots.map((hs, idx) => (
                <button
                  key={hs.id}
                  className={activeHotspot === hs.id ? 'on' : ''}
                  onClick={() => setActiveHotspot(hs.id)}
                >
                  <span>0{idx + 1}</span> {hs.label}
                </button>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* LIVE 3D ATELIER BAND */}
      <section className="atelier-band">
        <div className="atelier-viewer">
          <Furniture3D
            kind="chair"
            tone={rowan.finishes[hero3DFinish].color}
            materialType={rowan.finishes[hero3DFinish].materialType}
            frameTone={rowan.frameFinishes[0].color}
            frameMaterialType={rowan.frameFinishes[0].materialType}
            mood={hero3DMood}
            autoRotate
            height="100%"
          />
          <span className="atelier-hint">DRAG TO ROTATE · SCROLL TO ZOOM</span>
        </div>
        <div className="atelier-copy">
          <span className="eyebrow">
            <Sparkles size={12} /> INTERACTIVE 3D ATELIER
          </span>
          <h2>
            Inspect every curve
            <br />
            <i>before it arrives.</i>
          </h2>
          <p>
            Spin our sculpted 3D silhouettes, test upholstery and timber pairings under daylight or
            warm evening lamps, check exact dimensions, and even preview your full layout inside our
            3D Room Studio.
          </p>

          <div className="atelier-controls">
            <div>
              <span className="label">UPHOLSTERY</span>
              <div className="swatches compact">
                {rowan.finishes.map((f, i) => (
                  <button
                    key={f.name}
                    className={hero3DFinish === i ? 'sel' : ''}
                    style={{ background: f.color }}
                    onClick={() => setHero3DFinish(i)}
                    title={f.name}
                    aria-label={f.name}
                  />
                ))}
              </div>
              <small className="control-note">{rowan.finishes[hero3DFinish].name}</small>
            </div>

            <div>
              <span className="label">
                <Sun size={11} /> LIGHTING MOOD
              </span>
              <div className="mood-pills">
                {(['gallery', 'evening', 'crisp'] as LightingMood[]).map((m) => (
                  <button
                    key={m}
                    className={hero3DMood === m ? 'on' : ''}
                    onClick={() => setHero3DMood(m)}
                  >
                    {m === 'gallery' ? 'Gallery' : m === 'evening' ? 'Evening' : 'Crisp'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="hero-cta-row">
            <Link to="/product/rowan-chair" className="button dark">
              CONFIGURE ROWAN CHAIR <ArrowUpRight size={15} />
            </Link>
            <Link to="/studio" className="button outline">
              LAUNCH ROOM PLANNER
            </Link>
          </div>
        </div>
      </section>

      {/* NEW RELEASES */}
      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">NEW ARRIVALS</span>
            <h2>Fresh from the workshop.</h2>
          </div>
          <Link to="/shop?sort=newest" className="text-link">
            SHOP ALL NEW <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="product-grid">
          {newArrivals.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      {/* MATERIALS ATELIER */}
      <section className="section materials-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">HONEST MATERIALS</span>
            <h2>Tactile by nature.</h2>
          </div>
          <button className="text-link-btn" onClick={() => setSwatchOpen(true)}>
            ORDER FREE SWATCH BOX <ArrowUpRight size={15} />
          </button>
        </div>

        <div className="materials-grid">
          <div className="material-list">
            {materialLibrary.map((m) => (
              <button
                key={m.id}
                className={`mat-row ${activeMat === m.id ? 'active' : ''}`}
                onClick={() => setActiveMat(m.id)}
              >
                <span className="mat-swatch-lg" style={{ background: m.swatch }} />
                <div>
                  <strong>{m.name}</strong>
                  <small>{m.category}</small>
                </div>
                <ArrowRight size={15} />
              </button>
            ))}
          </div>

          <div className="material-detail">
            <div
              className={`material-preview tex-${selectedMat.texture}`}
              style={{
                background: `linear-gradient(145deg, ${selectedMat.swatch}, ${selectedMat.accent})`,
              }}
            >
              <span className="mat-preview-tag">{selectedMat.category.toUpperCase()}</span>
            </div>
            <div className="material-copy">
              <span className="eyebrow">{selectedMat.origin.toUpperCase()}</span>
              <h3>{selectedMat.name}</h3>
              <p>{selectedMat.description}</p>
              <div className="mat-specs">
                {selectedMat.specs.map((sp) => (
                  <div key={sp.label}>
                    <span>{sp.label}</span>
                    <b>{sp.value}</b>
                  </div>
                ))}
              </div>
              <div className="hero-cta-row">
                <button className="button dark" onClick={() => setSwatchOpen(true)}>
                  REQUEST THIS SAMPLE
                </button>
                <Link to={`/product/${selectedMat.featuredProductId}`} className="text-link">
                  SEE IT IN A PIECE <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="story-v3">
        <div className="story-img-frame">
          <img src="/images/story-craft.jpg" alt="FORMA woodworking craft atelier" loading="lazy" />
        </div>
        <div className="story-copy-v3">
          <span className="eyebrow">DESIGNED WITH INTENTION</span>
          <h2>
            Less, but
            <br />
            <i>better made.</i>
          </h2>
          <p>
            We believe the finest homes are composed slowly. Every FORMA piece is built in small
            batches with skilled regional craftspeople—using FSC hardwoods, mineral-honed stone, and
            zero-VOC finishes designed to grow richer with age.
          </p>
          <div className="story-stats">
            <div>
              <strong>12+</strong>
              <span>Signature Pieces</span>
            </div>
            <div>
              <strong>10 yr</strong>
              <span>Structural Warranty</span>
            </div>
            <div>
              <strong>0%</strong>
              <span>Single-use Plastic</span>
            </div>
          </div>
          <Link to="/story" className="text-link">
            READ OUR STORY <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      {/* PRESS QUOTES */}
      <section className="press-strip">
        {pressQuotes.map((q) => (
          <blockquote key={q.publication}>
            <p>{q.quote}</p>
            <cite>{q.publication}</cite>
          </blockquote>
        ))}
      </section>

      {/* SHOWROOMS PREVIEW */}
      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">VISIT US</span>
            <h2>Experience in person.</h2>
          </div>
          <Link to="/showrooms" className="text-link">
            BOOK PRIVATE VISIT <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="showroom-trio">
          {showrooms.map((s) => (
            <Link key={s.id} to="/showrooms" className="showroom-mini">
              <div className="showroom-mini-img">
                <img src={s.image} alt={s.city} loading="lazy" />
              </div>
              <div className="showroom-mini-body">
                <span>
                  <MapPin size={12} /> {s.city.toUpperCase()}
                </span>
                <h3>{s.neighborhood}</h3>
                <p>{s.hours}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* JOURNAL PREVIEW */}
      <section className="section journal-band">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE FORMA JOURNAL</span>
            <h2>Spaces, craft & quiet details.</h2>
          </div>
          <Link to="/journal" className="text-link">
            ALL ESSAYS <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="journal-grid-home">
          {journalArticles.map((art) => (
            <Link key={art.id} to="/journal" className="journal-card">
              <div className="journal-img">
                <img src={art.image} alt={art.title} loading="lazy" />
              </div>
              <span className="eyebrow">
                {art.category.toUpperCase()} · {art.readTime.toUpperCase()}
              </span>
              <h3>{art.title}</h3>
              <p>{art.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
