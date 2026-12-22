import { useEffect, useState } from 'react';
import {
  DEMO_MEMBER,
  getActiveAuthState,
  lookupOrderById,
  saveMemberOrder,
  signInMember,
  signOutMember,
  signUpMember,
} from '../../lib/clientAuth';

const GAZU_PRODUCTS = [
  {
    id: 'gz-1',
    cat: 'MEN',
    name: 'Noir Twill Overshirt',
    price: 1899,
    image: '/images/gazu/prod-2.jpg',
    slides: [
      { src: '/images/gazu/prod-2.jpg', label: 'LOOK 01 · FRONT' },
      { src: '/images/gazu/prod-2-alt.jpg', label: 'ANGLE 02 · BACK' },
      { src: '/images/gazu/prod-2-alt.jpg', label: 'DETAIL 03 · TWILL WEAVE', macro: true },
    ],
    fabric: '320 GSM Heavy Brushed Twill',
    color: 'Charcoal Noir',
    featured: true,
  },
  {
    id: 'gz-2',
    cat: 'MEN',
    name: 'Essential Matte Black Shirt',
    price: 1499,
    image: '/images/gazu/prod-3.jpg',
    slides: [
      { src: '/images/gazu/prod-3.jpg', label: 'LOOK 01 · STUDIO' },
      { src: '/images/gazu/prod-3-alt.jpg', label: 'ANGLE 02 · THREE-QUARTER' },
      { src: '/images/gazu/prod-3-alt.jpg', label: 'DETAIL 03 · COLLAR & PLACKET', macro: true },
    ],
    fabric: '240 GSM Breathable Poplin Weave',
    color: 'Matte Black',
    featured: true,
  },
  {
    id: 'gz-3',
    cat: 'MEN',
    name: 'Heavyweight Charcoal Box Tee',
    price: 1199,
    image: '/images/gazu/catalog/gz-3-front.jpg',
    slides: [
      { src: '/images/gazu/catalog/gz-3-front.jpg', label: 'LOOK 01 · FRONT' },
      { src: '/images/gazu/prod-charcoal-tee.jpg', label: 'ANGLE 02 · DROP SHOULDER' },
      { src: '/images/gazu/prod-charcoal-tee.jpg', label: 'DETAIL 03 · 280 GSM JERSEY', macro: true },
    ],
    fabric: '280 GSM Enzyme-Washed Combed Cotton',
    color: 'Washed Ash',
    featured: false,
  },
  {
    id: 'gz-4',
    cat: 'MEN',
    name: 'Studio Tailored Wide Suit Set',
    price: 3499,
    image: '/images/gazu/catalog/gz-4-slide1.jpg',
    slides: [
      { src: '/images/gazu/catalog/gz-4-slide1.jpg', label: 'LOOK 01 · FULL SILHOUETTE' },
      { src: '/images/gazu/catalog/gz-4-slide2.jpg', label: 'ANGLE 02 · SEATED DRAPE' },
      { src: '/images/gazu/catalog/gz-4-slide1.jpg', label: 'DETAIL 03 · MATTE WOOL BLEND', macro: true },
    ],
    fabric: 'Fine Matte Wool Blend · Relaxed Fit',
    color: 'Slate Obsidian',
    featured: false,
  },
  {
    id: 'gz-5',
    cat: 'WOMEN',
    name: 'Garnet Tailored Blazer',
    price: 2499,
    image: '/images/gazu/prod-4.jpg',
    slides: [
      { src: '/images/gazu/prod-4.jpg', label: 'LOOK 01 · FRONT' },
      { src: '/images/gazu/catalog/gz-5-slide2.jpg', label: 'ANGLE 02 · PROFILE' },
      { src: '/images/gazu/prod-4.jpg', label: 'DETAIL 03 · PEAK LAPEL', macro: true },
    ],
    fabric: 'Structured Italian Wool Blend',
    color: 'Deep Garnet',
    featured: true,
  },
  {
    id: 'gz-6',
    cat: 'WOMEN',
    name: 'Obsidian Storm-Flap Trench',
    price: 2999,
    image: '/images/gazu/cat-women.jpg',
    slides: [
      { src: '/images/gazu/cat-women.jpg', label: 'LOOK 01 · COLLAR STUDY' },
      { src: '/images/gazu/catalog/gz-6-slide2.jpg', label: 'ANGLE 02 · FULL LENGTH' },
      { src: '/images/gazu/cat-women.jpg', label: 'DETAIL 03 · MATTE GABARDINE', macro: true },
    ],
    fabric: 'Double-Breasted Matte Gabardine',
    color: 'Obsidian',
    featured: false,
  },
  {
    id: 'gz-7',
    cat: 'WOMEN',
    name: 'Draped Alabaster Minimal Dress',
    price: 2799,
    image: '/images/gazu/catalog/gz-7-slide1.jpg',
    slides: [
      { src: '/images/gazu/catalog/gz-7-slide1.jpg', label: 'LOOK 01 · STUDIO' },
      { src: '/images/gazu/catalog/gz-7-slide2.jpg', label: 'ANGLE 02 · EDITORIAL' },
      { src: '/images/gazu/catalog/gz-7-slide1.jpg', label: 'DETAIL 03 · CRISP POPLIN', macro: true },
    ],
    fabric: 'Washed Fluid Cotton-Silk Blend',
    color: 'Warm Alabaster',
    featured: false,
  },
  {
    id: 'gz-8',
    cat: 'WOMEN',
    name: 'Ribbed Merino Turtleneck Knit',
    price: 1799,
    image: '/images/gazu/catalog/gz-8-slide1.jpg',
    slides: [
      { src: '/images/gazu/catalog/gz-8-slide1.jpg', label: 'LOOK 01 · PORTRAIT' },
      { src: '/images/gazu/catalog/gz-8-slide2.jpg', label: 'ANGLE 02 · RELAXED FIT' },
      { src: '/images/gazu/catalog/gz-8-slide1.jpg', label: 'DETAIL 03 · FINE MERINO RIB', macro: true },
    ],
    fabric: '100% Extra-Fine Combed Merino Wool',
    color: 'Stone Taupe',
    featured: false,
  },
  {
    id: 'gz-9',
    cat: 'OUTERWEAR',
    name: 'Olive Belted Leather Trench',
    price: 3899,
    image: '/images/gazu/catalog/gz-9-slide1.jpg',
    slides: [
      { src: '/images/gazu/catalog/gz-9-slide1.jpg', label: 'LOOK 01 · PROFILE' },
      { src: '/images/gazu/catalog/gz-9-slide2.jpg', label: 'ANGLE 02 · FRONT BELTED' },
      { src: '/images/gazu/catalog/gz-9-slide1.jpg', label: 'DETAIL 03 · SUPPLE FINISH', macro: true },
    ],
    fabric: 'Soft-Grain Faux Leather & Satin Lining',
    color: 'Olive Moss',
    featured: true,
  },
  {
    id: 'gz-10',
    cat: 'OUTERWEAR',
    name: 'Monochrome Bomber Silhouette',
    price: 3199,
    image: '/images/gazu/catalog/gz-10-slide1.jpg',
    slides: [
      { src: '/images/gazu/catalog/gz-10-slide1.jpg', label: 'LOOK 01 · FULL LOOK' },
      { src: '/images/gazu/catalog/gz-10-slide2.jpg', label: 'ANGLE 02 · ZIP STUDY' },
      { src: '/images/gazu/catalog/gz-10-slide2.jpg', label: 'DETAIL 03 · MATTE SHELL', macro: true },
    ],
    fabric: 'Water-Resistant Matte Technical Nylon',
    color: 'Matte Onyx',
    featured: false,
  },
  {
    id: 'gz-11',
    cat: 'OUTERWEAR',
    name: 'Double-Faced Charcoal Overcoat',
    price: 3699,
    image: '/images/gazu/catalog/gz-11-slide1.jpg',
    slides: [
      { src: '/images/gazu/catalog/gz-11-slide1.jpg', label: 'LOOK 01 · FRONT DRAPE' },
      { src: '/images/gazu/catalog/gz-11-slide2.jpg', label: 'ANGLE 02 · BACK MOTION' },
      { src: '/images/gazu/catalog/gz-11-slide2.jpg', label: 'DETAIL 03 · BRUSHED WOOL', macro: true },
    ],
    fabric: 'Double-Faced Brushed Virgin Wool Blend',
    color: 'Charcoal Melange',
    featured: false,
  },
  {
    id: 'gz-12',
    cat: 'OUTERWEAR',
    name: 'Taupe Oversized Wool Coat',
    price: 3499,
    image: '/images/gazu/catalog/gz-12-slide1.jpg',
    slides: [
      { src: '/images/gazu/catalog/gz-12-slide1.jpg', label: 'LOOK 01 · LAPEL & CLOSURE' },
      { src: '/images/gazu/catalog/gz-12-slide2.jpg', label: 'ANGLE 02 · BELTED WAIST' },
      { src: '/images/gazu/catalog/gz-12-slide1.jpg', label: 'DETAIL 03 · FELTED WOOL', macro: true },
    ],
    fabric: 'Heavyweight Felted Wool-Cashmere Blend',
    color: 'Warm Stone',
    featured: false,
  },
  {
    id: 'gz-13',
    cat: 'BEAUTY',
    name: 'GAZU Matte Mineral Mist',
    price: 899,
    image: '/images/gazu/catalog/gz-13-slide1.jpg',
    slides: [
      { src: '/images/gazu/catalog/gz-13-slide1.jpg', label: 'SLIDE 01 · BOTTLE' },
      { src: '/images/gazu/catalog/gz-13-slide2.jpg', label: 'SLIDE 02 · TEXTURE RITUAL' },
      { src: '/images/gazu/catalog/gz-13-slide1.jpg', label: 'DETAIL 03 · BOTANICAL SPEC', macro: true },
    ],
    fabric: 'Alcohol-Free Hydrating Botanical Formula',
    color: '100 ml Mist',
    sizes: ['50 ml', '100 ml'],
    featured: false,
  },
  {
    id: 'gz-14',
    cat: 'BEAUTY',
    name: 'Cedar & Vetiver Extrait EDP',
    price: 2199,
    image: '/images/gazu/catalog/gz-14-slide1.jpg',
    slides: [
      { src: '/images/gazu/catalog/gz-14-slide1.jpg', label: 'SLIDE 01 · FLACON' },
      { src: '/images/gazu/catalog/gz-14-slide2.jpg', label: 'SLIDE 02 · SMOKED GLASS' },
      { src: '/images/gazu/catalog/gz-14-slide2.jpg', label: 'DETAIL 03 · NOTES PROFILE', macro: true },
    ],
    fabric: 'Cold-Pressed Cedar, Smoked Vetiver & Bergamot',
    color: '50 ml Parfum',
    sizes: ['30 ml', '50 ml', '100 ml'],
    featured: false,
  },
  {
    id: 'gz-15',
    cat: 'BEAUTY',
    name: 'Obsidian Peptide Barrier Serum',
    price: 1399,
    image: '/images/gazu/catalog/gz-15-slide1.jpg',
    slides: [
      { src: '/images/gazu/catalog/gz-15-slide1.jpg', label: 'SLIDE 01 · DROPPER' },
      { src: '/images/gazu/catalog/gz-15-slide2.jpg', label: 'SLIDE 02 · TRAVERTINE EDIT' },
      { src: '/images/gazu/catalog/gz-15-slide1.jpg', label: 'DETAIL 03 · AMBER UV GLASS', macro: true },
    ],
    fabric: 'Ceramide + Multi-Peptide Barrier Complex',
    color: '30 ml Dropper',
    sizes: ['30 ml', '50 ml'],
    featured: false,
  },
  {
    id: 'gz-16',
    cat: 'BEAUTY',
    name: 'Apothecary Botanical Ritual Duo',
    price: 1699,
    image: '/images/gazu/catalog/gz-16-slide1.jpg',
    slides: [
      { src: '/images/gazu/catalog/gz-16-slide1.jpg', label: 'SLIDE 01 · FULL DUO' },
      { src: '/images/gazu/catalog/gz-16-slide2.jpg', label: 'SLIDE 02 · GLASS BOTTLE' },
      { src: '/images/gazu/catalog/gz-16-slide1.jpg', label: 'DETAIL 03 · COLD-PRESSED BALM', macro: true },
    ],
    fabric: 'Botanical Cleansing Lotion & Barrier Cream',
    color: '250 ml Set',
    sizes: ['Travel', 'Full Set'],
    featured: false,
  },
];

