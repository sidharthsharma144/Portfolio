import { useEffect, useState } from 'react';

const FURNITURE_CATALOG = [
  {
    id: 'soren-chair',
    room: 'LIVING',
    name: 'Soren Lounge Chair',
    price: 1280,
    dimensions: '78 × 82 × 76 cm',
    material: 'Aniline Cognac Leather & Walnut',
    image: '/images/woodcraft-chair.jpg',
    notes: 'Hand-stitched full-grain upholstery suspended in a sculpted American walnut cradle.',
  },
  {
    id: 'kyoto-credenza',
    room: 'LIVING',
    name: 'Kyoto Slatted Credenza',
    price: 2450,
    dimensions: '180 × 45 × 72 cm',
    material: 'Solid Smoked Oak & Brass',
    image: '/images/wc-credenza.jpg',
    notes: 'Acoustic fluted sliding doors on concealed soft-close tracks with solid brushed brass legs.',
  },
  {
    id: 'nordic-table',
    room: 'DINING',
    name: 'Nordic Joinery Dining Table',
    price: 3100,
    dimensions: '220 × 95 × 75 cm',
    material: 'Kiln-Dried White Ash',
    image: '/images/wc-table.jpg',
    notes: 'Exposed mortise-and-tenon architectural joinery seating eight comfortably.',
  },
  {
    id: 'aurelia-lamp',
    room: 'LIGHTING',
    name: 'Aurelia Studio Floor Lamp',
    price: 490,
    dimensions: '38 × 38 × 148 cm',
    material: 'Brushed Bronze & Linen Shade',
    image: '/images/wc-lamp.jpg',
    notes: 'Warm diffused Belgian linen cylinder anchored by a weighted lathe-turned bronze base.',
  },
];

const UPHOLSTERIES = [
  { key: 'cognac', name: 'Cognac Tan Leather', code: '#9c5a34', lead: '3–4 Weeks', delta: 0 },
  { key: 'espresso', name: 'Espresso Waxed Hide', code: '#422c20', lead: '4 Weeks', delta: 110 },
  { key: 'oat', name: 'Warm Oat Bouclé', code: '#ded7c8', lead: '2–3 Weeks', delta: -90 },
];

const TIMBERS = [
  { key: 'walnut', name: 'American Walnut', swatch: '#5e3c28', delta: 0 },
  { key: 'oak', name: 'Smoked Oak', swatch: '#24211f', delta: 90 },
  { key: 'ash', name: 'Natural White Ash', swatch: '#d6c29e', delta: 60 },
];

