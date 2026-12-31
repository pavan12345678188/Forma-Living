import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeftRight,
  Bell,
  Box,
  Camera,
  Check,
  Heart,
  Image as ImageIcon,
  Maximize2,
  Printer,
  RotateCcw,
  Ruler,
  Share2,
  ShieldCheck,
  Star,
  Sun,
  ThumbsUp,
  Truck,
  User,
} from 'lucide-react';
import {
  computeVariantPrice,
  deliverySummary,
  getProduct,
  products,
  statusLabel,
  statusOf,
} from '../data/products';
import { estimateDeliveryByPin, makeSku, money } from '../utils/format';
import { useCart } from '../store/useCart';
import { useWishlist } from '../store/useWishlist';
import { useAccount } from '../store/useAccount';
import { useUI } from '../store/useUI';
import Furniture3D, {
  type CameraView,
  type LightingMood,
  type StudioBackdrop,
} from '../components/three/Furniture3D';
import ProductVisual from '../components/ProductVisual';
import ProductCard from '../components/ProductCard';

const views: { id: CameraView; label: string }[] = [
  { id: 'free', label: 'Angle' },
  { id: 'front', label: 'Front' },
  { id: 'side', label: 'Side' },
  { id: 'top', label: 'Top' },
  { id: 'detail', label: 'Detail' },
];

type Tab = 'overview' | 'specs' | 'care' | 'delivery' | 'reviews';