const SIZES = ['S', 'M', 'L', 'XL'];

function getProductSizes(product) {
  return product?.sizes || SIZES;
}

function getDefaultSize(product) {
  return product?.sizes ? product.sizes[0] : 'M';
}

const SIZE_CHART = [
  { size: 'S', chest: '38"', length: '27"', shoulder: '17.5"' },
  { size: 'M', chest: '40"', length: '28"', shoulder: '18.2"' },
  { size: 'L', chest: '42"', length: '29"', shoulder: '19.0"' },
  { size: 'XL', chest: '44"', length: '30"', shoulder: '19.8"' },
];

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5">
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c0-3.5 3.1-5.5 7-5.5s7 2 7 5.5" />
    </svg>
  );
}

function HeartIcon({ filled }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.6"
      className="w-3.5 h-3.5"
    >
      <path d="M12 20s-7-4.5-7-9.6A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 7 3.4C19 15.5 12 20 12 20Z" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5">
      <path d="M6 8h12l-1 12H7L6 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

function TrustIcon({ type }) {
  switch (type) {
    case 'delivery':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
          <path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z" />
          <circle cx="7" cy="17.5" r="1.5" />
          <circle cx="17.5" cy="17.5" r="1.5" />
        </svg>
      );
    case 'returns':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
          <path d="M4 9l8-4 8 4v6l-8 4-8-4V9z" />
          <path d="M9 13H6v-3" />
        </svg>
      );
    case 'quality':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
          <circle cx="12" cy="12" r="7.5" />
          <path d="M9 12.2l2 2 4-4" />
        </svg>
      );
    case 'payment':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
          <rect x="5" y="10" width="14" height="10" rx="1.5" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3" />
        </svg>
      );
    default:
      return null;
  }
}

