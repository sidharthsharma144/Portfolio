import { useEffect, useState } from 'react';

const EDITORIAL_SERIF = {
  fontFamily: 'var(--font-serif-editorial, "Playfair Display", Georgia, serif)',
};

const HERO_SLIDES = [
  {
    num: '01',
    eyebrow: 'TIMELESS LIVING',
    titleTop: 'Elevate Your',
    titleAccent: 'Space',
    subtitle: 'Curated home decor for a more beautiful everyday.',
    cta: 'Shop the Collection',
    targetCategory: 'ALL',
    image: '/images/kinfolk/hero-still-life.jpg',
    imageAlt: 'Smoked glass vase with crimson blossoms, ribbed burgundy bowl, and sculptural ceramic loop on marble shelf',
  },
  {
    num: '02',
    eyebrow: 'ARTISAN VESSELS',
    titleTop: 'Sculpted Earth &',
    titleAccent: 'Glaze',
    subtitle: 'Kiln-fired oxblood stoneware and tinted glass shapes made for morning light.',
    cta: 'Explore Vases',
    targetCategory: 'Vases',
    image: '/images/kinfolk/cat-vases.jpg',
    imageAlt: 'Cream ceramic bud vase beside glossy burgundy ceramic vase holding cherry blossoms',
  },
  {
    num: '03',
    eyebrow: 'TACTILE WARMTH',
    titleTop: 'Layered Merino &',
    titleAccent: 'Linen',
    subtitle: 'Stonewashed cushions and fringed wool throws tailored in dusty slate and wine.',
    cta: 'Browse Textiles',
    targetCategory: 'Textiles',
    image: '/images/kinfolk/cat-textiles.jpg',
    imageAlt: 'Folded slate-blue fringed wool throw blanket draped on stacked burgundy merino throws',
  },
];

const CATEGORIES = [
  {
    name: 'Vases',
    image: '/images/kinfolk/cat-vases.jpg',
    blurb: 'Hand-thrown stoneware & smoked blown glass',
  },
  {
    name: 'Textiles',
    image: '/images/kinfolk/cat-textiles.jpg',
    blurb: 'Fringed merino throws & stonewashed linen',
  },
  {
    name: 'Candles',
    image: '/images/kinfolk/cat-candles.jpg',
    blurb: 'Brushed antique brass holders & beeswax tapers',
  },
  {
    name: 'Decor Accents',
    image: '/images/kinfolk/cat-accents.jpg',
    blurb: 'Travertine plinths & ceramic tabletop sculptures',
  },
];

const PRODUCTS = [
  {
    id: 'ribbed-vase',
    name: 'Ribbed Ceramic Vase',
    category: 'Vases',
    price: 49,
    featuredRight: true,
    dimensions: '24 × 13 cm',
    material: 'Kiln-Fired Glazed Stoneware',
    finishes: ['Oxblood Burgundy', 'Chalk Stone', 'Dusky Slate'],
    image: '/images/kinfolk/prod-ribbed-vase.jpg',
    description:
      'Wheel-thrown stoneware vessel fluted by hand before receiving a deep multi-layered oxblood glaze that catches afternoon light.',
  },
  {
    id: 'textured-cushion',
    name: 'Textured Cushion',
    category: 'Textiles',
    price: 39,
    featuredRight: true,
    dimensions: '45 × 45 cm',
    material: 'Heavyweight Belgian Stonewashed Linen',
    finishes: ['Slate Denim', 'Burgundy Wine', 'Oatmeal Melange'],
    image: '/images/kinfolk/prod-cushion.jpg',
    description:
      'Tactile enzyme-washed pure flax cover with tailored french-piped seams and a plush ethically sourced feather insert.',
  },
  {
    id: 'duo-blossom-vases',
    name: 'Blossom Stoneware Pair',
    category: 'Vases',
    price: 68,
    dimensions: '14 cm & 26 cm Set',
    material: 'Matte Sand & High-Gloss Claret Ceramic',
    finishes: ['Claret & Cream Duo', 'Espresso & Chalk'],
    image: '/images/kinfolk/cat-vases.jpg',
    description:
      'Paired sculptural vessels balancing unglazed speckled stoneware warmth against rich wine-glazed reflectivity.',
  },
  {
    id: 'fluted-crimson-bowl',
    name: 'Fluted Crimson Bowl',
    category: 'Decor Accents',
    price: 44,
    dimensions: '22 × 11 cm',
    material: 'Hand-Carved Oxblood Ceramic',
    finishes: ['Deep Oxblood', 'Muted Plum'],
    image: '/images/kinfolk/prod-crimson-bowl.jpg',
    description:
      'Wide centerpiece catchall vessel with vertical fluted ribs, sized for console tables, fruit displays, or sculptural styling.',
  },
  {
    id: 'merino-fringe-throw',
    name: 'Fringed Merino Throw',
    category: 'Textiles',
    price: 78,
    dimensions: '140 × 195 cm',
    material: '100% Combed Fine Merino Wool',
    finishes: ['Slate Blue', 'Deep Claret', 'Storm Charcoal'],
    image: '/images/kinfolk/cat-textiles.jpg',
    description:
      'Loom-woven midweight wool throw finished with twisted eyelash fringe for effortless texture across reading nooks and bedding.',
  },
  {
    id: 'brass-taper-pair',
    name: 'Hourglass Brass Tapers',
    category: 'Candles',
    price: 34,
    dimensions: '18 cm Holders + 25 cm Candles',
    material: 'Solid Brushed Brass & Pure Beeswax',
    finishes: ['Antique Brushed Brass', 'Warm Bronze'],
    image: '/images/kinfolk/cat-candles.jpg',
    description:
      'Weighted turned-brass candlestick silhouettes paired with slow-burning dripless ivory beeswax taper candles.',
  },
  {
    id: 'travertine-ring-sculpture',
    name: 'Travertine Ring Totem',
    category: 'Decor Accents',
    price: 64,
    dimensions: '29 × 16 cm',
    material: 'Honed Roman Travertine & Sand Bisque',
    finishes: ['Warm Travertine', 'Limestone Cream'],
    image: '/images/kinfolk/cat-accents.jpg',
    description:
      'Architectural oval ring form elevated on a solid mineral travertine cube to anchor bookshelves and entry ledges.',
  },
  {
    id: 'twisted-knot-accent',
    name: 'Twisted Knot Object',
    category: 'Decor Accents',
    price: 52,
    dimensions: '18 × 14 cm',
    material: 'Matte Raw Ivory Bisque Ceramic',
    finishes: ['Raw Ivory', 'Soft Putty'],
    image: '/images/kinfolk/prod-knot-sculpture.jpg',
    description:
      'Continuous loop ceramic sculpture finished with an organic plaster-matte surface—ideal atop coffee table books or mantels.',
  },
];

