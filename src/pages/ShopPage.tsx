import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeftRight, Grid, LayoutGrid, Search, SlidersHorizontal, X } from 'lucide-react';
import { categories, products, rooms, statusOf } from '../data/products';
import { useWishlist } from '../store/useWishlist';
import { useUI } from '../store/useUI';
import { money } from '../utils/format';
import ProductCard from '../components/ProductCard';

const materialList = ['Any', ...Array.from(new Set(products.map((p) => p.primaryMaterial)))];
const maxCatalogPrice = Math.max(...products.map((p) => p.basePrice));

export default function ShopPage() {
  const [params, setParams] = useSearchParams();
  const initialCat = params.get('category') || 'All';
  const initialRoom = params.get('room') || 'All';
  const initialSort = params.get('sort') || 'featured';

  const [category, setCategory] = useState(initialCat);
  const [room, setRoom] = useState(initialRoom);
  const [material, setMaterial] = useState('Any');
  const [maxPrice, setMaxPrice] = useState(maxCatalogPrice);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [saleOnly, setSaleOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [sort, setSort] = useState(initialSort);
  const [query, setQuery] = useState('');
  const [cols, setCols] = useState<2 | 3 | 4>(3);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const wishIds = useWishlist((s) => s.ids);
  const { compareIds, setCompareOpen } = useUI();

  const updateCategory = (c: string) => {
    setCategory(c);
    const next = new URLSearchParams(params);
    if (c === 'All') next.delete('category');
    else next.set('category', c);
    setParams(next, { replace: true });
  };

  const list = useMemo(() => {
    const arr = products.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (room !== 'All' && !p.rooms.includes(room as typeof p.rooms[number])) return false;
      if (material !== 'Any' && p.primaryMaterial !== material) return false;
      if (p.basePrice > maxPrice) return false;
      if (availableOnly && statusOf(p) === 'out') return false;
      if (saleOnly && !p.oldPrice) return false;
      if (savedOnly && !wishIds.includes(p.id)) return false;
      const hay = `${p.name} ${p.material} ${p.category} ${p.designer} ${p.collection}`.toLowerCase();
      if (query.trim() && !hay.includes(query.trim().toLowerCase())) return false;
      return true;
    });
    if (sort === 'low') arr.sort((a, b) => a.basePrice - b.basePrice);
    if (sort === 'high') arr.sort((a, b) => b.basePrice - a.basePrice);
    if (sort === 'rating') arr.sort((a, b) => b.rating - a.rating);
    if (sort === 'newest') arr.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    return arr;
  }, [category, room, material, maxPrice, availableOnly, saleOnly, savedOnly, sort, query, wishIds]);

  const activeChips: { label: string; clear: () => void }[] = [];
  if (category !== 'All') activeChips.push({ label: category, clear: () => updateCategory('All') });
  if (room !== 'All') activeChips.push({ label: `${room} room`, clear: () => setRoom('All') });
  if (material !== 'Any') activeChips.push({ label: material, clear: () => setMaterial('Any') });
  if (maxPrice < maxCatalogPrice)
    activeChips.push({ label: `Under ${money(maxPrice)}`, clear: () => setMaxPrice(maxCatalogPrice) });
  if (availableOnly) activeChips.push({ label: 'Available now', clear: () => setAvailableOnly(false) });
  if (saleOnly) activeChips.push({ label: 'On sale', clear: () => setSaleOnly(false) });
  if (savedOnly) activeChips.push({ label: 'Saved only', clear: () => setSavedOnly(false) });
  if (query.trim()) activeChips.push({ label: `“${query.trim()}”`, clear: () => setQuery('') });

  const resetAll = () => {
    updateCategory('All');
    setRoom('All');
    setMaterial('Any');
    setMaxPrice(maxCatalogPrice);
    setAvailableOnly(false);
    setSaleOnly(false);
    setSavedOnly(false);
    setQuery('');
    setSort('featured');
  };

  return (
    <main className="page section shop-page">
      <div className="breadcrumbs">
        <Link to="/">HOME</Link> / COLLECTION
      </div>

      <div className="shop-title">
        <div>
          <span className="eyebrow">THE FORMA COLLECTION · 12 PIECES</span>
          <h1>
            Considered pieces.
            <br />
            <i>Everyday rituals.</i>
          </h1>
        </div>
        <p>
          Explore every piece by room, material, or budget. Select the compare icon on up to three
          silhouettes to inspect dimensions and finishes side by side.
        </p>
      </div>

      {/* Category tabs + tools */}
      <div className="shop-toolbar">
        <div className="category-pills">
          {categories.map((c) => (
            <button
              key={c}
              className={category === c ? 'active' : ''}
              onClick={() => updateCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="shop-controls">
          <label className="shop-search-box">
            <Search size={14} />
            <input
              placeholder="Search pieces or designers..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
            <option value="featured">Sort: Featured</option>
            <option value="newest">Sort: Newest</option>
            <option value="rating">Sort: Highest rated</option>
            <option value="low">Price: Low to high</option>
            <option value="high">Price: High to low</option>
          </select>
          <button
            className={`filter-toggle-btn ${filtersOpen ? 'active' : ''}`}
            onClick={() => setFiltersOpen((v) => !v)}
          >
            <SlidersHorizontal size={14} /> Filters
          </button>
          <div className="grid-density" aria-label="Grid columns">
            <button className={cols === 2 ? 'on' : ''} onClick={() => setCols(2)} title="2 columns">
              <LayoutGrid size={14} />
            </button>
            <button className={cols === 3 ? 'on' : ''} onClick={() => setCols(3)} title="3 columns">
              <Grid size={14} />
            </button>
            <button className={cols === 4 ? 'on' : ''} onClick={() => setCols(4)} title="4 columns">
              4
            </button>
          </div>
        </div>
      </div>

      {/* Expandable facet drawer */}
      {filtersOpen && (
        <div className="facet-panel">
          <div>
            <span className="label">ROOM</span>
            <div className="facet-pills">
              {rooms.map((r) => (
                <button key={r} className={room === r ? 'on' : ''} onClick={() => setRoom(r)}>
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="label">PRIMARY MATERIAL</span>
            <select value={material} onChange={(e) => setMaterial(e.target.value)}>
              {materialList.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </div>

          <div>
            <span className="label">MAX PRICE: {money(maxPrice)}</span>
            <input
              type="range"
              min={18000}
              max={maxCatalogPrice}
              step={2000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
          </div>

          <div className="facet-checks">
            <label className="check-label">
              <input
                type="checkbox"
                checked={availableOnly}
                onChange={(e) => setAvailableOnly(e.target.checked)}
              />
              In stock / Made to order
            </label>
            <label className="check-label">
              <input
                type="checkbox"
                checked={saleOnly}
                onChange={(e) => setSaleOnly(e.target.checked)}
              />
              On sale
            </label>
            <label className="check-label">
              <input
                type="checkbox"
                checked={savedOnly}
                onChange={(e) => setSavedOnly(e.target.checked)}
              />
              Saved ({wishIds.length})
            </label>
          </div>
        </div>
      )}

      {/* Active filter chips + count */}
      <div className="results-bar">
        <div className="active-chips">
          <span className="count-label">{list.length} pieces</span>
          {activeChips.map((chip) => (
            <button key={chip.label} className="filter-chip" onClick={chip.clear}>
              {chip.label} <X size={11} />
            </button>
          ))}
          {activeChips.length > 0 && (
            <button className="clear-link" onClick={resetAll}>
              Clear all
            </button>
          )}
        </div>
        {compareIds.length >= 2 && (
          <button className="text-link-btn" onClick={() => setCompareOpen(true)}>
            <ArrowLeftRight size={13} /> COMPARE ({compareIds.length})
          </button>
        )}
      </div>

      {list.length ? (
        <div className={`product-grid cols-${cols}`}>
          {list.map((p) => (
            <ProductCard key={p.id} p={p} showCompare />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No pieces match these filters.</h3>
          <p>Try widening your budget range or clearing a material filter.</p>
          <button className="button dark" onClick={resetAll}>
            RESET ALL FILTERS
          </button>
        </div>
      )}
    </main>
  );
}