export default function GazuSite() {
  const [category, setCategory] = useState('ALL');
  const [sortBy, setSortBy] = useState('FEATURED');
  const [showAll, setShowAll] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlist, setWishlist] = useState(['gz-9']);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [checkoutOrder, setCheckoutOrder] = useState(null);
  const [orders, setOrders] = useState(() => {
    const active = getActiveAuthState();
    if (active.user && active.orders.length > 0) return active.orders;
    return [
      {
        id: 'GZU-20489',
        date: '2026-12-19',
        items: 'Olive Belted Leather Trench (M)',
        total: 3899,
        status: 'Dispatched · Arriving within 48 hours',
      },
    ];
  });
  const [selectedSizes, setSelectedSizes] = useState({});
  const [cardSlides, setCardSlides] = useState({});
  const [inspectProduct, setInspectProduct] = useState(null);
  const [inspectSlide, setInspectSlide] = useState(0);
  const [inspectSize, setInspectSize] = useState('M');
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [utilityModal, setUtilityModal] = useState(null); // 'login' | 'track' | 'app' | 'help' | 'trust'
  const [trustDetail, setTrustDetail] = useState(null);
  const [authUser, setAuthUser] = useState(() => getActiveAuthState().user);
  const [authMode, setAuthMode] = useState('signin'); // 'signin' | 'signup'
  const [authForm, setAuthForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [authError, setAuthError] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [trackId, setTrackId] = useState('GZU-20489');
  const [trackResult, setTrackResult] = useState(null);
  const [appCopied, setAppCopied] = useState(false);
  const [supportSent, setSupportSent] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (inspectProduct || wishlistOpen || cartOpen || utilityModal) {
        e.stopImmediatePropagation();
        setInspectProduct(null);
        setWishlistOpen(false);
        setCartOpen(false);
        setUtilityModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [inspectProduct, wishlistOpen, cartOpen, utilityModal]);

  const setProductSlide = (productId, nextIndex, totalSlides) => {
    setCardSlides((prev) => ({
      ...prev,
      [productId]: ((nextIndex % totalSlides) + totalSlides) % totalSlides,
    }));
  };

  const filteredProducts = GAZU_PRODUCTS.filter((p) => {
    const matchesCat = category === 'ALL' || p.cat === category;
    const matchesSearch =
      !searchQuery ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.cat.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLimit = showAll || category !== 'ALL' || searchQuery ? true : p.featured;
    return matchesCat && matchesSearch && matchesLimit;
  }).sort((a, b) => {
    if (sortBy === 'PRICE_ASC') return a.price - b.price;
    if (sortBy === 'PRICE_DESC') return b.price - a.price;
    return 0;
  });

  const wishlistedItems = GAZU_PRODUCTS.filter((p) => wishlist.includes(p.id));
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const rawSubtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discountAmount = promoApplied ? Math.round(rawSubtotal * 0.1) : 0;
  const discountedSubtotal = rawSubtotal - discountAmount;
  const shippingFee = rawSubtotal === 0 || discountedSubtotal >= 999 ? 0 : 99;
  const finalTotal = discountedSubtotal + shippingFee;

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addToCart = (product, sizeOverride) => {
    const size = sizeOverride || selectedSizes[product.id] || getDefaultSize(product);
    const key = `${product.id}-${size}`;
    setCheckoutOrder(null);
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...product, key, size, qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateCartQty = (key, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const removeCartItem = (key) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  };

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === 'GAZU10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoApplied(false);
      setPromoError('Invalid code — try GAZU10 for 10% off.');
    }
  };

  const handlePlaceOrder = () => {
    const summary = cart.map((c) => `${c.name} (${c.size} ×${c.qty})`).join(', ');
    const newId = `GZU-${Math.floor(20490 + Math.random() * 79000)}`;
    const newOrder = {
      id: newId,
      date: new Date().toISOString().slice(0, 10),
      items: summary,
      total: finalTotal,
      status: `Confirmed via ${paymentMethod} · Preparing for dispatch`,
    };
    const savedList = saveMemberOrder(newOrder);
    setOrders((prev) => (Array.isArray(savedList) ? savedList : [newOrder, ...prev]));
    setTrackId(newId);
    setCheckoutOrder(newOrder);
    setCart([]);
    setPromoApplied(false);
    setPromoInput('');
  };

  const handleTrackLookup = () => {
    const foundLocal = orders.find(
      (o) => o.id.toLowerCase() === trackId.trim().toLowerCase()
    );
    const found = foundLocal || lookupOrderById(trackId);
    if (found) {
      setTrackResult({ found: true, order: found });
    } else {
      setTrackResult({
        found: false,
        message: `Order ${trackId.trim() || '—'} not found. Try ${orders[0]?.id || 'GZU-20489'}.`,
      });
    }
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSubmitting(true);

    const res =
      authMode === 'signup'
        ? await signUpMember(authForm)
        : await signInMember({ email: authForm.email, password: authForm.password });

    setAuthSubmitting(false);

    if (!res.ok) {
      setAuthError(res.error || 'Authentication failed.');
      return;
    }

    setAuthUser(res.user);
    setOrders(res.orders);
    setAuthForm({ name: '', email: '', password: '', confirmPassword: '' });
  };

  const handleOpenProduct = (product) => {
    setInspectProduct(product);
    setInspectSlide(cardSlides[product.id] || 0);
    setInspectSize(selectedSizes[product.id] || getDefaultSize(product));
    setShowSizeGuide(false);
  };

  const jumpToCategory = (cat) => {
    setMobileMenuOpen(false);
    setCategory(cat);
    setShowAll(true);
    document.getElementById('gazu-best')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#e6e4de] text-[#111111]">
      {/* Top Announcement Bar */}
      <div className="bg-[#0d0d0d] text-[#eceae4] text-[9px] sm:text-[10px] tracking-[0.14em] uppercase">
        <div className="max-w-6xl mx-auto px-6 h-8 flex items-center justify-between gap-4">
          <span>FREE DELIVERY ON ORDERS ABOVE &#8377;999 · USE CODE GAZU10 FOR 10% OFF</span>
          <div className="hidden sm:flex items-center gap-4 text-[#bdbdbd]">
            <button
              type="button"
              onClick={() => {
                setAppCopied(false);
                setUtilityModal('app');
              }}
              className="hover:text-white transition-colors cursor-pointer"
            >
              DOWNLOAD APP
            </button>
            <span className="text-[#444]">|</span>
            <button
              type="button"
              onClick={() => {
                setTrackResult(null);
                setUtilityModal('track');
              }}
              className="hover:text-white transition-colors cursor-pointer"
            >
              TRACK ORDER
            </button>
            <span className="text-[#444]">|</span>
            <button
              type="button"
              onClick={() => {
                setSupportSent(false);
                setUtilityModal('help');
              }}
              className="hover:text-white transition-colors cursor-pointer"
            >
              HELP
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Storefront Header */}
      <header className="sticky top-10 z-30 bg-[#e6e4de]/95 backdrop-blur-md border-b border-[#d5d2ca]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          {/* Left Category Links + Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden text-[10px] font-semibold uppercase tracking-[0.14em] border border-[#c6c3bb] px-2.5 py-1 cursor-pointer"
            >
              {mobileMenuOpen ? 'CLOSE' : 'MENU'}
            </button>
            <nav className="hidden md:flex items-center gap-6 text-[10px] font-medium uppercase tracking-[0.16em] text-[#3a3833]">
              {['MEN', 'WOMEN', 'OUTERWEAR', 'BEAUTY'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => jumpToCategory(cat)}
                  className={`hover:text-black transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-black ${
                    category === cat ? 'text-black underline underline-offset-4' : ''
                  }`}
                >
                  {cat}
                </button>
              ))}
            </nav>
          </div>

          {/* Center Brand Wordmark */}
          <button
            type="button"
            onClick={() => scrollTo('gazu-hero')}
            className="text-xl sm:text-2xl font-bold uppercase tracking-[0.18em] text-[#0c0c0c] cursor-pointer focus:outline-none"
          >
            GAZU
          </button>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-3.5 sm:gap-4 text-[10px] font-medium uppercase tracking-[0.14em] text-[#222]">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 hover:text-black cursor-pointer focus:outline-none"
            >
              <SearchIcon />
              <span className="hidden sm:inline">SEARCH</span>
            </button>

            <button
              type="button"
              onClick={() => setUtilityModal('login')}
              className="inline-flex items-center gap-1.5 hover:text-black cursor-pointer focus:outline-none"
            >
              <UserIcon />
              <span className="hidden sm:inline">
                {authUser ? authUser.name.split(' ')[0].toUpperCase() : 'LOGIN'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              className="inline-flex items-center gap-1.5 hover:text-black cursor-pointer focus:outline-none"
            >
              <HeartIcon filled={wishlist.length > 0} />
              <span className="hidden sm:inline">WISHLIST ({wishlist.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-1.5 hover:text-black font-semibold cursor-pointer focus:outline-none"
            >
              <BagIcon />
              <span>CART ({cartCount})</span>
            </button>
          </div>
        </div>

        {/* Mobile Category & Utility Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#d5d2ca] bg-[#eceae4] px-6 py-4 space-y-2.5 text-[11px] uppercase tracking-[0.16em]">
            {['MEN', 'WOMEN', 'OUTERWEAR', 'BEAUTY'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => jumpToCategory(cat)}
                className="block w-full text-left py-1 text-[#222] hover:text-black"
              >
                SHOP {cat}
              </button>
            ))}
            <div className="pt-2 border-t border-[#d5d2ca] flex gap-4 text-[10px]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setTrackResult(null);
                  setUtilityModal('track');
                }}
              >
                TRACK ORDER
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setUtilityModal('help');
                }}
              >
                HELP
              </button>
            </div>
          </div>
        )}

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#d5d2ca] bg-[#eceae4]">
            <div className="max-w-6xl mx-auto px-6 py-3 flex items-center gap-3">
              <SearchIcon />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  scrollTo('gazu-best');
                }}
                placeholder="Search trench coats, overshirts, blazers, mist..."
                className="flex-1 bg-transparent text-xs text-[#111] placeholder:text-[#7a766e] outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-[10px] uppercase tracking-[0.14em] text-[#555] hover:text-black cursor-pointer"
                >
                  CLEAR
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="gazu-hero" className="scroll-mt-28 relative bg-[#e6e4de] overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 pt-10 pb-12 sm:py-16 lg:py-20 relative min-h-[500px] sm:min-h-[600px] flex flex-col justify-between">
          {/* Upper-Left Tagline */}
          <div className="relative z-20 max-w-[16ch]">
            <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] leading-[1.6] text-[#2b2a27]">
              FASHION
              <br />
              THAT MOVES
              <br />
              WITH YOU.
            </p>
            <div className="w-14 h-[1px] bg-[#2b2a27]/40 mt-3" />
          </div>

          {/* Center Giant GAZU Wordmark + Cutout Model */}
          <div className="relative flex items-center justify-center my-4 sm:my-0 min-h-[300px] sm:min-h-[390px]">
            <h1
              aria-hidden="true"
              className="select-none pointer-events-none text-[24vw] sm:text-[21vw] xl:text-[265px] font-bold uppercase tracking-[0.04em] leading-[0.82] text-[#090909] text-center w-full"
            >
              GAZU
            </h1>

            <img
              src="/images/gazu/hero-model.png"
              alt="GAZU Streetwear Trench Silhouette"
              className="absolute left-1/2 -translate-x-1/2 -top-10 sm:-top-16 h-[340px] sm:h-[460px] lg:h-[500px] w-auto object-contain z-10 pointer-events-none drop-shadow-[0_18px_24px_rgba(0,0,0,0.12)]"
            />
          </div>

          {/* Bottom Action Row */}
          <div className="relative z-20 flex flex-wrap items-end justify-between gap-4 pt-4">
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => scrollTo('gazu-best')}
                className="px-6 py-3 bg-[#0d0d0d] hover:bg-[#2b2b2b] hover:-translate-y-0.5 text-[#f4f2ed] text-[10px] font-semibold uppercase tracking-[0.18em] transition-all cursor-pointer"
              >
                SHOP NOW
              </button>
              <button
                type="button"
                onClick={() => scrollTo('gazu-new-vibes')}
                className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#111] border-b border-[#111] pb-1 hover:opacity-70 transition-opacity cursor-pointer"
              >
                EXPLORE NEW IN
              </button>
            </div>

            <div className="text-right text-[10px] sm:text-[11px] uppercase tracking-[0.2em] leading-[1.55] text-[#2b2a27]">
              NEW
              <br />
              COLLECTION
              <br />
              2025
            </div>
          </div>
        </div>
      </section>

      {/* Dark 3-Column Category Strip */}
      <section className="bg-[#0d0d0d] text-[#f2f2f2]">
        <div className="max-w-6xl mx-auto px-6 py-10 sm:py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'MEN',
              desc: 'Elevated everyday essentials.',
              cta: 'SHOP MEN →',
              img: '/images/gazu/catalog/banner-men.jpg',
            },
            {
              title: 'WOMEN',
              desc: 'Effortless style for every you.',
              cta: 'SHOP WOMEN →',
              img: '/images/gazu/catalog/banner-women.jpg',
            },
            {
              title: 'OUTERWEAR',
              desc: 'Statement layers & silhouettes.',
              cta: 'SHOP OUTERWEAR →',
              img: '/images/gazu/catalog/banner-outerwear.jpg',
            },
          ].map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => jumpToCategory(item.title)}
              className="group text-left flex items-center gap-5 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
            >
              <div className="w-24 h-32 sm:w-28 sm:h-36 overflow-hidden bg-[#171717] shrink-0">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="space-y-2">
                <h2 className="text-lg font-medium uppercase tracking-[0.08em] text-white">
                  {item.title}
                </h2>
                <p className="text-xs text-[#9c9c9c] max-w-[19ch] leading-relaxed">
                  {item.desc}
                </p>
                <span className="inline-block text-[10px] uppercase tracking-[0.16em] text-white border-b border-white/60 pb-0.5 group-hover:border-white">
                  {item.cta}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* NEW VIBES Editorial Campaign Section */}
      <section id="gazu-new-vibes" className="scroll-mt-28 bg-[#c2c2c2] text-[#111111] overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 items-center">
          <div className="md:col-span-5 py-14 sm:py-20 z-10">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#353535] mb-3">
              NEW SEASON
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold uppercase leading-[0.95] tracking-[0.02em] text-[#0d0d0d]">
              NEW
              <br />
              VIBES
            </h2>
            <p className="mt-4 text-xs sm:text-sm text-[#383838] max-w-[22ch] leading-relaxed">
              Discover everything new and now.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('ALL');
                setShowAll(true);
                scrollTo('gazu-best');
              }}
              className="mt-7 px-6 py-3 bg-[#0d0d0d] hover:bg-[#2a2a2a] text-[#f2f0eb] text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
            >
              EXPLORE COLLECTION
            </button>
          </div>

          <div className="md:col-span-7 relative h-full min-h-[280px] sm:min-h-[360px]">
            <img
              src="/images/gazu/new-vibes.jpg"
              alt="GAZU New Vibes Monochrome Collection"
              className="w-full h-full object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="hidden md:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#c2c2c2] to-transparent"
            />
          </div>
        </div>
      </section>

      {/* 4-Column Service Trust Bar (Clickable with Line Icons) */}
      <section className="bg-[#e6e4de] border-b border-[#d4d1c9] text-[#111111]">
        <div className="max-w-6xl mx-auto px-6 py-8 sm:py-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              type: 'delivery',
              title: 'FAST DELIVERY',
              sub: 'Quick & safe delivery',
              detail: 'Orders above ₹999 ship express for free with dispatch within 24 hours across metro and tier-2 routes.',
            },
            {
              type: 'returns',
              title: 'EASY RETURNS',
              sub: 'Within 15 days',
              detail: 'Instant size exchange or full refund via doorstep pickup within 15 days of delivery—no restocking fees.',
            },
            {
              type: 'quality',
              title: 'QUALITY ASSURED',
              sub: 'Best fashion, best quality',
              detail: 'Every piece uses pre-shrunk 240–320 GSM combed cotton, gabardine, or Italian wool blends checked before packing.',
            },
            {
              type: 'payment',
              title: 'SECURE PAYMENT',
              sub: '100% secure checkout',
              detail: 'Supports encrypted UPI, major credit/debit cards, and Cash on Delivery verified by automated checkout assertions.',
            },
          ].map((badge) => (
            <button
              key={badge.title}
              type="button"
              onClick={() => {
                setTrustDetail(badge);
                setUtilityModal('trust');
              }}
              className="group flex items-center gap-3.5 text-left cursor-pointer focus:outline-none"
            >
              <span className="w-10 h-10 border border-[#b9b6ae] group-hover:border-[#0d0d0d] group-hover:bg-[#0d0d0d] group-hover:text-white rounded-sm flex items-center justify-center text-[#111] transition-colors shrink-0">
                <TrustIcon type={badge.type} />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] group-hover:underline">
                  {badge.title}
                </p>
                <p className="text-[11px] text-[#5c5a54] mt-0.5">{badge.sub}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* BEST OF GAZU Product Grid */}
      <section id="gazu-best" className="scroll-mt-28 bg-[#eceae4] text-[#111111]">
        <div className="max-w-6xl mx-auto px-6 py-14 sm:py-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap items-center gap-4">
              <h2 className="text-xl sm:text-2xl font-semibold uppercase tracking-[0.04em]">
                BEST OF GAZU
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {['ALL', 'MEN', 'WOMEN', 'OUTERWEAR', 'BEAUTY'].map((cat) => {
                  const catCount =
                    cat === 'ALL'
                      ? GAZU_PRODUCTS.length
                      : GAZU_PRODUCTS.filter((p) => p.cat === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                        category === cat
                          ? 'border-[#0d0d0d] bg-[#0d0d0d] text-white'
                          : 'border-[#ccc9c0] text-[#555] hover:border-[#0d0d0d] hover:text-black'
                      }`}
                    >
                      {cat} ({catCount})
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#e6e4de] border border-[#ccc9c0] px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-[#222] outline-none focus:border-black cursor-pointer"
              >
                <option value="FEATURED">SORT: FEATURED</option>
                <option value="PRICE_ASC">PRICE: LOW TO HIGH</option>
                <option value="PRICE_DESC">PRICE: HIGH TO LOW</option>
              </select>

              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="text-[10px] uppercase tracking-[0.16em] text-[#111] border-b border-[#111] pb-0.5 hover:opacity-65 cursor-pointer"
              >
                {showAll ? 'SHOW TOP 4' : `VIEW ALL (${GAZU_PRODUCTS.length})`}
              </button>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="border border-[#d4d1c9] bg-[#e6e4de] p-10 text-center space-y-3">
              <p className="text-sm font-medium text-[#222]">
                No products matched &ldquo;{searchQuery}&rdquo; in {category}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCategory('ALL');
                  setSortBy('FEATURED');
                }}
                className="px-5 py-2 bg-[#0d0d0d] text-white text-[10px] uppercase tracking-[0.14em] cursor-pointer"
              >
                RESET FILTERS
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredProducts.map((product) => {
                const isLiked = wishlist.includes(product.id);
                const sizes = getProductSizes(product);
                const activeSize = selectedSizes[product.id] || getDefaultSize(product);
                const slides = product.slides || [{ src: product.image, label: 'LOOK 01' }];
                const slideIdx = cardSlides[product.id] || 0;
                const activeSlide = slides[slideIdx] || slides[0];
                return (
                  <div
                    key={product.id}
                    className="group bg-[#e6e4de] border border-[#d6d3cb] hover:border-[#111] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[4/4.3] overflow-hidden bg-[#dbd8d0]">
                        <img
                          src={activeSlide.src}
                          alt={`${product.name} — ${activeSlide.label}`}
                          onClick={() => handleOpenProduct(product)}
                          className={`w-full h-full object-cover object-top transition-transform duration-700 cursor-pointer ${
                            activeSlide.macro
                              ? 'scale-[1.75] object-center'
                              : 'group-hover:scale-105'
                          }`}
                        />

                        {/* Subtle Slide Counter Badge */}
                        <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-[#0d0d0d]/70 text-[#f4f2ed] text-[8.5px] font-medium uppercase tracking-[0.14em] tabular-nums pointer-events-none">
                          {slideIdx + 1}/{slides.length}
                        </span>

                        {/* Detail Overlay Label on Slide 3 */}
                        {activeSlide.macro && (
                          <div className="absolute inset-x-0 bottom-8 px-3 py-1.5 bg-[#0d0d0d]/75 text-[#f4f2ed] text-[9px] uppercase tracking-[0.12em] text-center pointer-events-none">
                            {product.fabric}
                          </div>
                        )}

                        {/* Slide Prev / Next Arrows */}
                        {slides.length > 1 && (
                          <>
                            <button
                              type="button"
                              aria-label={`Previous slide for ${product.name}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                setProductSlide(product.id, slideIdx - 1, slides.length);
                              }}
                              className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#f4f2ed]/90 hover:bg-[#0d0d0d] text-[#111] hover:text-white border border-[#ccc] flex items-center justify-center text-sm leading-none transition-colors cursor-pointer opacity-80 sm:opacity-0 sm:group-hover:opacity-100"
                            >
                              ‹
                            </button>
                            <button
                              type="button"
                              aria-label={`Next slide for ${product.name}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                setProductSlide(product.id, slideIdx + 1, slides.length);
                              }}
                              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#f4f2ed]/90 hover:bg-[#0d0d0d] text-[#111] hover:text-white border border-[#ccc] flex items-center justify-center text-sm leading-none transition-colors cursor-pointer opacity-80 sm:opacity-0 sm:group-hover:opacity-100"
                            >
                              ›
                            </button>
                          </>
                        )}

                        {/* Interactive Slide Dots */}
                        {slides.length > 1 && (
                          <div className="absolute bottom-2.5 inset-x-0 flex items-center justify-center gap-1.5 z-10">
                            {slides.map((s, sIdx) => (
                              <button
                                key={s.label}
                                type="button"
                                aria-label={`View slide ${sIdx + 1} of ${product.name}`}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setProductSlide(product.id, sIdx, slides.length);
                                }}
                                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                                  slideIdx === sIdx
                                    ? 'w-5 bg-[#0d0d0d]'
                                    : 'w-1.5 bg-white/75 hover:bg-white border border-black/20'
                                }`}
                              />
                            ))}
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleWishlist(product.id);
                          }}
                          title={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
                          className={`absolute top-2.5 right-2.5 w-7 h-7 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                            isLiked
                              ? 'bg-[#0d0d0d] border-[#0d0d0d] text-white'
                              : 'bg-[#f4f2ed]/90 border-[#ccc] text-[#111] hover:border-black'
                          }`}
                        >
                          <HeartIcon filled={isLiked} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenProduct(product)}
                          className="absolute bottom-8 left-2.5 px-2.5 py-1 bg-[#f4f2ed]/92 border border-[#ccc] text-[9px] uppercase tracking-[0.14em] text-[#111] opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                        >
                          QUICK VIEW
                        </button>
                      </div>

                      <div className="p-4">
                        <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.14em] text-[#6d6a62]">
                          <span>{product.cat}</span>
                          <span>{product.color}</span>
                        </div>
                        <h3
                          onClick={() => handleOpenProduct(product)}
                          className="text-sm font-medium text-[#111] mt-1 hover:underline cursor-pointer"
                        >
                          {product.name}
                        </h3>
                        <p className="text-xs font-semibold text-[#111] mt-1">
                          &#8377;{product.price.toLocaleString()}
                        </p>

                        {/* Size / Volume Pills */}
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {sizes.map((sz) => (
                            <button
                              key={sz}
                              type="button"
                              onClick={() =>
                                setSelectedSizes((prev) => ({ ...prev, [product.id]: sz }))
                              }
                              className={`px-2 py-0.5 text-[9px] border transition-colors cursor-pointer ${
                                activeSize === sz
                                  ? 'border-[#0d0d0d] bg-[#0d0d0d] text-white'
                                  : 'border-[#c8c5bc] text-[#555] hover:border-black'
                              }`}
                            >
                              {sz}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-4 pb-4">
                      <button
                        type="button"
                        onClick={() => addToCart(product, activeSize)}
                        className="w-full py-2 bg-[#0d0d0d] hover:bg-[#2d2d2d] text-[#f2f0eb] text-[10px] font-semibold uppercase tracking-[0.15em] transition-colors cursor-pointer"
                      >
                        ADD TO CART
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* GAZU Dark Footer with Working Navigation & Newsletter */}
      <footer className="bg-[#0d0d0d] text-[#eceae4]">
        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-4">
            <p className="text-xl font-bold uppercase tracking-[0.18em]">GAZU</p>
            <p className="text-xs text-[#8f8f8f] mt-2 leading-relaxed max-w-xs">
              Contemporary streetwear &amp; essentials engineered by Sidharth Sharma · Automated smoke checks &amp; 99.9% SLA.
            </p>
          </div>

          <div className="md:col-span-4 flex gap-10 text-[10px] uppercase tracking-[0.14em] text-[#a5a5a5]">
            <div className="space-y-2">
              <p className="text-white font-semibold mb-2">CATEGORIES</p>
              {['MEN', 'WOMEN', 'OUTERWEAR', 'BEAUTY'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => jumpToCategory(cat)}
                  className="block hover:text-white cursor-pointer"
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="space-y-2">
              <p className="text-white font-semibold mb-2">CUSTOMER CARE</p>
              <button
                type="button"
                onClick={() => {
                  setTrackResult(null);
                  setUtilityModal('track');
                }}
                className="block hover:text-white cursor-pointer"
              >
                TRACK ORDER
              </button>
              <button
                type="button"
                onClick={() => setUtilityModal('help')}
                className="block hover:text-white cursor-pointer"
              >
                RETURNS &amp; HELP
              </button>
              <button
                type="button"
                onClick={() => setUtilityModal('login')}
                className="block hover:text-white cursor-pointer"
              >
                {authUser ? 'MY ORDERS' : 'ACCOUNT LOGIN / SIGN UP'}
              </button>
            </div>
          </div>

          <div className="md:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.16em] text-white font-semibold mb-3">
              EARLY ACCESS DROPS
            </p>
            {subscribed ? (
              <p className="text-xs uppercase tracking-[0.14em] text-emerald-400">
                SUBSCRIBED {newsletterEmail} · CODE GAZU10 UNLOCKED ✓
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubscribed(true);
                }}
                className="flex gap-2 w-full"
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="you@gazu.store"
                  className="bg-[#181818] border border-[#303030] px-3.5 py-2 text-xs text-white outline-none focus:border-white flex-1"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-white text-black text-[10px] font-semibold uppercase tracking-[0.14em] hover:bg-[#d8d8d8] transition-colors cursor-pointer"
                >
                  JOIN
                </button>
              </form>
            )}
          </div>
        </div>
      </footer>

      {/* Quick Product Modal with Multi-Slide Gallery + Size/Volume Picker */}
      {inspectProduct && (() => {
        const modalSlides = inspectProduct.slides || [
          { src: inspectProduct.image, label: 'LOOK 01' },
        ];
        const currentModalSlide = modalSlides[inspectSlide] || modalSlides[0];
        const modalSizes = getProductSizes(inspectProduct);
        return (
          <div
            className="fixed inset-0 z-[70] bg-black/75 flex items-center justify-center p-4"
            onClick={() => setInspectProduct(null)}
          >
            <div
              className="w-full max-w-2xl bg-[#eceae4] text-[#111] border border-[#ccc] overflow-hidden max-h-[92vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[4/3] bg-[#dcd9d0] overflow-hidden">
                <img
                  src={currentModalSlide.src}
                  alt={`${inspectProduct.name} — ${currentModalSlide.label}`}
                  className={`w-full h-full object-cover object-top transition-transform duration-500 ${
                    currentModalSlide.macro ? 'scale-[1.7] object-center' : ''
                  }`}
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#0d0d0d]/75 text-[#f4f2ed] text-[9px] uppercase tracking-[0.14em]">
                  {currentModalSlide.label} · {inspectSlide + 1}/{modalSlides.length}
                </span>
                {modalSlides.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous product image"
                      onClick={() =>
                        setInspectSlide(
                          (prev) => (prev - 1 + modalSlides.length) % modalSlides.length
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#f4f2ed]/90 hover:bg-[#0d0d0d] text-[#111] hover:text-white border border-[#ccc] flex items-center justify-center text-lg cursor-pointer"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      aria-label="Next product image"
                      onClick={() =>
                        setInspectSlide((prev) => (prev + 1) % modalSlides.length)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#f4f2ed]/90 hover:bg-[#0d0d0d] text-[#111] hover:text-white border border-[#ccc] flex items-center justify-center text-lg cursor-pointer"
                    >
                      ›
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail Strip */}
              {modalSlides.length > 1 && (
                <div className="grid grid-cols-3 gap-2 p-3 bg-[#e2e0da] border-b border-[#d4d1c9]">
                  {modalSlides.map((s, sIdx) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setInspectSlide(sIdx)}
                      className={`relative aspect-[16/10] overflow-hidden border transition-all cursor-pointer ${
                        inspectSlide === sIdx
                          ? 'border-[#0d0d0d] ring-1 ring-[#0d0d0d]'
                          : 'border-[#c5c2b9] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={s.src}
                        alt={s.label}
                        className={`w-full h-full object-cover object-top ${
                          s.macro ? 'scale-[1.7] object-center' : ''
                        }`}
                      />
                      <span className="absolute bottom-0 inset-x-0 bg-black/65 text-white text-[8px] uppercase tracking-[0.12em] py-0.5 text-center truncate px-1">
                        {s.label.split('·')[0].trim()}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#555]">
                  <span>{inspectProduct.cat} · {inspectProduct.color}</span>
                  <button
                    type="button"
                    onClick={() => setInspectProduct(null)}
                    className="hover:text-black cursor-pointer"
                  >
                    CLOSE
                  </button>
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{inspectProduct.name}</h3>
                  <p className="text-xs text-[#555] mt-1">{inspectProduct.fabric}</p>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#555]">
                      {inspectProduct.sizes ? 'SELECT VOLUME:' : 'SELECT SIZE:'}{' '}
                      <strong className="text-black">{inspectSize}</strong>
                    </span>
                    {!inspectProduct.sizes && (
                      <button
                        type="button"
                        onClick={() => setShowSizeGuide((s) => !s)}
                        className="text-[10px] uppercase tracking-[0.12em] underline text-[#111] cursor-pointer"
                      >
                        {showSizeGuide ? 'HIDE SIZE GUIDE' : 'SIZE GUIDE'}
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {modalSizes.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setInspectSize(sz)}
                        className={`px-3.5 py-1.5 text-xs border transition-colors cursor-pointer ${
                          inspectSize === sz
                            ? 'border-[#0d0d0d] bg-[#0d0d0d] text-white'
                            : 'border-[#c4c1b8] text-[#444] hover:border-black'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>

                  {showSizeGuide && !inspectProduct.sizes && (
                    <div className="mt-3 border border-[#d0cdc4] bg-[#e6e4de] p-3 text-[11px]">
                      <div className="grid grid-cols-4 font-semibold border-b border-[#ccc] pb-1 mb-1">
                        <span>SIZE</span>
                        <span>CHEST</span>
                        <span>LENGTH</span>
                        <span>SHOULDER</span>
                      </div>
                      {SIZE_CHART.map((row) => (
                        <div key={row.size} className="grid grid-cols-4 py-0.5 text-[#444]">
                          <span className="font-semibold text-black">{row.size}</span>
                          <span>{row.chest}</span>
                          <span>{row.length}</span>
                          <span>{row.shoulder}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-[#d4d1c9] flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xl font-bold">&#8377;{inspectProduct.price.toLocaleString()}</span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => toggleWishlist(inspectProduct.id)}
                      className="px-4 py-2.5 border border-[#0d0d0d] text-[10px] font-semibold uppercase tracking-[0.14em] cursor-pointer"
                    >
                      {wishlist.includes(inspectProduct.id) ? 'WISHLISTED ♥' : 'SAVE ♡'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(inspectProduct, inspectSize);
                        setInspectProduct(null);
                      }}
                      className="px-5 py-2.5 bg-[#0d0d0d] hover:bg-[#2a2a2a] text-white text-[10px] font-semibold uppercase tracking-[0.14em] cursor-pointer"
                    >
                      ADD TO CART
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Wishlist Drawer */}
      {wishlistOpen && (
        <div
          className="fixed inset-0 z-[70] bg-black/65 flex justify-end"
          onClick={() => setWishlistOpen(false)}
        >
          <div
            className="w-full max-w-md bg-[#eceae4] text-[#111] border-l border-[#d4d1c9] p-6 h-full overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#d4d1c9] pb-4 mb-5">
              <h3 className="text-xs font-bold uppercase tracking-[0.16em]">
                WISHLIST ({wishlistedItems.length})
              </h3>
              <button
                type="button"
                onClick={() => setWishlistOpen(false)}
                className="text-xs uppercase cursor-pointer"
              >
                CLOSE
              </button>
            </div>
            {wishlistedItems.length === 0 ? (
              <p className="text-xs text-[#666]">Your GAZU wishlist is empty.</p>
            ) : (
              <div className="space-y-3">
                {wishlistedItems.map((item) => (
                  <div
                    key={item.id}
                    className="border border-[#d4d1c9] bg-[#e6e4de] p-3 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 object-cover object-top shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold truncate">{item.name}</p>
                        <p className="text-xs text-[#555]">&#8377;{item.price.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          addToCart(item);
                          setWishlistOpen(false);
                        }}
                        className="px-2.5 py-1 bg-[#0d0d0d] text-white text-[9px] uppercase tracking-[0.12em] cursor-pointer"
                      >
                        MOVE TO CART
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(item.id)}
                        className="text-xs text-[#666] hover:text-black cursor-pointer"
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
      )}

      {/* Full Shopping Cart & Checkout Drawer */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-[70] bg-black/65 flex justify-end"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="w-full max-w-md bg-[#eceae4] text-[#111] border-l border-[#d4d1c9] p-6 flex flex-col justify-between h-full overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#d4d1c9] pb-4 mb-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.16em]">
                  CART ({cartCount})
                </h3>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="text-xs uppercase cursor-pointer"
                >
                  CLOSE
                </button>
              </div>

              {/* Free Shipping Progress Bar */}
              {cart.length > 0 && !checkoutOrder && (
                <div className="mb-4 bg-[#e6e4de] border border-[#d4d1c9] p-3">
                  <p className="text-[10px] uppercase tracking-[0.12em] text-[#333] mb-1.5">
                    {discountedSubtotal >= 999
                      ? 'FREE EXPRESS DELIVERY UNLOCKED ✓'
                      : `ADD ₹${(999 - discountedSubtotal).toLocaleString()} MORE FOR FREE DELIVERY`}
                  </p>
                  <div className="w-full h-1.5 bg-[#d0cdc4] overflow-hidden">
                    <div
                      className="h-full bg-[#0d0d0d] transition-all duration-300"
                      style={{ width: `${Math.min(100, (discountedSubtotal / 999) * 100)}%` }}
                    />
                  </div>
                </div>
              )}

              {checkoutOrder ? (
                <div className="border border-[#0d0d0d] bg-[#e6e4de] p-5 text-xs space-y-3">
                  <p className="font-bold uppercase tracking-[0.14em]">ORDER CONFIRMED ✓</p>
                  <p className="text-[#4a4842]">
                    Tracking ID: <span className="font-semibold text-black">{checkoutOrder.id}</span>
                  </p>
                  <p className="text-[#4a4842]">{checkoutOrder.status}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      setTrackResult({ found: true, order: checkoutOrder });
                      setUtilityModal('track');
                    }}
                    className="px-4 py-2 bg-[#0d0d0d] text-white text-[10px] uppercase tracking-[0.14em] cursor-pointer"
                  >
                    TRACK THIS ORDER →
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <p className="text-xs text-[#666]">Your GAZU bag is empty.</p>
              ) : (
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.key}
                      className="border border-[#d4d1c9] bg-[#e6e4de] p-3 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-14 h-14 object-cover object-top shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold truncate">{item.name}</p>
                          <p className="text-[10px] text-[#666] uppercase">Size {item.size}</p>
                          <p className="text-xs font-medium mt-0.5">
                            &#8377;{(item.price * item.qty).toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.key, -1)}
                          className="w-6 h-6 border border-[#bbb] text-xs cursor-pointer"
                        >
                          -
                        </button>
                        <span className="text-xs w-4 text-center">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.key, 1)}
                          className="w-6 h-6 border border-[#bbb] text-xs cursor-pointer"
                        >
                          +
                        </button>
                        <button
                          type="button"
                          onClick={() => removeCartItem(item.key)}
                          title="Remove item"
                          className="ml-1 text-xs text-[#666] hover:text-black cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && !checkoutOrder && (
              <div className="border-t border-[#d4d1c9] pt-4 space-y-3 mt-4">
                {/* Promo Code Form */}
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (GAZU10)"
                    className="flex-1 bg-white border border-[#ccc] px-3 py-1.5 text-xs outline-none focus:border-black"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 border border-[#0d0d0d] text-[10px] font-semibold uppercase tracking-[0.12em] cursor-pointer"
                  >
                    APPLY
                  </button>
                </form>
                {promoError && <p className="text-[11px] text-red-700">{promoError}</p>}
                {promoApplied && (
                  <div className="flex items-center justify-between text-[11px] text-emerald-700">
                    <span>GAZU10 applied (-&#8377;{discountAmount.toLocaleString()})</span>
                    <button
                      type="button"
                      onClick={() => setPromoApplied(false)}
                      className="underline cursor-pointer"
                    >
                      REMOVE
                    </button>
                  </div>
                )}

                {/* Payment Method */}
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.12em]">
                  <span className="text-[#555]">PAYMENT:</span>
                  <div className="flex gap-1.5">
                    {['UPI', 'CARD', 'COD'].map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`px-2 py-0.5 border cursor-pointer ${
                          paymentMethod === method
                            ? 'border-[#0d0d0d] bg-[#0d0d0d] text-white'
                            : 'border-[#c4c1b8] text-[#444]'
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1 text-xs pt-2 border-t border-[#d4d1c9]">
                  <div className="flex justify-between text-[#555]">
                    <span>Shipping</span>
                    <span>{shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}</span>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="uppercase tracking-[0.12em] font-semibold">TOTAL</span>
                    <span className="text-lg font-bold">&#8377;{finalTotal.toLocaleString()}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  className="w-full py-3 bg-[#0d0d0d] hover:bg-[#2a2a2a] text-white text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
                >
                  PLACE ORDER ({paymentMethod})
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Utility Modals (Login / Orders / Track Order / App / Help / Trust Detail) */}
      {utilityModal && (
        <div
          className="fixed inset-0 z-[70] bg-black/75 flex items-center justify-center p-4"
          onClick={() => setUtilityModal(null)}
        >
          <div
            className="w-full max-w-md bg-[#eceae4] text-[#111] border border-[#ccc] p-6 space-y-4 max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#d4d1c9] pb-3">
              <span className="text-xs font-bold uppercase tracking-[0.16em]">
                {utilityModal === 'login' &&
                  (authUser
                    ? 'MY GAZU ACCOUNT'
                    : authMode === 'signup'
                    ? 'CREATE GAZU ACCOUNT'
                    : 'GAZU MEMBER SIGN IN')}
                {utilityModal === 'track' && 'TRACK YOUR ORDER'}
                {utilityModal === 'app' && 'GAZU MOBILE APP'}
                {utilityModal === 'help' && 'DELIVERY & RETURNS HELP'}
                {utilityModal === 'trust' && trustDetail?.title}
              </span>
              <button
                type="button"
                onClick={() => setUtilityModal(null)}
                className="text-xs uppercase cursor-pointer"
              >
                CLOSE
              </button>
            </div>

            {utilityModal === 'login' &&
              (authUser ? (
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3 text-xs border-b border-[#d4d1c9] pb-3">
                    <div>
                      <p>
                        Signed in as <strong>{authUser.name}</strong>
                      </p>
                      <p className="text-[11px] text-[#555] mt-0.5">{authUser.email}</p>
                      <p className="text-[10px] uppercase tracking-[0.12em] text-emerald-700 mt-1">
                        ● CLIENT SESSION SAVED IN BROWSER
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        signOutMember();
                        setAuthUser(null);
                        setOrders([
                          {
                            id: 'GZU-20489',
                            date: '2026-12-19',
                            items: 'Olive Belted Leather Trench (M)',
                            total: 3899,
                            status: 'Dispatched · Arriving within 48 hours',
                          },
                        ]);
                      }}
                      className="underline text-[#555] hover:text-black cursor-pointer shrink-0"
                    >
                      SIGN OUT
                    </button>
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] mb-2">
                      SAVED ORDERS ({orders.length})
                    </p>
                    {orders.length === 0 ? (
                      <p className="text-xs text-[#555] border border-dashed border-[#c7c4bc] p-3">
                        No orders placed on this account yet. Add items to your cart and checkout to save them here.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {orders.map((ord) => (
                          <div
                            key={ord.id}
                            className="border border-[#d4d1c9] bg-[#e6e4de] p-3 text-xs space-y-1"
                          >
                            <div className="flex justify-between font-semibold">
                              <span>{ord.id}</span>
                              <span>&#8377;{ord.total.toLocaleString()}</span>
                            </div>
                            <p className="text-[#555]">{ord.items}</p>
                            <p className="text-[11px] text-emerald-700">{ord.status}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Auth Mode Tabs */}
                  <div className="grid grid-cols-2 border border-[#ccc] bg-[#e4e1da] p-0.5 text-[11px] font-semibold uppercase tracking-[0.14em]">
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('signin');
                        setAuthError('');
                      }}
                      className={`py-2 transition-colors cursor-pointer ${
                        authMode === 'signin'
                          ? 'bg-[#0d0d0d] text-white'
                          : 'text-[#555] hover:text-black'
                      }`}
                    >
                      SIGN IN
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('signup');
                        setAuthError('');
                      }}
                      className={`py-2 transition-colors cursor-pointer ${
                        authMode === 'signup'
                          ? 'bg-[#0d0d0d] text-white'
                          : 'text-[#555] hover:text-black'
                      }`}
                    >
                      CREATE ACCOUNT
                    </button>
                  </div>

                  <form onSubmit={handleAuthSubmit} className="space-y-3">
                    {authMode === 'signup' && (
                      <div>
                        <label className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#555] mb-1">
                          FULL NAME
                        </label>
                        <input
                          type="text"
                          required
                          value={authForm.name}
                          onChange={(e) =>
                            setAuthForm((p) => ({ ...p, name: e.target.value }))
                          }
                          placeholder="Sidharth Sharma"
                          className="w-full bg-white border border-[#ccc] px-3 py-2 text-xs outline-none focus:border-black"
                        />
                      </div>
                    )}

                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#555] mb-1">
                        EMAIL ADDRESS
                      </label>
                      <input
                        type="email"
                        required
                        value={authForm.email}
                        onChange={(e) =>
                          setAuthForm((p) => ({ ...p, email: e.target.value }))
                        }
                        placeholder="you@example.com"
                        className="w-full bg-white border border-[#ccc] px-3 py-2 text-xs outline-none focus:border-black"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#555] mb-1">
                        PASSWORD
                      </label>
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={authForm.password}
                        onChange={(e) =>
                          setAuthForm((p) => ({ ...p, password: e.target.value }))
                        }
                        placeholder="Minimum 6 characters"
                        className="w-full bg-white border border-[#ccc] px-3 py-2 text-xs outline-none focus:border-black"
                      />
                    </div>

                    {authMode === 'signup' && (
                      <div>
                        <label className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#555] mb-1">
                          CONFIRM PASSWORD
                        </label>
                        <input
                          type="password"
                          required
                          minLength={6}
                          value={authForm.confirmPassword}
                          onChange={(e) =>
                            setAuthForm((p) => ({ ...p, confirmPassword: e.target.value }))
                          }
                          placeholder="Re-enter password"
                          className="w-full bg-white border border-[#ccc] px-3 py-2 text-xs outline-none focus:border-black"
                        />
                      </div>
                    )}

                    {authError && (
                      <p className="text-xs text-[#b8161b] border border-[#b8161b]/35 bg-[#b8161b]/10 px-3 py-2">
                        {authError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={authSubmitting}
                      className="w-full py-2.5 bg-[#0d0d0d] hover:bg-[#222] disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer transition-colors"
                    >
                      {authSubmitting
                        ? 'VERIFYING...'
                        : authMode === 'signup'
                        ? 'CREATE ACCOUNT & SIGN IN'
                        : 'SIGN IN TO GAZU'}
                    </button>
                  </form>

                  {authMode === 'signin' && (
                    <div className="border-t border-[#d4d1c9] pt-3 flex items-center justify-between gap-2 text-[11px] text-[#555]">
                      <span>
                        Demo: <code className="font-mono text-black">{DEMO_MEMBER.email}</code>
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setAuthError('');
                          setAuthForm({
                            name: '',
                            email: DEMO_MEMBER.email,
                            password: DEMO_MEMBER.password,
                            confirmPassword: '',
                          });
                        }}
                        className="underline font-semibold text-black hover:text-[#555] cursor-pointer shrink-0"
                      >
                        FILL DEMO ACCOUNT
                      </button>
                    </div>
                  )}
                </div>
              ))}

            {utilityModal === 'track' && (
              <div className="space-y-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={trackId}
                    onChange={(e) => setTrackId(e.target.value)}
                    placeholder="Enter Order ID (e.g. GZU-20489)"
                    className="flex-1 bg-white border border-[#ccc] px-3 py-2 text-xs outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleTrackLookup}
                    className="px-4 py-2 bg-[#0d0d0d] text-white text-[10px] font-semibold uppercase tracking-[0.14em] cursor-pointer"
                  >
                    TRACK
                  </button>
                </div>
                {trackResult &&
                  (trackResult.found ? (
                    <div className="border border-[#d4d1c9] bg-[#e6e4de] p-3 text-xs space-y-1">
                      <p className="font-semibold">Order {trackResult.order.id}</p>
                      <p className="text-[#555]">{trackResult.order.items}</p>
                      <p className="text-emerald-700 font-medium">{trackResult.order.status}</p>
                    </div>
                  ) : (
                    <p className="text-xs text-red-700">{trackResult.message}</p>
                  ))}
              </div>
            )}

            {utilityModal === 'app' && (
              <div className="space-y-4">
                <p className="text-xs leading-relaxed text-[#444]">
                  Get early drops, instant restock notifications, and one-tap checkout on iOS &amp; Android.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText('https://gazu.store/app');
                        setAppCopied(true);
                      } catch {
                        setAppCopied(true);
                      }
                    }}
                    className="px-4 py-2 bg-[#0d0d0d] text-white text-[10px] font-semibold uppercase tracking-[0.14em] cursor-pointer"
                  >
                    {appCopied ? 'APP LINK COPIED ✓' : 'COPY IOS / ANDROID LINK'}
                  </button>
                </div>
              </div>
            )}

            {utilityModal === 'help' && (
              <div className="space-y-4 text-xs text-[#444]">
                <div className="space-y-1.5">
                  <p>• Free Express Shipping on orders above &#8377;999 (or promo code GAZU10).</p>
                  <p>• Hassle-free 15-day size exchange or doorstep pickup return.</p>
                </div>
                {supportSent ? (
                  <p className="text-emerald-700 font-semibold">
                    Support ticket logged! We will reply within 2 hours.
                  </p>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSupportSent(true);
                    }}
                    className="space-y-2 border-t border-[#d4d1c9] pt-3"
                  >
                    <input
                      type="text"
                      required
                      placeholder="Need help with sizing or an order?"
                      className="w-full bg-white border border-[#ccc] px-3 py-2 text-xs outline-none"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#0d0d0d] text-white text-[10px] font-semibold uppercase tracking-[0.14em] cursor-pointer"
                    >
                      SEND SUPPORT REQUEST
                    </button>
                  </form>
                )}
              </div>
            )}

            {utilityModal === 'trust' && trustDetail && (
              <p className="text-xs leading-relaxed text-[#444]">{trustDetail.detail}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