const INFO_PANELS = {
  'Our Story': {
    title: 'Our Story',
    subtitle: 'QUIET OBJECTS FOR THOUGHTFUL INTERIORS',
    body: 'Kinfolk Home Decor started with a simple conviction: everyday tabletop objects—a vessel for seasonal stems, a heavy linen cushion, a turned brass candlestick—should bring stillness without visual noise. Every release is crafted in small kiln and textile batches across coastal European and Indian workshops.',
  },
  Sustainability: {
    title: 'Sustainability & Craft',
    subtitle: 'LEAD-FREE GLAZES · OEKO-TEX® LINEN · ZERO PLASTIC PACKAGING',
    body: 'All Kinfolk ceramics are fired using water-recycled mineral clay and non-toxic glazes. Our cushions and merino throws are certified free of harsh dyes and ship exclusively in recycled molded pulp and FSC cardstock.',
  },
  Journal: {
    title: 'The Kinfolk Journal',
    subtitle: 'NOTES ON PALETTE, LIGHT & MATERIALITY',
    body: 'Issue 14 explores why cool slate-blue walls soften deep oxblood burgundy accents: natural daylight cools the mineral grey while letting hand-glazed stoneware and unvarnished brass carry warmth across the room.',
  },
  FAQs: {
    title: 'Frequently Asked Questions',
    subtitle: 'ORDERS, CARE & CAREFULLY PACKED DISPATCH',
    body: 'Ceramics wipe clean with a damp microfiber cloth. Stonewashed linen cushions include hidden zippers and wash cold on gentle cycles. Fragile pieces are double-boxed with biodegradable molded fiber cradles.',
  },
  Shipping: {
    title: 'Shipping & Delivery',
    subtitle: 'COMPLIMENTARY INSURED SHIPPING ON ORDERS OVER $120',
    body: 'Orders dispatch within 24–48 business hours with full transit insurance. Standard insured courier delivery takes 3–5 business days, with zero-cost breakage replacement if anything arrives imperfect.',
  },
  Returns: {
    title: '30-Day Home Trial & Returns',
    subtitle: 'EFFORTLESS EXCHANGES & PREPAID RETURN LABELS',
    body: 'Style pieces in your own daylight for 30 days. Unused objects in original molded packaging qualify for instant store credit or full refund with a complimentary pickup label.',
  },
  'Track Order': {
    title: 'Track Your Order',
    subtitle: 'ENTER YOUR KINFOLK REFERENCE BELOW',
    isTracker: true,
    body: 'Live courier milestone tracking is available for all dispatched orders.',
  },
  Contact: {
    title: 'Studio Concierge & Styling',
    subtitle: 'CURATED ADVICE · TRADE INQUIRIES · GIFTING',
    body: 'Need palette pairing advice for a bookshelf, entryway console, or dining table? Reach out anytime via Sidharth’s Contact section in the main portfolio or open the quick inquiry brief from the top bar.',
  },
  'Privacy Policy': {
    title: 'Privacy Policy',
    subtitle: 'DEMONSTRATION STOREFRONT DATA NOTICE',
    body: 'This interactive Kinfolk Home Decor storefront runs locally in your portfolio preview. Cart selections, wishlist hearts, promo codes, and newsletter signups stay privately in browser memory.',
  },
  'Terms of Service': {
    title: 'Terms of Service',
    subtitle: 'INTERACTIVE PORTFOLIO SHOWCASE',
    body: 'Built and automated by Sidharth Sharma to demonstrate high-craft e-commerce architecture, state integrity, and Playwright checkout validation.',
  },
};