export default function ProductPage() {
  const { id } = useParams();
  const p = id ? getProduct(id) : undefined;

  const addItem = useCart((s) => s.addItem);
  const { ids: wishIds, toggle: toggleWish } = useWishlist();
  const {
    recordView,
    recentlyViewed,
    restockAlerts,
    addRestockAlert,
    customReviews,
    addReview,
    helpfulVotes,
    toggleHelpful,
  } = useAccount();
  const { setCartOpen, setSwatchOpen, setTradeOpen, toggleCompare, compareIds, pushToast } = useUI();

  const [finishIdx, setFinishIdx] = useState(0);
  const [frameIdx, setFrameIdx] = useState(0);
  const [sizeIdx, setSizeIdx] = useState(0);
  const [qty, setQty] = useState(1);

  const [mediaMode, setMediaMode] = useState<'3d' | 'photo'>('3d');
  const [view, setView] = useState<CameraView>('free');
  const [spin, setSpin] = useState(false);
  const [mood, setMood] = useState<LightingMood>('gallery');
  const [backdrop, setBackdrop] = useState<StudioBackdrop>('pedestal');
  const [showDims, setShowDims] = useState(false);
  const [showScale, setShowScale] = useState(false);
  const [resetToken, setResetToken] = useState(0);

  const [tab, setTab] = useState<Tab>('overview');
  const [pin, setPin] = useState('560038');
  const [roomW, setRoomW] = useState(420);
  const [roomD, setRoomD] = useState(360);
  const [restockEmail, setRestockEmail] = useState('');

  const [revName, setRevName] = useState('');
  const [revCity, setRevCity] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revTitle, setRevTitle] = useState('');
  const [revBody, setRevBody] = useState('');

  const viewerBox = useRef<HTMLDivElement>(null);
  const captureRef = useRef<(() => string | null) | null>(null);

  useEffect(() => {
    if (!p) return;
    setFinishIdx(0);
    setFrameIdx(0);
    setSizeIdx(p.defaultSizeIndex);
    setQty(1);
    setView('free');
    setSpin(false);
    setResetToken((n) => n + 1);
    recordView(p.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [p?.id]);

  const allReviews = useMemo(() => {
    if (!p) return [];
    return [...(customReviews[p.id] || []), ...p.reviews];
  }, [p, customReviews]);

  if (!p) {
    return (
      <main className="page section">
        <h2>Piece not found.</h2>
        <Link to="/shop" className="button dark">
          Return to Collection
        </Link>
      </main>
    );
  }

  const finish = p.finishes[finishIdx] ?? p.finishes[0];
  const frame = p.frameFinishes[frameIdx] ?? p.frameFinishes[0];
  const size = p.sizes[sizeIdx] ?? p.sizes[p.defaultSizeIndex];
  const defaultWidth = p.sizes[p.defaultSizeIndex].width;
  const price = computeVariantPrice(p, sizeIdx, finishIdx, frameIdx);
  const status = statusOf(p);
  const sku = makeSku(p.skuPrefix, size.width, finish.name);
  const weight = p.weightKg + (size.weightDelta || 0);
  const saved = wishIds.includes(p.id);
  const compared = compareIds.includes(p.id);
  const alertRegistered = restockAlerts.includes(p.id);
  const pinEstimate = estimateDeliveryByPin(pin, Boolean(p.madeToOrder));

  const fitRatioW = Math.round((size.width / Math.max(100, roomW)) * 100);
  const fitRatioD = Math.round((p.depth / Math.max(100, roomD)) * 100);
  const clearance = Math.max(0, Math.min(roomW - size.width, roomD - p.depth));
  const fitsWell = size.width + 60 <= roomW && p.depth + 60 <= roomD;

  const avgRating = allReviews.length
    ? allReviews.reduce((a, r) => a + r.rating, 0) / allReviews.length
    : p.rating;

  const handleAddToBag = () => {
    if (status === 'out') return;
    addItem({
      id: p.id,
      name: p.name,
      finishName: finish.name,
      finishColor: finish.color,
      frameName: frame.name,
      width: size.width,
      sku,
      price,
      qty,
    });
    pushToast(`Added ${qty} × ${p.name} (${finish.name}) to bag.`, 'success');
    setCartOpen(true);
  };

  const handleSnapshot = () => {
    const dataUrl = captureRef.current?.();
    if (!dataUrl) {
      pushToast('Switch to Live 3D view to capture a studio snapshot.', 'warn');
      return;
    }
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `FORMA-${p.id}-${finish.name.toLowerCase().replace(/\s+/g, '-')}.png`;
    a.click();
    pushToast('3D studio snapshot saved!', 'success');
  };

  const handleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else viewerBox.current?.requestFullscreen();
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    pushToast('Product link copied to clipboard.', 'success');
  };

  const handleRestock = (e: FormEvent) => {
    e.preventDefault();
    if (!restockEmail.includes('@')) return;
    addRestockAlert(p.id);
    setRestockEmail('');
    pushToast('We’ll notify you the moment this piece restocks.', 'success');
  };

  const submitReview = (e: FormEvent) => {
    e.preventDefault();
    addReview(p.id, {
      author: revName.trim(),
      city: revCity.trim() || 'India',
      rating: revRating,
      title: revTitle.trim(),
      body: revBody.trim(),
      finishPurchased: `${finish.name} / ${frame.name}`,
    });
    setRevName('');
    setRevCity('');
    setRevTitle('');
    setRevBody('');
    pushToast('Thank you for sharing your review!', 'success');
  };

  const pairings = p.pairWith
    .map((pid) => getProduct(pid))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const recent = recentlyViewed
    .filter((rid) => rid !== p.id)
    .map((rid) => getProduct(rid))
    .filter((x): x is NonNullable<typeof x> => Boolean(x))
    .slice(0, 4);

  return (
    <main className="page section pdp">
      <div className="breadcrumbs">
        <Link to="/">HOME</Link> / <Link to="/shop">COLLECTION</Link> /{' '}
        <Link to={`/shop?category=${p.category}`}>{p.category.toUpperCase()}</Link> /{' '}
        {p.name.toUpperCase()}
      </div>

      <div className="pdp-grid">
        {/* LEFT: MEDIA / 3D STUDIO */}
        <div className="pdp-media-col">
          <div className="studio-frame" ref={viewerBox}>
            {mediaMode === '3d' ? (
              <Furniture3D
                kind={p.kind}
                tone={finish.color}
                materialType={finish.materialType}
                frameTone={frame.color}
                frameMaterialType={frame.materialType}
                scaleX={size.width / defaultWidth}
                view={view}
                autoRotate={spin}
                mood={mood}
                backdrop={backdrop}
                showDims={showDims}
                showScale={showScale}
                dims={{ w: size.width, d: p.depth, h: p.height }}
                resetToken={resetToken}
                height="100%"
                captureRef={captureRef}
              />
            ) : (
              <div className="pdp-photo-wrap">
                <ProductVisual product={p} finishIndex={finishIdx} frameIndex={frameIdx} />
              </div>
            )}

            {/* Mode switcher top left */}
            <div className="studio-top-left">
              <button className={mediaMode === '3d' ? 'on' : ''} onClick={() => setMediaMode('3d')}>
                <Box size={13} /> 3D Studio
              </button>
              {p.image && (
                <button
                  className={mediaMode === 'photo' ? 'on' : ''}
                  onClick={() => setMediaMode('photo')}
                >
                  <ImageIcon size={13} /> Photo
                </button>
              )}
            </div>

            {/* Utility buttons top right */}
            {mediaMode === '3d' && (
              <div className="studio-top-right">
                <button
                  className={showDims ? 'on' : ''}
                  onClick={() => setShowDims(!showDims)}
                  title="Toggle 3D dimension guides"
                >
                  <Ruler size={14} />
                </button>
                <button
                  className={showScale ? 'on' : ''}
                  onClick={() => setShowScale(!showScale)}
                  title="Toggle 172 cm human scale reference"
                >
                  <User size={14} />
                </button>
                <button onClick={handleSnapshot} title="Save PNG snapshot">
                  <Camera size={14} />
                </button>
                <button
                  onClick={() => {
                    setView('free');
                    setSpin(false);
                    setResetToken((n) => n + 1);
                  }}
                  title="Reset camera"
                >
                  <RotateCcw size={14} />
                </button>
                <button onClick={handleFullscreen} title="Toggle fullscreen">
                  <Maximize2 size={14} />
                </button>
              </div>
            )}

            {/* Bottom 3D controls bar */}
            {mediaMode === '3d' && (
              <div className="studio-bottom-bar">
                <div className="studio-views">
                  {views.map((v) => (
                    <button
                      key={v.id}
                      className={view === v.id ? 'on' : ''}
                      onClick={() => {
                        setView(v.id);
                        setResetToken((n) => n + 1);
                      }}
                    >
                      {v.label}
                    </button>
                  ))}
                  <button className={spin ? 'on' : ''} onClick={() => setSpin(!spin)}>
                    360°
                  </button>
                </div>

                <div className="studio-env-controls">
                  <button
                    className={backdrop === 'room' ? 'on' : ''}
                    onClick={() => setBackdrop(backdrop === 'room' ? 'pedestal' : 'room')}
                  >
                    {backdrop === 'room' ? 'Room On' : 'Room'}
                  </button>
                  <button
                    onClick={() =>
                      setMood(mood === 'gallery' ? 'evening' : mood === 'evening' ? 'crisp' : 'gallery')
                    }
                    title="Cycle lighting mood"
                  >
                    <Sun size={12} /> {mood === 'gallery' ? 'Day' : mood === 'evening' ? 'Eve' : 'Crisp'}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="viewer-substrip">
            <span>
              SKU: <b>{sku}</b>
            </span>
            <span>
              {size.width} W × {p.depth} D × {p.height} H cm · {weight.toFixed(1)} kg
            </span>
            <span>Designed by {p.designer}</span>
          </div>
        </div>

        {/* RIGHT: CONFIGURATOR */}
        <div className="pdp-info-col">
          <div className="pdp-eyebrow-row">
            <span className="eyebrow">
              {p.collection.toUpperCase()} · {p.category.toUpperCase()}
            </span>
            <span className="rating-mini">
              <Star size={12} fill="currentColor" /> {avgRating.toFixed(1)} ({allReviews.length} reviews)
            </span>
          </div>

          <h1>{p.name}</h1>

          <div className="pdp-price-row">
            <strong className="pdp-price">{money(price)}</strong>
            {p.oldPrice && (
              <span className="old-price lg">{money(p.oldPrice + (price - p.basePrice))}</span>
            )}
            <span className={`stock-pill ${status}`}>
              {statusLabel[status]}
              {status === 'low' ? ` · ${p.stock} left` : ''}
            </span>
          </div>

          <p className="pdp-desc">{p.description}</p>
          <div className="detail-line" />

          {/* Primary finish */}
          <div className="config-group">
            <div className="config-head">
              <span className="label">PRIMARY FINISH</span>
              <strong>
                {finish.name}
                {finish.priceDelta ? ` (+${money(finish.priceDelta)})` : ''}
              </strong>
            </div>
            <div className="swatches">
              {p.finishes.map((f, i) => (
                <button
                  key={f.name}
                  className={i === finishIdx ? 'sel' : ''}
                  style={{ background: f.color }}
                  onClick={() => setFinishIdx(i)}
                  aria-label={f.name}
                  title={f.name}
                />
              ))}
            </div>
          </div>

          {/* Frame finish */}
          {p.frameFinishes.length > 1 && (
            <div className="config-group">
              <div className="config-head">
                <span className="label">FRAME / BASE</span>
                <strong>
                  {frame.name}
                  {frame.priceDelta ? ` (+${money(frame.priceDelta)})` : ''}
                </strong>
              </div>
              <div className="frame-pills">
                {p.frameFinishes.map((fr, i) => (
                  <button
                    key={fr.name}
                    className={i === frameIdx ? 'on' : ''}
                    onClick={() => setFrameIdx(i)}
                  >
                    <span className="mini-dot" style={{ background: fr.color }} />
                    {fr.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size options */}
          <div className="config-group">
            <div className="config-head">
              <span className="label">DIMENSIONS / SIZE</span>
              <span className="small-note">Live 3D width updates</span>
            </div>
            <div className="size-grid">
              {p.sizes.map((s, i) => (
                <button
                  key={s.label}
                  className={i === sizeIdx ? 'on' : ''}
                  onClick={() => setSizeIdx(i)}
                >
                  <strong>{s.label}</strong>
                  <small>
                    {s.priceDelta === 0
                      ? 'Included'
                      : s.priceDelta > 0
                      ? `+${money(s.priceDelta)}`
                      : `−${money(Math.abs(s.priceDelta))}`}
                  </small>
                </button>
              ))}
            </div>
          </div>

          {/* Buy or Restock alert */}
          {status === 'out' ? (
            <div className="restock-box">
              <p>
                <Bell size={15} /> Currently crafted between batches. Leave your email for priority
                restock access.
              </p>
              {alertRegistered ? (
                <span className="stock-inline in">
                  <Check size={14} /> Restock alert registered in your account.
                </span>
              ) : (
                <form onSubmit={handleRestock} className="restock-form">
                  <input
                    type="email"
                    required
                    value={restockEmail}
                    onChange={(e) => setRestockEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                  <button type="submit" className="button dark">
                    NOTIFY ME
                  </button>
                </form>
              )}
            </div>
          ) : (
            <div className="buy-row-v3">
              <div className="qty">
                <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease">
                  −
                </button>
                <span>{qty}</span>
                <button onClick={() => setQty(Math.min(10, qty + 1))} aria-label="Increase">
                  +
                </button>
              </div>
              <button className="button dark flex-1" onClick={handleAddToBag}>
                ADD TO BAG · {money(price * qty)}
              </button>
              <button
                className={`square-icon-btn ${saved ? 'on' : ''}`}
                onClick={() => {
                  const s = toggleWish(p.id);
                  pushToast(s ? `Saved ${p.name}` : `Removed from saved`);
                }}
                aria-label="Save piece"
              >
                <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
              </button>
            </div>
          )}

          {/* Quick secondary services */}
          <div className="pdp-utility-row">
            <button onClick={() => setSwatchOpen(true)}>Order Free Swatches</button>
            <button onClick={() => setTradeOpen(true)}>Trade Quote</button>
            <button onClick={() => toggleCompare(p.id)}>
              <ArrowLeftRight size={12} /> {compared ? 'Comparing' : 'Compare'}
            </button>
            <button onClick={handleShare}>
              <Share2 size={12} /> Share
            </button>
          </div>

          {/* Delivery PIN estimator */}
          <div className="pin-estimator">
            <div className="pin-head">
              <Truck size={15} />
              <span>Estimate delivery & white-glove placement</span>
            </div>
            <div className="pin-input-row">
              <input
                value={pin}
                maxLength={6}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                placeholder="6-digit PIN code"
                aria-label="PIN code"
              />
              <span className="pin-window">
                {pinEstimate.serviceable ? pinEstimate.window : 'Enter valid PIN'}
              </span>
            </div>
            <small>{pinEstimate.note}</small>
          </div>

          {/* Compact Trust */}
          <div className="pdp-trust">
            <span>
              <ShieldCheck size={15} /> {p.warrantyYears}-year structural warranty
            </span>
            <span>
              <Box size={15} /> Lead time: {deliverySummary(status)}
            </span>
          </div>
        </div>
      </div>

      {/* TABS: OVERVIEW / SPEC / CARE / DELIVERY / REVIEWS */}
      <section className="pdp-tabs-section">
        <div className="pdp-tab-bar" role="tablist">
          {(
            [
              ['overview', 'Craftsmanship & Room Fit'],
              ['specs', 'Dimensions & Spec Sheet'],
              ['care', 'Care & Materials'],
              ['delivery', 'Delivery & Warranty'],
              ['reviews', `Reviews (${allReviews.length})`],
            ] as [Tab, string][]
          ).map(([tid, label]) => (
            <button
              key={tid}
              role="tab"
              aria-selected={tab === tid}
              className={tab === tid ? 'on' : ''}
              onClick={() => setTab(tid)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="pdp-tab-panel">
          {tab === 'overview' && (
            <div className="tab-two-col">
              <div>
                <span className="eyebrow">WORKSHOP STORY</span>
                <h3>{p.origin}</h3>
                <p>{p.story}</p>
                <p className="muted-p">
                  Every FORMA configuration is stored with exact SKU, width, upholstery, and frame
                  selections so your bag and checkout match the 3D atelier precisely.
                </p>
              </div>
              <div className="room-fit-card">
                <span className="eyebrow">ROOM FIT CALCULATOR</span>
                <h4>Will it breathe inside your space?</h4>
                <div className="fit-inputs">
                  <label>
                    Room width (cm)
                    <input
                      type="number"
                      min={150}
                      max={1200}
                      value={roomW}
                      onChange={(e) => setRoomW(Number(e.target.value))}
                    />
                  </label>
                  <label>
                    Room depth (cm)
                    <input
                      type="number"
                      min={150}
                      max={1200}
                      value={roomD}
                      onChange={(e) => setRoomD(Number(e.target.value))}
                    />
                  </label>
                </div>
                <div className="fit-diagram">
                  <div
                    className="fit-piece"
                    style={{
                      width: `${Math.min(92, Math.max(12, fitRatioW))}%`,
                      height: `${Math.min(88, Math.max(16, fitRatioD))}%`,
                      background: finish.color,
                    }}
                  >
                    <span>
                      {size.width}×{p.depth}
                    </span>
                  </div>
                </div>
                <p className={`fit-result ${fitsWell ? 'ok' : 'warn'}`}>
                  {fitsWell
                    ? `Great proportion — occupies ${fitRatioW}% width × ${fitRatioD}% depth with ~${clearance} cm clearance.`
                    : `Tight fit — consider a smaller width or rotating the piece for comfortable walking paths.`}
                </p>
              </div>
            </div>
          )}

          {tab === 'specs' && (
            <div className="spec-sheet">
              <div className="spec-sheet-head">
                <div>
                  <span className="eyebrow">TECHNICAL SPECIFICATION</span>
                  <h3>
                    {p.name} — {sku}
                  </h3>
                </div>
                <button className="button outline compact-btn" onClick={() => window.print()}>
                  <Printer size={14} /> PRINT SPEC SHEET
                </button>
              </div>
              <dl className="spec-dl">
                <div>
                  <dt>Overall Width</dt>
                  <dd>{size.width} cm</dd>
                </div>
                <div>
                  <dt>Overall Depth</dt>
                  <dd>{p.depth} cm</dd>
                </div>
                <div>
                  <dt>Overall Height</dt>
                  <dd>{p.height} cm</dd>
                </div>
                {p.seatHeight && (
                  <div>
                    <dt>Seat Height</dt>
                    <dd>{p.seatHeight} cm</dd>
                  </div>
                )}
                <div>
                  <dt>Net Weight</dt>
                  <dd>{weight.toFixed(1)} kg</dd>
                </div>
                <div>
                  <dt>Primary Finish</dt>
                  <dd>{finish.name}</dd>
                </div>
                <div>
                  <dt>Frame / Base</dt>
                  <dd>{frame.name}</dd>
                </div>
                <div>
                  <dt>Designer</dt>
                  <dd>{p.designer}</dd>
                </div>
                <div>
                  <dt>Origin</dt>
                  <dd>{p.origin}</dd>
                </div>
                <div>
                  <dt>Structural Warranty</dt>
                  <dd>{p.warrantyYears} years</dd>
                </div>
              </dl>
            </div>
          )}

          {tab === 'care' && (
            <div className="care-list">
              <span className="eyebrow">MATERIAL LONGEVITY</span>
              <h3>Caring for {p.primaryMaterial}</h3>
              <ul>
                {p.care.map((c) => (
                  <li key={c}>
                    <Check size={14} /> {c}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tab === 'delivery' && (
            <div className="tab-two-col">
              <div>
                <h3>White-Glove Curated Delivery</h3>
                <p>
                  Orders above ₹75,000 qualify for complimentary room-of-choice placement, full
                  assembly, levelling, and 100% packaging take-back across Bengaluru, Mumbai, Delhi
                  NCR, Hyderabad, Chennai, Pune, and Ahmedabad.
                </p>
              </div>
              <div>
                <h3>{p.warrantyYears}-Year Guarantee & Returns</h3>
                <p>
                  In-stock pieces may be returned within 14 days in original condition. All
                  structural frames carry our {p.warrantyYears}-year atelier warranty covering
                  joinery and timber integrity.
                </p>
              </div>
            </div>
          )}

          {tab === 'reviews' && (
            <div className="reviews-layout">
              <div className="reviews-list">
                <div className="rating-summary">
                  <strong>{avgRating.toFixed(1)}</strong>
                  <div>
                    <div className="stars-row">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          size={15}
                          fill={n <= Math.round(avgRating) ? 'currentColor' : 'none'}
                        />
                      ))}
                    </div>
                    <span>Based on {allReviews.length} client notes</span>
                  </div>
                </div>

                {allReviews.length ? (
                  allReviews.map((r) => {
                    const voted = helpfulVotes.includes(r.id);
                    return (
                      <article key={r.id} className="review-card">
                        <div className="review-head">
                          <div>
                            <strong>{r.title}</strong>
                            <div className="stars-row sm">
                              {[1, 2, 3, 4, 5].map((n) => (
                                <Star
                                  key={n}
                                  size={12}
                                  fill={n <= r.rating ? 'currentColor' : 'none'}
                                />
                              ))}
                            </div>
                          </div>
                          <small>{r.date}</small>
                        </div>
                        <p>{r.body}</p>
                        <div className="review-foot">
                          <span>
                            {r.author} · {r.city}
                            {r.finishPurchased ? ` · ${r.finishPurchased}` : ''}
                          </span>
                          <button
                            className={`helpful-btn ${voted ? 'on' : ''}`}
                            onClick={() => toggleHelpful(r.id)}
                          >
                            <ThumbsUp size={12} /> Helpful ({r.helpful + (voted ? 1 : 0)})
                          </button>
                        </div>
                      </article>
                    );
                  })
                ) : (
                  <p className="muted-p">Be the first to share a note on the {p.name}.</p>
                )}
              </div>

              <form className="review-form" onSubmit={submitReview}>
                <span className="eyebrow">LEAVE A NOTE</span>
                <h3>Write a review</h3>
                <div className="star-picker">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      type="button"
                      key={n}
                      onClick={() => setRevRating(n)}
                      aria-label={`${n} stars`}
                    >
                      <Star size={18} fill={n <= revRating ? 'currentColor' : 'none'} />
                    </button>
                  ))}
                </div>
                <div className="form-row">
                  <input
                    required
                    placeholder="Your name"
                    value={revName}
                    onChange={(e) => setRevName(e.target.value)}
                  />
                  <input
                    placeholder="City"
                    value={revCity}
                    onChange={(e) => setRevCity(e.target.value)}
                  />
                </div>
                <input
                  required
                  placeholder="Headline summary"
                  value={revTitle}
                  onChange={(e) => setRevTitle(e.target.value)}
                />
                <textarea
                  required
                  rows={4}
                  placeholder="How does it feel and sit inside your room?"
                  value={revBody}
                  onChange={(e) => setRevBody(e.target.value)}
                />
                <button type="submit" className="button dark full">
                  PUBLISH REVIEW
                </button>
              </form>
            </div>
          )}
        </div>
      </section>

      {/* COMPLETE THE ROOM */}
      {pairings.length > 0 && (
        <section className="section pdp-related">
          <div className="section-heading">
            <div>
              <span className="eyebrow">CURATED PAIRINGS</span>
              <h2>Complete the room.</h2>
            </div>
            <Link to="/studio" className="text-link">
              ARRANGE IN 3D STUDIO
            </Link>
          </div>
          <div className="product-grid cols-3">
            {pairings.map((item) => (
              <ProductCard key={item.id} p={item} />
            ))}
          </div>
        </section>
      )}

      {/* RECENTLY VIEWED */}
      {recent.length > 0 && (
        <section className="section pdp-related">
          <div className="section-heading">
            <div>
              <span className="eyebrow">RECENTLY EXPLORED</span>
              <h2>Continue looking.</h2>
            </div>
          </div>
          <div className="product-grid cols-4">
            {recent.map((item) => (
              <ProductCard key={item.id} p={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