export default function WoodcraftSite({ project }) {
  const [roomFilter, setRoomFilter] = useState('ALL');
  const [savedIds, setSavedIds] = useState(['soren-chair']);
  const [savedOpen, setSavedOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [orderRef, setOrderRef] = useState(null);
  const [selectedFabric, setSelectedFabric] = useState(0);
  const [selectedTimber, setSelectedTimber] = useState(0);
  const [inspectItem, setInspectItem] = useState(null);
  const [visitEmail, setVisitEmail] = useState('');
  const [visitBooked, setVisitBooked] = useState(false);
  const [visitRef, setVisitRef] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (inspectItem || savedOpen || cartOpen) {
        e.stopImmediatePropagation();
        setInspectItem(null);
        setSavedOpen(false);
        setCartOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [inspectItem, savedOpen, cartOpen]);

  const removeCartItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const activeFabric = UPHOLSTERIES[selectedFabric];
  const activeTimber = TIMBERS[selectedTimber];
  const customChairImage = `/images/woodcraft/soren-${activeFabric.key}-${activeTimber.key}.jpg`;
  const customChairPrice = 1280 + activeFabric.delta + activeTimber.delta;

  const visibleItems =
    roomFilter === 'ALL'
      ? FURNITURE_CATALOG
      : FURNITURE_CATALOG.filter((item) => item.room === roomFilter);

  const savedProducts = FURNITURE_CATALOG.filter((item) => savedIds.includes(item.id));

  const toggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addItem = (name, price, note, image) => {
    setCheckoutSuccess(false);
    setCart((prev) => {
      const existing = prev.find((c) => c.name === name && c.note === note);
      if (existing) {
        return prev.map((c) =>
          c.id === existing.id ? { ...c, qty: c.qty + 1 } : c
        );
      }
      return [...prev, { id: `${name}-${Date.now()}`, name, price, note, image, qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateCartQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  const totalAmount = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#f4f1ea] text-[#191815]">
      {/* Warm Architectural Header */}
      <header className="sticky top-10 z-30 bg-[#f4f1ea]/95 backdrop-blur-md border-b border-[#dfd9cd]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => scrollTo('wc-hero')}
            className="text-sm font-bold uppercase tracking-[0.24em] text-[#191815] hover:text-[#8b5a3c] transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#191815]"
          >
            WOODCRAFT
          </button>

          <nav className="hidden md:flex items-center gap-7 text-[11px] uppercase tracking-[0.16em] text-[#6a6357]">
            <button
              type="button"
              onClick={() => scrollTo('wc-collection')}
              className="hover:text-[#191815] transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#191815] px-1 py-0.5"
            >
              COLLECTION
            </button>
            <button
              type="button"
              onClick={() => scrollTo('wc-custom')}
              className="hover:text-[#191815] transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#191815] px-1 py-0.5"
            >
              CUSTOMIZE
            </button>
            <button
              type="button"
              onClick={() => scrollTo('wc-studio')}
              className="hover:text-[#191815] transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#191815] px-1 py-0.5"
            >
              STUDIO VISIT
            </button>
          </nav>

          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.14em]">
            <button
              type="button"
              onClick={() => setSavedOpen(true)}
              className="px-3 py-2 border border-[#d4ccbe] hover:border-[#191815] text-[#5e584e] hover:text-[#191815] transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#191815]"
            >
              SAVED ({savedIds.length})
            </button>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="px-4 py-2 bg-[#191815] hover:bg-[#8b5a3c] text-[#f4f1ea] font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#8b5a3c]"
            >
              CART ({totalQty})
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Hero */}
      <section id="wc-hero" className="scroll-mt-28 border-b border-[#dfd9cd]">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8b5a3c] mb-3">
              ARCHITECTURAL JOINERY
            </p>
            <h1 className="text-4xl sm:text-5xl font-medium leading-[1.06] tracking-[-0.02em] text-[#191815]">
              Timeless
              <br />
              Crafted
              <br />
              Furniture
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-[#5e584e] max-w-md">
              Heirloom seating and solid hardwood pieces crafted in small batches, paired with effortless custom material previews.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => scrollTo('wc-collection')}
                className="px-6 py-3 bg-[#191815] hover:bg-[#8b5a3c] hover:-translate-y-0.5 text-[#f4f1ea] text-xs uppercase tracking-[0.16em] transition-all cursor-pointer"
              >
                EXPLORE COLLECTION
              </button>
              <button
                type="button"
                onClick={() => scrollTo('wc-custom')}
                className="px-6 py-3 border border-[#c9c0b1] hover:border-[#191815] hover:-translate-y-0.5 text-[#191815] text-xs uppercase tracking-[0.16em] transition-all cursor-pointer"
              >
                SWATCH STUDIO
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[16/10] overflow-hidden border border-[#dcd4c6] bg-[#ebe7e0] group">
              <img
                src={project.image}
                alt="Woodcraft Mid-Century Lounge Armchair"
                className="w-full h-full object-cover object-right transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Grid with Product Images */}
      <section id="wc-collection" className="scroll-mt-28 max-w-6xl mx-auto px-6 py-16 border-b border-[#dfd9cd]">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h2 className="text-2xl font-medium tracking-[-0.01em] text-[#191815]">
            CURATED COLLECTION
          </h2>
          <div className="flex flex-wrap gap-2">
            {['ALL', 'LIVING', 'DINING', 'LIGHTING'].map((room) => (
              <button
                key={room}
                type="button"
                onClick={() => setRoomFilter(room)}
                className={`px-3.5 py-1.5 text-[10px] uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                  roomFilter === room
                    ? 'border-[#191815] bg-[#191815] text-[#f4f1ea]'
                    : 'border-[#d4ccbe] text-[#5e584e] hover:border-[#191815] hover:text-[#191815]'
                }`}
              >
                {room}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleItems.map((item) => {
            const isSaved = savedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="group bg-[#ebe7df] border border-[#dcd4c6] hover:border-[#191815] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div>
                  {/* Product Studio Image */}
                  <div
                    onClick={() => setInspectItem(item)}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#e4dfd5] border-b border-[#dcd4c6] cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-[#f4f1ea]/90 text-[9px] uppercase tracking-[0.14em] text-[#191815] opacity-0 group-hover:opacity-100 transition-opacity">
                      QUICK VIEW
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#8b5a3c] mb-2">
                      <span>{item.room}</span>
                      <button
                        type="button"
                        onClick={() => toggleSave(item.id)}
                        title={isSaved ? 'Remove from saved' : 'Save piece'}
                        className="text-base leading-none text-[#191815] hover:scale-110 transition-transform cursor-pointer"
                      >
                        {isSaved ? '★' : '☆'}
                      </button>
                    </div>
                    <h3
                      onClick={() => setInspectItem(item)}
                      className="text-base font-medium text-[#191815] hover:text-[#8b5a3c] transition-colors cursor-pointer"
                    >
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#655e53] mt-1">{item.material}</p>
                    <p className="text-[11px] text-[#847c70] mt-2.5">{item.dimensions}</p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-4 border-t border-[#d8d0c2] flex items-center justify-between">
                  <span className="text-base font-semibold text-[#191815]">
                    ${item.price.toLocaleString()}
                  </span>
                  <button
                    type="button"
                    onClick={() => addItem(item.name, item.price, item.material, item.image)}
                    className="px-3.5 py-1.5 bg-[#191815] hover:bg-[#8b5a3c] text-[#f4f1ea] text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer"
                  >
                    ADD TO CART
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Swatch Customizer */}
      <section id="wc-custom" className="scroll-mt-28 max-w-6xl mx-auto px-6 py-16 border-b border-[#dfd9cd]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#ebe7df] border border-[#dcd4c6] p-8">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#8b5a3c]">BESPOKE STUDIO</p>
            <h2 className="text-2xl font-medium text-[#191815]">
              TAILOR YOUR SOREN LOUNGE CHAIR
            </h2>
            <p className="text-xs leading-relaxed text-[#5c564c]">
              Preview natural leather and woven wool finishes. Every order is validated via automated schema &amp; cross-browser QA checks before workshop scheduling.
            </p>
            <div className="space-y-2 pt-2">
              {UPHOLSTERIES.map((u, idx) => (
                <button
                  key={u.name}
                  type="button"
                  onClick={() => setSelectedFabric(idx)}
                  className={`w-full flex items-center justify-between px-4 py-3 border text-xs transition-colors cursor-pointer ${
                    selectedFabric === idx
                      ? 'border-[#191815] bg-[#f4f1ea]'
                      : 'border-[#d4ccbe] bg-transparent hover:border-[#8b5a3c]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className="w-4 h-4 rounded-full border border-black/20"
                      style={{ backgroundColor: u.code }}
                    />
                    <span className="font-medium">{u.name}</span>
                  </span>
                  <span className="flex items-center gap-3 text-[#726a5e]">
                    {u.delta !== 0 && (
                      <span className="text-[11px] font-medium text-[#8b5a3c]">
                        {u.delta > 0 ? `+$${u.delta}` : `-$${Math.abs(u.delta)}`}
                      </span>
                    )}
                    <span>Lead: {u.lead}</span>
                  </span>
                </button>
              ))}
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.14em] text-[#6d665a] mb-2 pt-2">
                TIMBER BASE FINISH
              </p>
              <div className="flex flex-wrap gap-2">
                {TIMBERS.map((t, idx) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setSelectedTimber(idx)}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 text-[11px] border transition-colors cursor-pointer ${
                      selectedTimber === idx
                        ? 'border-[#191815] bg-[#191815] text-[#f4f1ea]'
                        : 'border-[#cfc6b7] text-[#5e584e] hover:border-[#191815]'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-black/20 shrink-0"
                      style={{ backgroundColor: t.swatch }}
                    />
                    <span>{t.name}</span>
                    {t.delta > 0 && (
                      <span className="opacity-75 text-[10px]">+${t.delta}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between bg-[#f4f1ea] border border-[#d9d1c3] overflow-hidden">
            <div className="relative aspect-[16/9] w-full bg-[#e6e1d7] border-b border-[#d9d1c3] overflow-hidden">
              <img
                key={customChairImage}
                src={customChairImage}
                alt={`Soren Lounge Chair in ${activeFabric.name} with ${activeTimber.name} legs`}
                className="w-full h-full object-cover object-right transition-opacity duration-300"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#191815]/80 text-[#f4f1ea] text-[9px] uppercase tracking-[0.14em] backdrop-blur-xs">
                {activeFabric.name} · {activeTimber.name}
              </span>
            </div>

            <div className="p-6">
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#8b5a3c]">
                SELECTED SPECIFICATION
              </p>
              <h3 className="text-xl font-medium mt-2">
                Soren Lounge Chair — {activeFabric.name}
              </h3>
              <p className="text-xs text-[#645d52] mt-2">
                Dimensions: 78 × 82 × 76 cm · {activeTimber.name} base · Lead time{' '}
                {activeFabric.lead}
              </p>
              <div className="mt-6 pt-4 border-t border-[#e2dacb] flex items-center justify-between">
                <span className="text-2xl font-medium tabular-nums">
                  ${customChairPrice.toLocaleString()}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    addItem(
                      'Soren Lounge Chair (Custom)',
                      customChairPrice,
                      `${activeFabric.name} · ${activeTimber.name}`,
                      customChairImage
                    )
                  }
                  className="px-5 py-2.5 bg-[#191815] hover:bg-[#8b5a3c] text-[#f4f1ea] text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  ORDER CUSTOM PIECE
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Visit Booking */}
      <section id="wc-studio" className="scroll-mt-28 max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="max-w-md">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#8b5a3c]">PRIVATE SHOWROOM</p>
          <h2 className="text-2xl font-medium mt-1">BOOK A MATERIAL CONSULTATION</h2>
          <p className="text-xs text-[#5e584e] mt-2">
            Engineered by Sidharth Sharma · Cross-browser verified with Selenium WebDriver.
          </p>
        </div>

        {visitBooked ? (
          <div className="border border-[#191815] bg-[#ebe7df] px-6 py-4 text-xs uppercase tracking-[0.12em]">
            CONSULTATION SCHEDULED{visitRef ? ` (${visitRef})` : ''} FOR {visitEmail || 'YOU'} · SWATCH PACK RESERVED ✓
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setVisitRef(`WC-${Math.floor(2100 + Math.random() * 7800)}`);
              setVisitBooked(true);
            }}
            className="flex flex-wrap gap-2 w-full md:w-auto"
          >
            <input
              type="email"
              required
              value={visitEmail}
              onChange={(e) => setVisitEmail(e.target.value)}
              placeholder="architect@studio.com"
              className="bg-white border border-[#cfc6b7] px-4 py-2.5 text-xs outline-none focus:border-[#191815]"
            />
            <button
              type="submit"
              className="px-5 py-2.5 bg-[#191815] hover:bg-[#8b5a3c] text-[#f4f1ea] text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              BOOK APPOINTMENT
            </button>
          </form>
        )}
      </section>

      {/* Quick View Modal */}
      {inspectItem && (
        <div
          className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setInspectItem(null)}
        >
          <div
            className="w-full max-w-xl bg-[#f4f1ea] text-[#191815] border border-[#cfc6b7] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/10] w-full bg-[#e6e1d7] overflow-hidden">
              <img
                src={inspectItem.image}
                alt={inspectItem.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#8b5a3c]">
                  {inspectItem.room} · {inspectItem.dimensions}
                </span>
                <button
                  type="button"
                  onClick={() => setInspectItem(null)}
                  className="text-xs uppercase tracking-[0.14em] text-[#5e584e] hover:text-[#191815] cursor-pointer"
                >
                  CLOSE
                </button>
              </div>
              <h3 className="text-2xl font-medium">{inspectItem.name}</h3>
              <p className="text-xs text-[#5c564c] leading-relaxed">{inspectItem.notes}</p>
              <div className="pt-4 border-t border-[#dfd8c9] flex items-center justify-between">
                <span className="text-xl font-semibold">${inspectItem.price.toLocaleString()}</span>
                <button
                  type="button"
                  onClick={() => {
                    addItem(inspectItem.name, inspectItem.price, inspectItem.material, inspectItem.image);
                    setInspectItem(null);
                  }}
                  className="px-5 py-2.5 bg-[#191815] hover:bg-[#8b5a3c] text-[#f4f1ea] text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  ADD TO CART
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Saved Wishlist Drawer */}
      {savedOpen && (
        <div
          className="fixed inset-0 z-[70] bg-black/60 flex justify-end"
          onClick={() => setSavedOpen(false)}
        >
          <div
            className="w-full max-w-md bg-[#f4f1ea] text-[#191815] border-l border-[#d6cebf] p-6 flex flex-col justify-between h-full overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#dfd8c9] pb-4 mb-5">
                <h3 className="text-xs font-bold uppercase tracking-[0.18em]">
                  SAVED PIECES ({savedProducts.length})
                </h3>
                <button
                  type="button"
                  onClick={() => setSavedOpen(false)}
                  className="text-xs uppercase tracking-[0.14em] cursor-pointer"
                >
                  CLOSE
                </button>
              </div>
              {savedProducts.length === 0 ? (
                <p className="text-xs text-[#70695d]">No saved pieces yet. Click ☆ on any product card.</p>
              ) : (
                <div className="space-y-3">
                  {savedProducts.map((item) => (
                    <div
                      key={item.id}
                      className="border border-[#d8d0c1] bg-[#ebe7df] p-3 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-11 object-cover border border-[#d0c7b7] shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold truncate">{item.name}</p>
                          <p className="text-[11px] text-[#6d665a]">${item.price.toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            addItem(item.name, item.price, item.material, item.image);
                            setSavedOpen(false);
                          }}
                          className="px-2.5 py-1 bg-[#191815] text-[#f4f1ea] text-[9px] uppercase tracking-[0.12em] cursor-pointer"
                        >
                          MOVE TO CART
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleSave(item.id)}
                          className="text-xs text-[#70695d] hover:text-[#191815] cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Woodcraft Cart Drawer */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-[70] bg-black/60 flex justify-end"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="w-full max-w-md bg-[#f4f1ea] text-[#191815] border-l border-[#d6cebf] p-6 flex flex-col justify-between h-full overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#dfd8c9] pb-4 mb-5">
                <h3 className="text-xs font-bold uppercase tracking-[0.18em]">
                  STUDIO CART ({totalQty})
                </h3>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="text-xs uppercase tracking-[0.14em] cursor-pointer"
                >
                  CLOSE
                </button>
              </div>
              {checkoutSuccess ? (
                <div className="border border-[#191815] bg-[#ebe7df] p-5 text-xs space-y-2">
                  <p className="font-bold uppercase tracking-[0.14em]">
                    ORDER SUBMITTED{orderRef ? ` · ${orderRef}` : ''} ✓
                  </p>
                  <p className="text-[#5e584e]">
                    Our studio team has reserved your Woodcraft timber allocation and sent confirmation.
                  </p>
                </div>
              ) : cart.length === 0 ? (
                <p className="text-xs text-[#70695d]">Your Woodcraft cart is empty.</p>
              ) : (
                <div className="space-y-3">
                  {cart.map((c) => (
                    <div
                      key={c.id}
                      className="border border-[#d8d0c1] bg-[#ebe7df] p-3 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {c.image && (
                          <img
                            src={c.image}
                            alt={c.name}
                            className="w-14 h-10 object-cover border border-[#d0c7b7] shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="text-xs font-semibold truncate">{c.name}</p>
                          <p className="text-[11px] text-[#6d665a] truncate">{c.note}</p>
                          <p className="text-xs font-medium mt-0.5">
                            ${(c.price * c.qty).toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => updateCartQty(c.id, -1)}
                          className="w-6 h-6 border border-[#bfb7a8] hover:border-[#191815] text-xs cursor-pointer"
                        >
                          -
                        </button>
                        <span className="text-xs w-4 text-center">{c.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(c.id, 1)}
                          className="w-6 h-6 border border-[#bfb7a8] hover:border-[#191815] text-xs cursor-pointer"
                        >
                          +
                        </button>
                        <button
                          type="button"
                          onClick={() => removeCartItem(c.id)}
                          aria-label={`Remove ${c.name} from cart`}
                          title="Remove item"
                          className="ml-1 text-xs text-[#70695d] hover:text-[#191815] cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {cart.length > 0 && !checkoutSuccess && (
              <div className="border-t border-[#dfd8c9] pt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.14em] text-[#6d665a]">SUBTOTAL</span>
                  <span className="text-xl font-semibold">${totalAmount.toLocaleString()}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setOrderRef(`WCR-${Math.floor(4100 + Math.random() * 5800)}`);
                    setCheckoutSuccess(true);
                    setCart([]);
                  }}
                  className="w-full py-3 bg-[#191815] hover:bg-[#8b5a3c] text-[#f4f1ea] text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  PLACE STUDIO ORDER
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