function KinfolkIcon({ name, className = 'w-4 h-4' }) {
  switch (name) {
    case 'search':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M16.2 16.2L20.5 20.5" strokeLinecap="round" />
        </svg>
      );
    case 'heart':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <path d="M12 20.2s-7-4.5-9.2-8.7C1.1 8.2 3 4.8 6.6 4.5c2-.2 3.8.9 5.4 2.7 1.6-1.8 3.4-2.9 5.4-2.7 3.6.3 5.5 3.7 3.8 7-2.2 4.2-9.2 8.7-9.2 8.7Z" strokeLinejoin="round" />
        </svg>
      );
    case 'bag':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
          <path d="M6.5 8.5h11l1 11.5h-13l1-11.5Z" strokeLinejoin="round" />
          <path d="M9 8.5V6.8a3 3 0 0 1 6 0v1.7" />
        </svg>
      );
    case 'arrow-right':
      return (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
          <path d="M4 10h12" strokeLinecap="round" />
          <path d="M11.5 5.5L16 10l-4.5 4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'arrow-left':
      return (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
          <path d="M16 10H4" strokeLinecap="round" />
          <path d="M8.5 5.5L4 10l4.5 4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'chevron-down':
      return (
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
          <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return null;
  }
}

export default function KinfolkSite() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [sortOrder, setSortOrder] = useState('featured');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlist, setWishlist] = useState(['travertine-ring-sculpture']);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [bag, setBag] = useState([
    {
      key: 'ribbed-vase-Oxblood Burgundy',
      id: 'ribbed-vase',
      name: 'Ribbed Ceramic Vase',
      finish: 'Oxblood Burgundy',
      price: 49,
      qty: 1,
      image: '/images/kinfolk/prod-ribbed-vase.jpg',
    },
    {
      key: 'textured-cushion-Slate Denim',
      id: 'textured-cushion',
      name: 'Textured Cushion',
      finish: 'Slate Denim',
      price: 39,
      qty: 1,
      image: '/images/kinfolk/prod-cushion.jpg',
    },
  ]);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [quickViewFinish, setQuickViewFinish] = useState('');
  const [quickViewQty, setQuickViewQty] = useState(1);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderRef, setOrderRef] = useState('KF-2025-8492');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSaved, setNewsletterSaved] = useState(false);
  const [footerEmail, setFooterEmail] = useState('');
  const [footerSaved, setFooterSaved] = useState(false);
  const [infoModalKey, setInfoModalKey] = useState(null);
  const [orderRefInput, setOrderRefInput] = useState('KF-2025-8492');
  const [trackingShown, setTrackingShown] = useState(false);
  const [trackingResult, setTrackingResult] = useState(null);
  const [toastMsg, setToastMsg] = useState(null);

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(null), 2200);
    return () => clearTimeout(t);
  }, [toastMsg]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (quickViewProduct || wishlistOpen || bagOpen || infoModalKey || shopDropdownOpen) {
        e.stopImmediatePropagation();
        setQuickViewProduct(null);
        setWishlistOpen(false);
        setBagOpen(false);
        setInfoModalKey(null);
        setShopDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [quickViewProduct, wishlistOpen, bagOpen, infoModalKey, shopDropdownOpen]);

  const activeSlide = HERO_SLIDES[slideIdx];
  const featuredRightProducts = PRODUCTS.filter((p) => p.featuredRight);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const catalogProducts = PRODUCTS.filter((p) => {
    const matchesCat = activeCategory === 'ALL' || p.category === activeCategory;
    const matchesQuery =
      !normalizedQuery ||
      p.name.toLowerCase().includes(normalizedQuery) ||
      p.category.toLowerCase().includes(normalizedQuery) ||
      p.material.toLowerCase().includes(normalizedQuery);
    return matchesCat && matchesQuery;
  }).sort((a, b) => {
    if (sortOrder === 'price-asc') return a.price - b.price;
    if (sortOrder === 'price-desc') return b.price - a.price;
    return 0;
  });

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const selectCategoryAndScroll = (category) => {
    setActiveCategory(category);
    setShopDropdownOpen(false);
    scrollTo('kinfolk-catalog');
  };

  const toggleWishlist = (productId) => {
    const exists = wishlist.includes(productId);
    setWishlist((prev) =>
      exists ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
    setToastMsg(exists ? 'Removed from saved pieces' : 'Saved to wishlist');
  };

  const openQuickView = (product) => {
    setQuickViewProduct(product);
    setQuickViewFinish(product.finishes[0]);
    setQuickViewQty(1);
  };

  const addToBag = (product, finishName, qty = 1) => {
    const finish = finishName || product.finishes[0];
    const key = `${product.id}-${finish}`;
    setOrderConfirmed(false);
    setBag((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          name: product.name,
          finish,
          price: product.price,
          qty,
          image: product.image,
        },
      ];
    });
    setToastMsg(`Added ${product.name} to bag`);
  };

  const updateQty = (key, delta) => {
    setBag((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromBag = (key) => {
    setBag((prev) => prev.filter((item) => item.key !== key));
  };

  const bagCount = bag.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = promoApplied ? +(subtotal * 0.15).toFixed(2) : 0;
  const total = Math.max(0, +(subtotal - discount).toFixed(2));
  const freeShippingRemaining = Math.max(0, 120 - total);
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div
      className="min-h-screen text-[#17212c] selection:bg-[#64121b] selection:text-white"
      style={{
        background:
          'linear-gradient(180deg, #aabccf 0%, #9db1c5 38%, #93a9be 72%, #8aa0b5 100%)',
      }}
    >
      {/* Floating Store Toast */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-[80] rounded-full bg-[#243444] text-white px-4 py-2 text-xs tracking-wide shadow-xl border border-white/15">
          {toastMsg}
        </div>
      )}

      {/* Storefront Sticky Navbar */}
      <header className="sticky top-10 z-30 bg-[#a9bbcd]/90 backdrop-blur-md border-b border-white/25">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => scrollTo('kinfolk-hero')}
            className="text-left leading-none cursor-pointer group focus:outline-none"
          >
            <span
              className="block text-xl sm:text-2xl tracking-[0.18em] text-[#17212c] group-hover:text-[#64121b] transition-colors"
              style={EDITORIAL_SERIF}
            >
              KINFOLK
            </span>
            <span className="block text-[8.5px] tracking-[0.26em] uppercase text-[#415366] mt-0.5">
              HOME DECOR
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#2c3b4b]">
            <button
              type="button"
              onClick={() => scrollTo('kinfolk-hero')}
              className="border-b-2 border-[#64121b] text-[#17212c] pb-0.5 cursor-pointer"
            >
              Home
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setShopDropdownOpen((v) => !v)}
                className="inline-flex items-center gap-1 hover:text-[#64121b] transition-colors cursor-pointer"
              >
                <span>Shop</span>
                <KinfolkIcon name="chevron-down" className="w-3.5 h-3.5" />
              </button>

              {shopDropdownOpen && (
                <div className="absolute left-0 top-full mt-2 w-48 rounded-xl bg-[#f5f7f9] border border-[#cad5e0] shadow-xl py-2 z-50 text-[#1b2733]">
                  <button
                    type="button"
                    onClick={() => selectCategoryAndScroll('ALL')}
                    className="w-full text-left px-4 py-2 text-xs hover:bg-[#64121b]/10 hover:text-[#64121b] font-medium cursor-pointer"
                  >
                    All Decor ({PRODUCTS.length})
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.name}
                      type="button"
                      onClick={() => selectCategoryAndScroll(cat.name)}
                      className="w-full text-left px-4 py-2 text-xs hover:bg-[#64121b]/10 hover:text-[#64121b] cursor-pointer"
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => scrollTo('kinfolk-featured')}
              className="hover:text-[#64121b] transition-colors cursor-pointer"
            >
              Inspiration
            </button>
            <button
              type="button"
              onClick={() => scrollTo('kinfolk-story')}
              className="hover:text-[#64121b] transition-colors cursor-pointer"
            >
              Our Story
            </button>
            <button
              type="button"
              onClick={() => setInfoModalKey('Contact')}
              className="hover:text-[#64121b] transition-colors cursor-pointer"
            >
              Contact
            </button>
          </nav>

          <div className="flex items-center gap-3 sm:gap-4 text-[#1e2c39]">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search decor catalog"
              className="p-1.5 rounded-full hover:bg-white/30 transition-colors cursor-pointer"
            >
              <KinfolkIcon name="search" className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              aria-label="Open wishlist"
              className="relative p-1.5 rounded-full hover:bg-white/30 transition-colors cursor-pointer"
            >
              <KinfolkIcon name="heart" className="w-[18px] h-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#243444] text-white text-[9px] font-semibold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setBagOpen(true)}
              aria-label="Open shopping bag"
              className="relative p-1.5 rounded-full hover:bg-white/30 transition-colors cursor-pointer"
            >
              <KinfolkIcon name="bag" className="w-[18px] h-[18px]" />
              {bagCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#64121b] text-white text-[9px] font-semibold flex items-center justify-center">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-white/25 bg-[#eef2f6]/95 px-5 sm:px-8 py-3">
            <div className="max-w-3xl mx-auto flex items-center gap-3">
              <KinfolkIcon name="search" className="w-4 h-4 text-[#526476] shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    scrollTo('kinfolk-catalog');
                  }
                }}
                placeholder="Search vases, cushions, travertine, brass candle holders..."
                className="flex-1 bg-transparent text-sm text-[#17212c] placeholder:text-[#6b7d8f] outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs uppercase tracking-wider text-[#64121b] font-semibold cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => scrollTo('kinfolk-catalog')}
                className="rounded-full bg-[#64121b] hover:bg-[#4e0d14] text-white text-xs px-4 py-1.5 font-medium cursor-pointer"
              >
                View ({catalogProducts.length})
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Editorial Carousel */}
      <section id="kinfolk-hero" className="scroll-mt-28 max-w-6xl mx-auto px-5 sm:px-8 pt-8 sm:pt-12 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Hero Copy + Slide Switcher */}
          <div className="lg:col-span-5 space-y-5 z-10">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#405264]">
                {activeSlide.eyebrow}
              </span>
              <span className="h-px w-14 bg-[#405264]/45" />
            </div>

            <h1
              className="text-[48px] sm:text-[62px] lg:text-[68px] leading-[0.96] tracking-[-0.015em] text-[#17212c] font-normal"
              style={EDITORIAL_SERIF}
            >
              {activeSlide.titleTop}
              <br />
              <span className="text-[#64121b]">{activeSlide.titleAccent}</span>
            </h1>

            <p className="text-[15px] leading-relaxed text-[#2d3c4b] max-w-[34ch]">
              {activeSlide.subtitle}
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => selectCategoryAndScroll(activeSlide.targetCategory)}
                className="group inline-flex items-center gap-3 rounded-full bg-[#64121b] hover:bg-[#4e0d14] text-white text-[13px] font-medium px-6 py-3 shadow-md transition-all cursor-pointer"
              >
                <span>{activeSlide.cta}</span>
                <KinfolkIcon
                  name="arrow-right"
                  className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                />
              </button>
            </div>

            {/* 01 — 03 Carousel Controls */}
            <div className="pt-4 flex items-center gap-5">
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#2c3b4a] tabular-nums">
                <span className="font-semibold text-[#17212c]">{activeSlide.num}</span>
                <span className="w-8 h-px bg-[#2c3b4a]/45" />
                <span className="text-[#54677a]">03</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous hero slide"
                  onClick={() =>
                    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                  className="w-8 h-8 rounded-full border border-[#2c3b4a]/40 hover:border-[#64121b] hover:text-[#64121b] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <KinfolkIcon name="arrow-left" className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Next hero slide"
                  onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                  className="w-8 h-8 rounded-full border border-[#2c3b4a]/40 hover:border-[#64121b] hover:text-[#64121b] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <KinfolkIcon name="arrow-right" className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Still-Life Showcase Image */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden shadow-xl border border-white/25 bg-[#9bb0c4]">
              <img
                src={activeSlide.image}
                alt={activeSlide.imageAlt}
                className="w-full h-full object-cover object-center transition-opacity duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category — 4 Arched Cards */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-3">
              <h2
                className="text-3xl sm:text-[34px] leading-[1.06] text-[#17212c] font-normal"
                style={EDITORIAL_SERIF}
              >
                Shop by
                <br />
                Category
              </h2>
            </div>
            <p className="text-[13.5px] leading-relaxed text-[#2f3f4f] max-w-[24ch]">
              Discover pieces that bring harmony to your home.
            </p>
            <button
              type="button"
              onClick={() => selectCategoryAndScroll('ALL')}
              className="inline-flex items-center gap-2 text-[13px] font-medium text-[#64121b] border-b border-[#64121b] pb-0.5 hover:opacity-80 transition-opacity cursor-pointer"
            >
              <span>Explore All</span>
              <KinfolkIcon name="arrow-right" className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
            {CATEGORIES.map((cat) => {
              const selected = activeCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => selectCategoryAndScroll(cat.name)}
                  className={`group relative overflow-hidden rounded-t-full rounded-b-xl aspect-[3/4] border text-left transition-all duration-300 hover:-translate-y-1 shadow-md cursor-pointer ${
                    selected
                      ? 'border-[#64121b] ring-2 ring-[#64121b]/40'
                      : 'border-white/30'
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#192430]/80 via-[#192430]/35 to-transparent" />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between text-white">
                    <span className="text-xs sm:text-[13px] font-medium tracking-wide">
                      {cat.name}
                    </span>
                    <span className="w-6 h-6 rounded-full border border-white/60 group-hover:bg-[#64121b] group-hover:border-[#64121b] flex items-center justify-center transition-colors">
                      <KinfolkIcon name="arrow-right" className="w-3 h-3" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Collection Banner (Strictly Decor Objects, No Sofa) + 2 Signature Items */}
      <section id="kinfolk-featured" className="scroll-mt-28 max-w-6xl mx-auto px-5 sm:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Featured Banner */}
          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-white/25 shadow-lg min-h-[290px] sm:min-h-[330px] flex items-center justify-end bg-[#93a8bd]">
            <img
              src="/images/kinfolk/featured-decor.jpg"
              alt="Featured tabletop decor still life with brushed bronze lamp, smoked glass blossom vase, oxblood vessel, and travertine arch"
              className="absolute inset-0 w-full h-full object-cover object-left"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-[#9eb1c4]/95 via-[#9eb1c4]/45 to-transparent" />

            <div className="relative z-10 p-6 sm:p-8 max-w-[260px] text-left">
              <div className="flex items-center gap-2 mb-1">
                <h2
                  className="text-3xl sm:text-[34px] leading-[1.04] text-[#17212c] font-normal"
                  style={EDITORIAL_SERIF}
                >
                  Featured
                  <br />
                  <span className="text-[#64121b]">Collection</span>
                </h2>
              </div>
              <p className="text-[13px] leading-relaxed text-[#2d3c4b] mt-2.5">
                Timeless designs. Lasting impressions.
              </p>
              <button
                type="button"
                onClick={() => selectCategoryAndScroll('ALL')}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#64121b] hover:bg-[#4e0d14] text-white text-xs font-medium px-5 py-2.5 shadow-sm transition-colors cursor-pointer"
              >
                <span>View Collection</span>
                <KinfolkIcon name="arrow-right" className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right 2 Quick-Shop Feature Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {featuredRightProducts.map((product) => {
              const saved = wishlist.includes(product.id);
              return (
                <div
                  key={product.id}
                  className="group relative rounded-2xl overflow-hidden border border-white/30 bg-[#b3c4d6]/45 shadow-md flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
                >
                  <button
                    type="button"
                    aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name}`}
                    onClick={() => toggleWishlist(product.id)}
                    className={`absolute top-3 right-3 z-20 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer ${
                      saved
                        ? 'bg-[#64121b] text-white'
                        : 'bg-white/45 text-[#22303e] hover:bg-white/80'
                    }`}
                  >
                    <KinfolkIcon name="heart" className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => openQuickView(product)}
                    className="aspect-square w-full overflow-hidden bg-[#9ab0c4] cursor-pointer block"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </button>

                  <div className="px-4 py-3.5 flex items-center justify-between gap-2 bg-[#b5c5d5]/85 backdrop-blur-sm">
                    <button
                      type="button"
                      onClick={() => openQuickView(product)}
                      className="text-left min-w-0 cursor-pointer"
                    >
                      <p className="text-[13.5px] font-medium text-[#17212c] truncate group-hover:text-[#64121b] transition-colors">
                        {product.name}
                      </p>
                      <p className="text-[13px] font-semibold text-[#2d3e4f] mt-0.5 tabular-nums">
                        ${product.price.toFixed(2)}
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => addToBag(product, product.finishes[0], 1)}
                      aria-label={`Add ${product.name} to shopping bag`}
                      className="w-9 h-9 rounded-full bg-[#1e2c39] hover:bg-[#64121b] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer shadow-sm"
                    >
                      <KinfolkIcon name="bag" className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full Interactive Storefront Catalog (Filterable + Searchable + Quick View) */}
      <section id="kinfolk-catalog" className="scroll-mt-28 max-w-6xl mx-auto px-5 sm:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/25 pb-5 mb-7">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#64121b]">
              CURATED OBJECTS
            </p>
            <h2
              className="text-3xl sm:text-4xl text-[#17212c] font-normal mt-1"
              style={EDITORIAL_SERIF}
            >
              The Complete Collection
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {['ALL', ...CATEGORIES.map((c) => c.name)].map((catName) => {
              const active = activeCategory === catName;
              const count =
                catName === 'ALL'
                  ? PRODUCTS.length
                  : PRODUCTS.filter((p) => p.category === catName).length;
              return (
                <button
                  key={catName}
                  type="button"
                  onClick={() => setActiveCategory(catName)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer border ${
                    active
                      ? 'bg-[#64121b] text-white border-[#64121b]'
                      : 'bg-white/35 text-[#1f2d3b] border-white/40 hover:bg-white/60'
                  }`}
                >
                  {catName === 'ALL' ? 'All Decor' : catName} ({count})
                </button>
              );
            })}

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              aria-label="Sort products"
              className="rounded-full bg-white/45 border border-white/50 text-xs font-medium text-[#17212c] px-3 py-1.5 outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
            </select>
          </div>
        </div>

        {catalogProducts.length === 0 ? (
          <div className="rounded-2xl border border-white/30 bg-white/35 p-10 text-center space-y-3">
            <p className="text-base text-[#17212c]" style={EDITORIAL_SERIF}>
              No decor objects match &ldquo;{searchQuery}&rdquo; in {activeCategory}.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('ALL');
              }}
              className="rounded-full bg-[#64121b] text-white text-xs px-5 py-2 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {catalogProducts.map((product) => {
              const saved = wishlist.includes(product.id);
              return (
                <div
                  key={product.id}
                  className="group relative rounded-2xl overflow-hidden border border-white/30 bg-[#b3c4d6]/45 shadow-md flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
                >
                  <button
                    type="button"
                    aria-label={saved ? `Remove ${product.name}` : `Save ${product.name}`}
                    onClick={() => toggleWishlist(product.id)}
                    className={`absolute top-3 right-3 z-20 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer ${
                      saved
                        ? 'bg-[#64121b] text-white'
                        : 'bg-white/50 text-[#22303e] hover:bg-white/85'
                    }`}
                  >
                    <KinfolkIcon name="heart" className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => openQuickView(product)}
                    className="aspect-square w-full overflow-hidden bg-[#9ab0c4] cursor-pointer block"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </button>

                  <div className="p-4 flex items-center justify-between gap-2 bg-[#b5c5d5]/90 backdrop-blur-sm">
                    <button
                      type="button"
                      onClick={() => openQuickView(product)}
                      className="text-left min-w-0 cursor-pointer"
                    >
                      <span className="block text-[10px] uppercase tracking-[0.14em] text-[#4e6072]">
                        {product.category}
                      </span>
                      <p className="text-[13.5px] font-medium text-[#17212c] truncate group-hover:text-[#64121b] transition-colors">
                        {product.name}
                      </p>
                      <p className="text-[13px] font-semibold text-[#2a3b4c] mt-0.5 tabular-nums">
                        ${product.price.toFixed(2)}
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => addToBag(product, product.finishes[0], 1)}
                      aria-label={`Add ${product.name} to bag`}
                      className="w-9 h-9 rounded-full bg-[#1e2c39] hover:bg-[#64121b] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                    >
                      <KinfolkIcon name="bag" className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Our Story & Material Craft Strip */}
      <section id="kinfolk-story" className="scroll-mt-28 max-w-6xl mx-auto px-5 sm:px-8 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-white/25 bg-white/25 backdrop-blur-sm p-5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#64121b] font-semibold">
              01 · KILN CERAMICS
            </p>
            <h3 className="text-xl text-[#17212c] mt-1" style={EDITORIAL_SERIF}>
              Small-Batch Glazes
            </h3>
            <p className="text-xs leading-relaxed text-[#2f3f4f] mt-2">
              Each vase and bowl is wheel-thrown in limited batches with lead-free mineral oxblood and matte ivory finishes.
            </p>
          </div>

          <div className="rounded-2xl border border-white/25 bg-white/25 backdrop-blur-sm p-5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#64121b] font-semibold">
              02 · NATURAL FIBERS
            </p>
            <h3 className="text-xl text-[#17212c] mt-1" style={EDITORIAL_SERIF}>
              Stonewashed Linen &amp; Wool
            </h3>
            <p className="text-xs leading-relaxed text-[#2f3f4f] mt-2">
              Our cushions and fringed throws pair heavy European flax with combed merino yarn dyed in calm indigo slate.
            </p>
          </div>

          <div className="rounded-2xl border border-white/25 bg-white/25 backdrop-blur-sm p-5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#64121b] font-semibold">
              03 · SCULPTURAL BRASS
            </p>
            <h3 className="text-xl text-[#17212c] mt-1" style={EDITORIAL_SERIF}>
              Mineral &amp; Metal Balance
            </h3>
            <p className="text-xs leading-relaxed text-[#2f3f4f] mt-2">
              Honed travertine plinths and antique brushed brass candleholders ground airy glass vases with enduring weight.
            </p>
          </div>
        </div>
      </section>

      {/* Stay Inspired Newsletter Banner */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pb-14">
        <div className="relative overflow-hidden rounded-[28px] border border-white/30 bg-[#a4b6c8]/70 shadow-lg px-6 sm:px-10 py-6 sm:py-8">
          {/* Decorative Burgundy Accents matching Reference Banner */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -left-8 top-0 bottom-0 w-36 bg-[#5c121b]/20 rounded-r-full"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -right-10 -top-6 -bottom-6 w-56 bg-[#5e1018] rounded-l-full opacity-95"
          />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2
                className="text-2xl sm:text-3xl text-[#17212c] font-normal"
                style={EDITORIAL_SERIF}
              >
                Stay Inspired
              </h2>
              <p className="text-[13px] text-[#2c3b4b] mt-1">
                Get the latest decor trends, exclusive offers and more.
              </p>
            </div>

            {newsletterSaved ? (
              <div className="rounded-full bg-[#eef2f6] text-[#17212c] px-5 py-2.5 text-xs font-medium shadow-sm">
                Subscribed ✓ — Use code <span className="font-bold text-[#64121b]">KINFOLK15</span> for 15% off
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newsletterEmail.trim()) return;
                  setNewsletterSaved(true);
                  setPromoCode('KINFOLK15');
                  setPromoApplied(true);
                }}
                className="w-full md:w-auto flex items-center bg-[#edf1f5] rounded-full p-1.5 pl-5 shadow-inner min-w-0 sm:min-w-[340px]"
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Your Email Address"
                  className="flex-1 bg-transparent text-xs sm:text-[13px] text-[#17212c] placeholder:text-[#667788] outline-none min-w-0"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to Kinfolk Home Decor newsletter"
                  className="w-9 h-9 rounded-full bg-[#64121b] hover:bg-[#4e0d14] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <KinfolkIcon name="arrow-right" className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Deep Slate-Navy Footer */}
      <footer id="kinfolk-footer" className="bg-[#2b3d4f] text-[#dce4ec] border-t border-white/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/15">
            {/* Brand Column */}
            <div className="lg:col-span-3 space-y-3">
              <div>
                <p className="text-2xl tracking-[0.18em] text-white" style={EDITORIAL_SERIF}>
                  KINFOLK
                </p>
                <p className="text-xs text-[#b5c4d2] mt-1">Live Beautifully</p>
              </div>
              <div className="flex items-center gap-2.5 pt-2">
                {['IG', 'PT', 'FB', 'YT'].map((social) => (
                  <button
                    key={social}
                    type="button"
                    onClick={() => setToastMsg(`Kinfolk ${social} lookbook synced`)}
                    className="w-7 h-7 rounded-full bg-white/90 hover:bg-[#64121b] text-[#2b3d4f] hover:text-white text-[10px] font-bold flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {social}
                  </button>
                ))}
              </div>
            </div>

            {/* Shop Links */}
            <div className="lg:col-span-2 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white">Shop</p>
              <ul className="space-y-2 text-xs text-[#b8c6d4]">
                {CATEGORIES.map((c) => (
                  <li key={c.name}>
                    <button
                      type="button"
                      onClick={() => selectCategoryAndScroll(c.name)}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      {c.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* About Links */}
            <div className="lg:col-span-2 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white">About</p>
              <ul className="space-y-2 text-xs text-[#b8c6d4]">
                {['Our Story', 'Sustainability', 'Journal', 'Contact'].map((label) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => setInfoModalKey(label)}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Care Links */}
            <div className="lg:col-span-2 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white">
                Customer Care
              </p>
              <ul className="space-y-2 text-xs text-[#b8c6d4]">
                {['FAQs', 'Shipping', 'Returns', 'Track Order'].map((label) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => {
                        setTrackingShown(false);
                        setInfoModalKey(label);
                      }}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Join Our Community */}
            <div className="lg:col-span-3 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white">
                Join Our Community
              </p>
              <p className="text-xs leading-relaxed text-[#b8c6d4]">
                Be the first to know about new arrivals and special offers.
              </p>
              {footerSaved ? (
                <p className="text-xs text-emerald-300 font-medium">
                  Welcome to Kinfolk Dispatches ✓
                </p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!footerEmail.trim()) return;
                    setFooterSaved(true);
                  }}
                  className="flex items-stretch rounded-md overflow-hidden border border-white/15 bg-[#243444]"
                >
                  <input
                    type="email"
                    required
                    value={footerEmail}
                    onChange={(e) => setFooterEmail(e.target.value)}
                    placeholder="Your Email Address"
                    className="flex-1 bg-transparent px-3 py-2 text-xs text-white placeholder:text-[#8ea1b4] outline-none min-w-0"
                  />
                  <button
                    type="submit"
                    aria-label="Join community newsletter"
                    className="px-3.5 bg-[#64121b] hover:bg-[#4e0d14] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <KinfolkIcon name="arrow-right" className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#9eb0c2]">
            <p>© 2025 KINFOLK. All rights reserved. · Built &amp; QA verified by Sidharth Sharma</p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setInfoModalKey('Privacy Policy')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <span aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => setInfoModalKey('Terms of Service')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setQuickViewProduct(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-[#eef2f6] text-[#17212c] overflow-hidden shadow-2xl border border-white/50 grid grid-cols-1 sm:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-square bg-[#9cb0c3]">
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#5e7184]">
                  <span>{quickViewProduct.category}</span>
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(null)}
                    className="text-xs font-semibold text-[#64121b] hover:opacity-75 cursor-pointer"
                  >
                    CLOSE ✕
                  </button>
                </div>

                <h3 className="text-2xl text-[#17212c] mt-2" style={EDITORIAL_SERIF}>
                  {quickViewProduct.name}
                </h3>
                <p className="text-lg font-semibold text-[#64121b] mt-1 tabular-nums">
                  ${quickViewProduct.price.toFixed(2)}
                </p>

                <p className="text-xs leading-relaxed text-[#3a4b5c] mt-3">
                  {quickViewProduct.description}
                </p>

                <div className="mt-4 pt-3 border-t border-[#d1dce6] text-xs space-y-1 text-[#4c5e70]">
                  <p>
                    Material: <span className="font-medium text-[#17212c]">{quickViewProduct.material}</span>
                  </p>
                  <p>
                    Dimensions: <span className="font-medium text-[#17212c]">{quickViewProduct.dimensions}</span>
                  </p>
                </div>

                <div className="mt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4c5e70] mb-2">
                    Finish: <span className="text-[#17212c]">{quickViewFinish}</span>
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {quickViewProduct.finishes.map((fin) => (
                      <button
                        key={fin}
                        type="button"
                        onClick={() => setQuickViewFinish(fin)}
                        className={`rounded-full px-3 py-1 text-[11px] border transition-colors cursor-pointer ${
                          quickViewFinish === fin
                            ? 'bg-[#64121b] text-white border-[#64121b]'
                            : 'bg-white text-[#2f3f4f] border-[#c6d2de] hover:border-[#64121b]'
                        }`}
                      >
                        {fin}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <div className="flex items-center rounded-full border border-[#c6d2de] bg-white px-2 py-1 text-xs">
                  <button
                    type="button"
                    onClick={() => setQuickViewQty((q) => Math.max(1, q - 1))}
                    className="w-6 h-6 text-[#17212c] cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-6 text-center font-semibold">{quickViewQty}</span>
                  <button
                    type="button"
                    onClick={() => setQuickViewQty((q) => q + 1)}
                    className="w-6 h-6 text-[#17212c] cursor-pointer"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToBag(quickViewProduct, quickViewFinish, quickViewQty);
                    setQuickViewProduct(null);
                    setBagOpen(true);
                  }}
                  className="flex-1 rounded-full bg-[#64121b] hover:bg-[#4e0d14] text-white text-xs font-semibold py-3 transition-colors cursor-pointer"
                >
                  Add to Bag · ${(quickViewProduct.price * quickViewQty).toFixed(2)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Wishlist Slide-Over Drawer */}
      {wishlistOpen && (
        <div
          className="fixed inset-0 z-[70] bg-black/65 flex justify-end"
          onClick={() => setWishlistOpen(false)}
        >
          <div
            className="w-full max-w-md bg-[#eef2f6] text-[#17212c] h-full p-6 flex flex-col justify-between overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#ced8e2] pb-4 mb-5">
                <h3 className="text-xl" style={EDITORIAL_SERIF}>
                  Saved Pieces ({savedProducts.length})
                </h3>
                <button
                  type="button"
                  onClick={() => setWishlistOpen(false)}
                  className="text-xs font-semibold uppercase tracking-wider text-[#64121b] cursor-pointer"
                >
                  Close ✕
                </button>
              </div>

              {savedProducts.length === 0 ? (
                <p className="text-sm text-[#4e6072]">No saved decor pieces yet.</p>
              ) : (
                <div className="space-y-3">
                  {savedProducts.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl bg-white p-3.5 border border-[#d6e0ea] flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-14 h-14 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">{item.name}</p>
                          <p className="text-xs text-[#64121b] font-semibold mt-0.5">
                            ${item.price.toFixed(2)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            addToBag(item, item.finishes[0], 1);
                            setWishlistOpen(false);
                            setBagOpen(true);
                          }}
                          className="rounded-full bg-[#64121b] text-white text-[11px] px-3 py-1.5 cursor-pointer"
                        >
                          Add
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(item.id)}
                          className="text-xs text-[#6b7d8f] hover:text-[#64121b] cursor-pointer"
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

      {/* Shopping Bag Drawer */}
      {bagOpen && (
        <div
          className="fixed inset-0 z-[70] bg-black/65 flex justify-end"
          onClick={() => setBagOpen(false)}
        >
          <div
            className="w-full max-w-md bg-[#eef2f6] text-[#17212c] h-full p-6 flex flex-col justify-between overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#ced8e2] pb-4 mb-4">
                <h3 className="text-xl" style={EDITORIAL_SERIF}>
                  Your Collection Bag ({bagCount})
                </h3>
                <button
                  type="button"
                  onClick={() => setBagOpen(false)}
                  className="text-xs font-semibold uppercase tracking-wider text-[#64121b] cursor-pointer"
                >
                  Close ✕
                </button>
              </div>

              {/* Free Shipping Threshold Bar */}
              {!orderConfirmed && bag.length > 0 && (
                <div className="rounded-xl bg-white/80 border border-[#d4dfe9] p-3 mb-4 text-xs text-[#314253]">
                  <p>
                    {freeShippingRemaining === 0
                      ? 'Complimentary insured shipping unlocked ✓'
                      : `Add $${freeShippingRemaining.toFixed(2)} more for free insured shipping`}
                  </p>
                  <div className="mt-2 h-1.5 w-full rounded-full bg-[#dce5ee] overflow-hidden">
                    <div
                      className="h-full bg-[#64121b] transition-all duration-300"
                      style={{ width: `${Math.min(100, (total / 120) * 100)}%` }}
                    />
                  </div>
                </div>
              )}

              {orderConfirmed ? (
                <div className="rounded-2xl border border-[#64121b]/30 bg-white p-5 space-y-2 text-xs">
                  <p className="text-sm font-semibold text-[#64121b]" style={EDITORIAL_SERIF}>
                    Order Confirmed · #{orderRef}
                  </p>
                  <p className="text-[#364758] leading-relaxed">
                    Thank you for curating with Kinfolk Home Decor. Your molded packaging dispatch summary is ready for courier pickup.
                  </p>
                </div>
              ) : bag.length === 0 ? (
                <p className="text-sm text-[#4e6072]">Your shopping bag is currently empty.</p>
              ) : (
                <div className="space-y-3">
                  {bag.map((item) => (
                    <div
                      key={item.key}
                      className="rounded-xl bg-white p-3.5 border border-[#d6e0ea] flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-14 h-14 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#17212c] truncate">{item.name}</p>
                          <p className="text-[11px] text-[#5c6f82] truncate">{item.finish}</p>
                          <p className="text-xs font-semibold text-[#64121b] mt-0.5 tabular-nums">
                            ${(item.price * item.qty).toFixed(2)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, -1)}
                          className="w-6 h-6 rounded-full border border-[#c6d2de] text-xs cursor-pointer"
                        >
                          -
                        </button>
                        <span className="text-xs font-semibold w-5 text-center">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, 1)}
                          className="w-6 h-6 rounded-full border border-[#c6d2de] text-xs cursor-pointer"
                        >
                          +
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromBag(item.key)}
                          title="Remove item"
                          className="ml-1 text-xs text-[#7c8ea0] hover:text-[#64121b] cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {bag.length > 0 && !orderConfirmed && (
              <div className="border-t border-[#ced8e2] pt-4 space-y-3 mt-4">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (promoCode.trim().toUpperCase() === 'KINFOLK15') {
                      setPromoApplied(true);
                      setToastMsg('15% promo applied');
                    } else {
                      setToastMsg('Try promo code KINFOLK15');
                    }
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Promo code (KINFOLK15)"
                    className="flex-1 rounded-full bg-white border border-[#c6d2de] px-3.5 py-2 text-xs text-[#17212c] outline-none focus:border-[#64121b]"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-[#243444] text-white text-xs px-4 py-2 font-medium cursor-pointer"
                  >
                    Apply
                  </button>
                </form>

                <div className="space-y-1 text-xs text-[#435465]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="tabular-nums">${subtotal.toFixed(2)}</span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-[#64121b] font-medium">
                      <span>Welcome Savings (KINFOLK15 · 15%)</span>
                      <span className="tabular-nums">−${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-semibold text-[#17212c] pt-1 border-t border-[#ced8e2]">
                    <span>Total</span>
                    <span className="tabular-nums">${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const nextRef = `KF-2025-${Math.floor(1000 + Math.random() * 8999)}`;
                    setOrderRef(nextRef);
                    setOrderRefInput(nextRef);
                    setOrderConfirmed(true);
                    setBag([]);
                  }}
                  className="w-full rounded-full bg-[#64121b] hover:bg-[#4e0d14] text-white text-xs font-semibold uppercase tracking-[0.14em] py-3.5 transition-colors cursor-pointer"
                >
                  Complete Order
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Editorial / Customer Care / Tracking Modal */}
      {infoModalKey && INFO_PANELS[infoModalKey] && (
        <div
          className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setInfoModalKey(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-[#eef2f6] text-[#17212c] p-6 shadow-2xl border border-white/50 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#ced8e2] pb-3">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#64121b]">
                KINFOLK HOME DECOR
              </span>
              <button
                type="button"
                onClick={() => setInfoModalKey(null)}
                className="text-xs font-semibold text-[#4e6072] hover:text-[#64121b] cursor-pointer"
              >
                CLOSE ✕
              </button>
            </div>

            <div>
              <h3 className="text-2xl text-[#17212c]" style={EDITORIAL_SERIF}>
                {INFO_PANELS[infoModalKey].title}
              </h3>
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#55677a] mt-1">
                {INFO_PANELS[infoModalKey].subtitle}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[#324354]">
              {INFO_PANELS[infoModalKey].body}
            </p>

            {INFO_PANELS[infoModalKey].isTracker && (
              <div className="space-y-3 pt-1">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const cleaned = orderRefInput.trim().toUpperCase();
                    if (cleaned === orderRef.toUpperCase() || cleaned === 'KF-2025-8492') {
                      setTrackingResult({
                        found: true,
                        order: {
                          id: cleaned,
                          status: 'In Transit · Cleared Regional Distribution Hub — ETA 2 Days',
                        },
                      });
                    } else {
                      setTrackingResult({
                        found: false,
                        message: `Order ${cleaned || '—'} not found. Try ${orderRef}.`,
                      });
                    }
                    setTrackingShown(true);
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    required
                    value={orderRefInput}
                    onChange={(e) => setOrderRefInput(e.target.value)}
                    className="flex-1 rounded-full bg-white border border-[#c6d2de] px-4 py-2 text-xs text-[#17212c] outline-none focus:border-[#64121b]"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-[#64121b] text-white text-xs px-4 py-2 font-medium cursor-pointer"
                  >
                    Track
                  </button>
                </form>

                {trackingShown && trackingResult && (
                  <div className="rounded-xl bg-white p-3.5 border border-[#d6e0ea] text-xs space-y-1.5 text-[#304050]">
                    {trackingResult.found ? (
                      <>
                        <p className="font-semibold text-[#64121b]">
                          Order {trackingResult.order.id}
                        </p>
                        <p>{trackingResult.order.status}</p>
                        {typeof trackingResult.order.total === 'number' && (
                          <p className="text-[#5c6f82]">Total: ${trackingResult.order.total.toFixed(2)}</p>
                        )}
                      </>
                    ) : (
                      <p className="text-[#64121b]">{trackingResult.message}</p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
