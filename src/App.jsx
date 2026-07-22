import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  MapPin, ShoppingCart, Phone, Menu as MenuIcon, X, Plus, Minus, Trash2, 
  Home, Info, Image as ImageIcon, MessageSquare, Star, 
  Navigation, Clock, Utensils, ArrowRight, ShieldCheck, 
  Settings, CheckCircle2, LayoutDashboard, List, Wallet, Award, CreditCard, Smartphone, ZoomIn, ChevronDown, Send, User, ThumbsUp
} from 'lucide-react';

// ============================================================================
// GLOBAL CSS FOR 3D ANIMATIONS & STYLISH TEXT
// ============================================================================
const global3DCss = `
  .text-3d-title {
    color: #ef4444;
    text-shadow: 1px 1px 0px #991b1b, 2px 2px 0px #7f1d1d, 3px 3px 4px rgba(0,0,0,0.4);
    letter-spacing: 0.05em;
  }
  
  .animate-float {
    animation: float 6s ease-in-out infinite;
  }
  
  .animate-float-delayed {
    animation: float 6s ease-in-out 3s infinite;
  }
  
  @keyframes float {
    0% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-15px) rotate(1.5deg); }
    100% { transform: translateY(0px) rotate(0deg); }
  }
  
  .card-3d-hover {
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    transform-style: preserve-3d;
  }
  
  .card-3d-hover:hover {
    transform: translateY(-10px) scale(1.02);
    box-shadow: 0 25px 40px -15px rgba(0, 0, 0, 0.2), 0 0 20px rgba(220, 38, 38, 0.05);
  }
  
  .btn-3d {
    transition: all 0.2s ease;
    box-shadow: 0 6px 0px rgba(0,0,0,0.2);
    transform: translateY(0);
  }
  
  .btn-3d:active {
    transform: translateY(6px);
    box-shadow: 0 0px 0px rgba(0,0,0,0.2);
  }
`;

// ============================================================================
// BULLETPROOF GLOBAL WHATSAPP NUMBER
// ============================================================================
const GLOBAL_WHATSAPP_NUMBER = "923004506277"; 

// ============================================================================
// CLEAN IMAGE LOGO COMPONENT
// ============================================================================
const LogoComponent = ({ size = "medium" }) => {
  const sizeClasses = size === "small" ? "w-14 h-14" : size === "large" ? "w-72 h-72 md:w-80 md:h-80" : "w-16 h-16";
  
  return (
    <div className={`${sizeClasses} rounded-full border-4 border-zinc-200 flex items-center justify-center shadow-[0_10px_20px_rgba(0,0,0,0.3)] overflow-hidden shrink-0 transition-transform duration-300 hover:scale-105 bg-zinc-900`}>
      <img 
        src="/logo.jpg" 
        alt="Little Chef" 
        className="w-full h-full object-cover"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80";
        }}
      />
    </div>
  );
};

// ============================================================================
// INLINE CUSTOM SOCIAL ICONS
// ============================================================================
const FacebookIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

// ============================================================================
// BUSINESS GENERAL INFORMATION
// ============================================================================
const BUSINESS_INFO = {
  name: "Little Chef",
  fullName: "Al Sheikh Little Chef",
  tagline: "Your Always Favorite",
  address: "Near Lala Dahi Bhallay, Karim Park, Lahore, Pakistan",
  whatsapp: "0300-4506277",
  timing: "11:00 AM to 4:00 AM",
  discount: "10% Discount For Schools, Colleges & Universities",
  facebook: "https://www.facebook.com/share/1J8iY8cscz/",
  instagram: "https://www.instagram.com/littlechefpk",
  mapsLink: "https://maps.app.goo.gl/dWMiY2M8Qnn1nydf8?g_st=awb"
};

const BRANCHES = [
  {
    id: "karim_park",
    name: "Karim Park (Main Branch)",
    address: "Near Lala Dahi Bhallay, Karim Park, Lahore",
    mapsLink: "https://maps.app.goo.gl/dWMiY2M8Qnn1nydf8?g_st=awb",
    whatsapp: "0300-4506277",
    rawWhatsapp: "923004506277",
    contacts: [
      { name: "Wahab Saeed", phone: "0302-4506777", raw: "03024506777" },
      { name: "M. Salman", phone: "0300-4506277", raw: "03004506277" }
    ],
    payments: [
      { provider: "EasyPaisa", name: "Wahab Saeed", number: "0300-4506277" },
      { provider: "JazzCash", name: "M. Salman", number: "0300-4506277" }
    ]
  },
  {
    id: "islampura",
    name: "Islampura Branch",
    address: "Abdali Road, Islampura, Lahore",
    mapsLink: "https://maps.app.goo.gl/QRC2AxiwvEbJWA1bA",
    whatsapp: "0307-4082396",
    rawWhatsapp: "923074082396",
    contacts: [
      { name: "Local Sim Helpline", phone: "0307-4082396", raw: "03074082396" }
    ]
  },
  {
    id: "shad_bagh",
    name: "Shad Bagh Branch",
    address: "Shad Bagh, Lahore",
    mapsLink: "https://maps.app.goo.gl/ygNUepNST8ZxWAuZ7",
    whatsapp: "0304-4072498",
    rawWhatsapp: "923044072498",
    contacts: [
      { name: "Local Sim Helpline", phone: "0304-4072498", raw: "03044072498" }
    ]
  },
  {
    id: "dha_phase_1",
    name: "DHA Phase 1 Branch",
    address: "78 H Block Commercial Area, Sector H, DHA Phase 1, Lahore",
    mapsLink: "https://maps.app.goo.gl/8QyV6oVho7LEw6d29?g_st=ac",
    contacts: [] 
  }
];

// ============================================================================
// OFFICIAL PRINTED MENU CARDS IMAGES
// ============================================================================
const MENU_CARDS = [
  {
    id: "card_deals",
    title: "Official Deals & Special Platters",
    subtitle: "Includes Platter, Deals 1 to 5 and Booking Info",
    image: "/menu_deals.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "card_main",
    title: "Full Bar-B-Q, Sajji, Karahi & Tawa Menu",
    subtitle: "Complete Desi Cuisine Price List",
    image: "/menu_main.jpg",
    fallbackImage: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80"
  }
];

// INITIAL REVIEWS DATA
const INITIAL_REVIEWS = [
  {
    id: 1,
    name: "Usman Ali",
    rating: 5,
    orderType: "Delivery",
    date: "2 days ago",
    comment: "The Balochi Sajji was extremely juicy and fresh! Fast delivery to Karim Park area."
  },
  {
    id: 2,
    name: "Hamza Sheikh",
    rating: 5,
    orderType: "Dine-In",
    date: "1 week ago",
    comment: "Best Malai Boti and Chicken Karahi in Lahore. Taste is 10/10."
  },
  {
    id: 3,
    name: "Bilal Ahmed",
    rating: 4,
    orderType: "Takeaway",
    date: "2 weeks ago",
    comment: "Very hygienic packaging and friendly staff. Highly recommended Little Chef!"
  }
];

// ============================================================================
// COMPLETE INTEGRATED MENU
// ============================================================================
const INITIAL_MENU = [
  // --- PIZZAS ---
  { id: "pizza_tikka", name: "Chicken Tikka Pizza", category: "Pizzas", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Small 7"', price: 500 }, { name: 'Medium 10"', price: 950 }, { name: 'Large 13"', price: 1500 }] },
  { id: "pizza_fajita", name: "Chicken Fajita Pizza", category: "Pizzas", image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Small 7"', price: 500 }, { name: 'Medium 10"', price: 950 }, { name: 'Large 13"', price: 1500 }] },
  { id: "pizza_bbq", name: "Bar B.Q Pizza", category: "Pizzas", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Small 7"', price: 500 }, { name: 'Medium 10"', price: 950 }, { name: 'Large 13"', price: 1500 }] },

  // --- BURGERS ---
  { id: "burger_zinger", name: "Zinger Burger", category: "Burgers", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80", price: 320 },
  { id: "burger_grill", name: "Grill Burger", category: "Burgers", image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80", price: 350 },

  // --- BAR-B-Q ---
  { id: "bbq_1", name: "Nablets", category: "Bar-B-Q", image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Regular', price: 280 }, { name: 'Quarter', price: 430 }, { name: 'Half', price: 850 }, { name: 'Full (kg)', price: 1700 }] },
  { id: "bbq_2", name: "Chicken Tikka", category: "Bar-B-Q", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Regular', price: 250 }, { name: 'Quarter', price: 380 }, { name: 'Half', price: 750 }, { name: 'Full (kg)', price: 1500 }] },
  { id: "bbq_3", name: "Malai Boti", category: "Bar-B-Q", image: "https://images.unsplash.com/photo-1628294895950-9805252327bc?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Regular', price: 300 }, { name: 'Quarter', price: 450 }, { name: 'Half', price: 900 }, { name: 'Full (kg)', price: 1800 }] },

  // --- BALOCHI SAJJI ---
  { id: "sajji_1", name: "Sajji", category: "Balochi Sajji", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Quarter Leg', price: 700 }, { name: 'Quarter Chest', price: 750 }, { name: 'Half', price: 1200 }, { name: 'Full (kg)', price: 2400 }] },

  // --- KARAHI ---
  { id: "karahi_1", name: "Mutton Karahi", category: "Karahi", image: "https://images.unsplash.com/photo-1601050690597-df056fb49785?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Half (kg)', price: 1899 }, { name: 'Full (kg)', price: 3799 }] },
  { id: "karahi_3", name: "Chicken Karahi", category: "Karahi", image: "https://images.unsplash.com/photo-1601050690597-df056fb49785?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Half (kg)', price: 999 }, { name: 'Full (kg)', price: 1799 }] },

  // --- DEALS ---
  { id: "deal_1", name: "DEAL 1", category: "Deals", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80", desc: "Malai Boti 3 Pcs, Kastoori Boti 3 Pcs, 2 Kabab, Roghani Naan, Regular Drink", price: 850 },
  { id: "deal_2", name: "DEAL 2", category: "Deals", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80", desc: "Quarter Leg Sajji, Nebletts 6 Pcs, 2 Reshmi Kabab, 2 Regular Drinks", price: 1400 }
];

const CATEGORIES = [...new Set(INITIAL_MENU.map(item => item.category))];

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const [zoomedImage, setZoomedImage] = useState(null); 
  const [menuItems] = useState(INITIAL_MENU);
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);

  useEffect(() => {
    document.title = `${BUSINESS_INFO.name} | ${BUSINESS_INFO.tagline}`;
  }, []);

  const addToCart = (item, variant = null) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id && i.variant?.name === variant?.name);
      if (existing) {
        return prev.map(i => i === existing ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { 
        ...item, 
        variant, 
        cartId: Date.now() + Math.random(), 
        qty: 1, 
        activePrice: variant ? variant.price : item.price 
      }];
    });
    setIsCartOpen(true);
  };

  const updateCartQty = (cartId, delta) => {
    setCart(prev => prev.map(item => {
      if (item.cartId === cartId) {
        const newQty = item.qty + delta;
        return newQty > 0 ? { ...item, qty: newQty } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const removeFromCart = (cartId) => {
    setCart(prev => prev.filter(item => item.cartId !== cartId));
  };

  const addReview = (newReview) => {
    setReviews(prev => [newReview, ...prev]);
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.activePrice * item.qty), 0);

  const navigateTo = (page) => {
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 selection:bg-red-500 selection:text-white">
      <style>{global3DCss}</style>

      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-md border-b border-zinc-200">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => navigateTo('home')}>
            <LogoComponent size="small" />
            <div className="flex flex-col justify-center">
              <h1 className="text-2xl font-black tracking-widest uppercase leading-none text-3d-title group-hover:scale-105 transition-transform duration-300">
                Little Chef
              </h1>
              <p className="text-[9px] sm:text-[10px] font-black text-amber-500 uppercase tracking-[0.25em] mt-1 drop-shadow-sm">
                Your Always Favorite
              </p>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-7 font-bold text-sm uppercase tracking-wide">
            <button onClick={() => navigateTo('home')} className={`hover:text-red-600 hover:-translate-y-0.5 transition-all ${currentPage === 'home' ? 'text-red-600' : 'text-zinc-600'}`}>Home</button>
            <button onClick={() => navigateTo('menu')} className={`hover:text-red-600 hover:-translate-y-0.5 transition-all ${currentPage === 'menu' ? 'text-red-600' : 'text-zinc-600'}`}>Menu</button>
            <button onClick={() => navigateTo('menucards')} className={`hover:text-red-600 hover:-translate-y-0.5 transition-all ${currentPage === 'menucards' ? 'text-red-600 font-black' : 'text-zinc-600'}`}>Menu Cards</button>
            <button onClick={() => navigateTo('reviews')} className={`hover:text-red-600 hover:-translate-y-0.5 transition-all ${currentPage === 'reviews' ? 'text-red-600 font-black' : 'text-zinc-600'}`}>Reviews</button>
            <button onClick={() => navigateTo('branches')} className={`hover:text-red-600 hover:-translate-y-0.5 transition-all ${currentPage === 'branches' ? 'text-red-600' : 'text-zinc-600'}`}>Branches</button>
            <button onClick={() => navigateTo('about')} className={`hover:text-red-600 hover:-translate-y-0.5 transition-all ${currentPage === 'about' ? 'text-red-600' : 'text-zinc-600'}`}>About</button>
          </nav>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsCallModalOpen(true)}
              className="hidden sm:flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-xl font-black text-sm btn-3d hover:bg-red-100 border-b-4 border-red-300 active:border-b"
            >
              <Phone size={16} /> Call Sim
            </button>
            <a href={`https://wa.me/${GLOBAL_WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" 
               className="hidden sm:flex items-center gap-2 bg-green-500 border border-green-600 text-white px-4 py-2 rounded-xl font-black text-sm btn-3d hover:bg-green-600 border-b-4 border-green-700 active:border-b">
              <MessageSquare size={16} /> WhatsApp
            </a>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-zinc-700 hover:text-red-600 btn-3d bg-zinc-100 rounded-full hover:bg-red-50 border border-zinc-200 border-b-4 active:border-b"
            >
              <ShoppingCart size={20} />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full shadow-md border-2 border-white">
                  {cart.length}
                </span>
              )}
            </button>
            <button className="lg:hidden p-2 text-zinc-700" onClick={() => setIsMobileMenuOpen(true)}>
              <MenuIcon size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-zinc-900/60 backdrop-blur-sm flex justify-end">
          <div className="w-[80%] max-w-sm bg-white h-full shadow-[inset_10px_0_20px_rgba(0,0,0,0.1)] flex flex-col animate-in slide-in-from-right-full duration-300">
            <div className="p-4 border-b border-zinc-100 flex justify-between items-center bg-zinc-50 shadow-sm z-10">
              <span className="font-black text-xl text-red-600 text-3d-title">Menu Navigation</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-white rounded-full shadow-md text-zinc-500 hover:text-red-600">
                <X size={20} />
              </button>
            </div>
            <div className="p-4 flex flex-col gap-3 font-black text-lg text-zinc-700 overflow-y-auto">
              <button onClick={() => navigateTo('home')} className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-100 text-left"><Home size={22}/> Home</button>
              <button onClick={() => navigateTo('menu')} className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-100 text-left"><Utensils size={22}/> Full Digital Menu</button>
              <button onClick={() => navigateTo('menucards')} className="flex items-center gap-4 p-4 rounded-2xl bg-red-50 border border-red-100 text-red-600 text-left"><ImageIcon size={22}/> Official Menu Cards</button>
              <button onClick={() => navigateTo('reviews')} className="flex items-center gap-4 p-4 rounded-2xl bg-amber-50 border border-amber-100 text-amber-700 text-left"><Star size={22}/> Customer Reviews</button>
              <button onClick={() => navigateTo('branches')} className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-100 text-left"><MapPin size={22}/> Our Outlets</button>
              <button onClick={() => navigateTo('about')} className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-100 text-left"><Info size={22}/> About Us</button>
            </div>
            <div className="mt-auto p-6 bg-zinc-100 border-t border-zinc-200">
              <a href={`https://wa.me/${GLOBAL_WHATSAPP_NUMBER}`} className="flex items-center justify-center gap-2 bg-[#25D366] text-white p-4 rounded-2xl font-black text-lg shadow-lg">
                <MessageSquare size={22} /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      )}

      {/* PAGE CONTENT */}
      <main className="min-h-[80vh]">
        {currentPage === 'home' && <HomePage navigateTo={navigateTo} openCallModal={() => setIsCallModalOpen(true)} onZoomImage={setZoomedImage} />}
        {currentPage === 'menu' && <MenuPage menuItems={menuItems} addToCart={addToCart} onZoomImage={setZoomedImage} />}
        {currentPage === 'menucards' && <MenuCardsPage onZoomImage={setZoomedImage} />}
        {currentPage === 'reviews' && <ReviewsPage reviews={reviews} onAddReview={addReview} />}
        {currentPage === 'gallery' && <GalleryPage menuItems={menuItems} addToCart={addToCart} onZoomImage={setZoomedImage} />}
        {currentPage === 'branches' && <BranchesPage />}
        {currentPage === 'about' && <AboutPage />}
      </main>

      {/* FOOTER */}
      <footer className="bg-zinc-950 text-zinc-300 pt-16 pb-8 border-t-[8px] border-red-600 relative overflow-hidden">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10 relative z-10">
          <div className="card-3d-hover bg-zinc-900/50 p-6 rounded-3xl border border-zinc-800">
            <div className="flex items-center gap-3 mb-6">
              <LogoComponent size="small" />
              <div>
                <h2 className="text-xl font-black text-white uppercase leading-none">Little Chef</h2>
                <p className="text-[10px] font-bold text-amber-500 uppercase tracking-widest mt-1">Your Always Favorite</p>
              </div>
            </div>
            <p className="text-sm text-zinc-400 mb-6 leading-relaxed font-medium">
              Premium fresh and authentic Desi cuisine, Balochi Sajji, BBQ, and Tawa items delivered fresh in Lahore.
            </p>
            <div className="flex gap-4">
              <a href={BUSINESS_INFO.facebook} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                <FacebookIcon />
              </a>
              <a href={BUSINESS_INFO.instagram} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-all">
                <InstagramIcon />
              </a>
              <a href={BUSINESS_INFO.mapsLink} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center hover:bg-green-600 hover:text-white transition-all">
                <MapPin size={22} />
              </a>
            </div>
          </div>
          
          <div className="p-4">
            <h3 className="text-white font-black text-lg mb-6 flex items-center gap-2 uppercase tracking-wide"><Navigation size={18} className="text-red-500"/> Quick Links</h3>
            <ul className="space-y-4 text-sm font-bold">
              <li><button onClick={() => navigateTo('home')} className="hover:text-red-500 transition-all">Home</button></li>
              <li><button onClick={() => navigateTo('menu')} className="hover:text-red-500 transition-all">Order Online</button></li>
              <li><button onClick={() => navigateTo('menucards')} className="hover:text-red-500 transition-all text-amber-400">Official Menu Cards</button></li>
              <li><button onClick={() => navigateTo('reviews')} className="hover:text-red-500 transition-all text-yellow-400">Customer Reviews</button></li>
              <li><button onClick={() => navigateTo('branches')} className="hover:text-red-500 transition-all">Our Branches</button></li>
            </ul>
          </div>

          <div className="p-4">
            <h3 className="text-white font-black text-lg mb-6 flex items-center gap-2 uppercase tracking-wide"><MapPin size={18} className="text-red-500"/> Karim Park (Main)</h3>
            <ul className="space-y-5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-red-500 mt-1" />
                <span className="font-medium">{BRANCHES[0].address}</span>
              </li>
              <li className="flex flex-col gap-2">
                <span className="text-xs text-zinc-500 font-black block uppercase tracking-widest border-b border-zinc-800 pb-2">Local Sim Helpline:</span>
                {BRANCHES[0].contacts.map((contact, i) => (
                  <a key={i} href={`tel:${contact.raw}`} className="flex items-center gap-3 text-zinc-300 hover:text-white">
                    <Smartphone size={14} className="text-red-500" />
                    <span>{contact.name}: <strong>{contact.phone}</strong></span>
                  </a>
                ))}
              </li>
            </ul>
          </div>

          <div className="p-4">
            <h3 className="text-white font-black text-lg mb-6 flex items-center gap-2 uppercase tracking-wide"><Wallet size={18} className="text-red-500" /> Bank Transfers</h3>
            <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl space-y-4">
              {BRANCHES[0].payments.map((p, i) => (
                <div key={i} className="flex justify-between items-center text-xs border-b border-zinc-800/50 pb-2 last:border-0 last:pb-0">
                  <div>
                    <span className="font-black text-white block">{p.provider}</span>
                    <span className="text-[10px] text-zinc-400 font-bold uppercase">{p.name}</span>
                  </div>
                  <span className="font-black text-red-500 select-all">{p.number}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-zinc-800 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-500 font-bold">
          <p>&copy; {new Date().getFullYear()} {BUSINESS_INFO.fullName}. All rights reserved.</p>
        </div>
      </footer>

      {/* CALL MODAL */}
      {isCallModalOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-md" onClick={() => setIsCallModalOpen(false)}></div>
          <div className="bg-white rounded-[2rem] p-8 max-w-sm w-full relative z-10 shadow-2xl">
            <button onClick={() => setIsCallModalOpen(false)} className="absolute top-5 right-5 text-zinc-400 hover:text-red-500 bg-zinc-100 p-2 rounded-full">
              <X size={20}/>
            </button>
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-red-600 mx-auto mb-6">
              <Phone size={28} />
            </div>
            <h3 className="font-black text-2xl text-zinc-900 mb-2 text-center">Call Local Sim</h3>
            <div className="space-y-3 mt-6">
              {BRANCHES[0].contacts.map((contact, i) => (
                <a key={i} href={`tel:${contact.raw}`} className="flex items-center justify-between p-4 bg-zinc-50 hover:bg-red-50 rounded-2xl border font-bold text-sm">
                  <span>{contact.name}</span>
                  <span className="text-red-600 flex items-center gap-2">{contact.phone} <Phone size={14}/></span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* IMAGE PREVIEW LIGHTBOX */}
      {zoomedImage && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-zinc-950/90 backdrop-blur-xl" onClick={() => setZoomedImage(null)}></div>
          <div className="bg-white rounded-3xl overflow-hidden max-w-5xl w-full relative z-10 shadow-2xl border border-zinc-800">
            <button onClick={() => setZoomedImage(null)} className="absolute top-4 right-4 bg-black/60 text-white p-3 rounded-full hover:bg-red-600 transition z-20">
              <X size={24}/>
            </button>
            <div className="relative w-full max-h-[85vh] bg-zinc-900 flex items-center justify-center p-2 overflow-auto">
              <img 
                src={zoomedImage} 
                alt="Zoomed View" 
                className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-2xl"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80";
                }} 
              />
            </div>
          </div>
        </div>
      )}

      {/* CART DRAWER */}
      {isCartOpen && (
        <CartDrawer cart={cart} close={() => setIsCartOpen(false)} updateQty={updateCartQty} remove={removeFromCart} total={cartTotal} />
      )}
    </div>
  );
}

// ============================================================================
// PAGES
// ============================================================================

function HomePage({ navigateTo, openCallModal, onZoomImage }) {
  return (
    <div className="animate-in fade-in duration-700">
      <section className="relative bg-zinc-950 text-white overflow-hidden min-h-[85vh] flex items-center">
        <div className="container mx-auto px-4 py-20 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-800/80 border border-zinc-700 text-yellow-400 text-xs font-black uppercase tracking-widest">
              <Star size={14} fill="currentColor" /> The Grill Master Experience
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black leading-[1.05] tracking-tighter">
              Fresh, Delicious & <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500">Authentic</span> Desi Grill
            </h1>
            
            <p className="text-lg md:text-xl text-zinc-300 font-semibold max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Experience the best Balochi Sajji, Karahi, Kabab and Bar-B-Q in Lahore. Prepared fresh, delivered hot!
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start pt-4">
              <button onClick={() => navigateTo('menu')} className="w-full sm:w-auto px-8 py-4 bg-red-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-red-600/30 flex items-center justify-center gap-3 btn-3d">
                Order Online <ArrowRight size={22} />
              </button>
              <button onClick={() => navigateTo('menucards')} className="w-full sm:w-auto px-8 py-4 bg-amber-500 hover:bg-amber-600 text-zinc-950 rounded-2xl font-black text-lg shadow-xl flex items-center justify-center gap-2 btn-3d">
                <ImageIcon size={20}/> View Printed Menu Cards
              </button>
            </div>
          </div>
          
          <div className="hidden lg:flex justify-center relative">
            <LogoComponent size="large" />
          </div>
        </div>
      </section>

      {/* FEATURED PRINTED MENU CARDS SHOWCASE */}
      <section className="py-16 bg-zinc-100 border-b border-zinc-200">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-black text-zinc-900 uppercase tracking-tight mb-3">Official Menu Cards</h2>
          <p className="text-zinc-600 font-semibold mb-8">View or zoom into our original paper menu cards!</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {MENU_CARDS.map(card => (
              <div key={card.id} className="bg-white p-4 rounded-3xl shadow-lg border border-zinc-200 card-3d-hover text-left">
                <div className="h-64 rounded-2xl overflow-hidden bg-zinc-900 relative cursor-pointer" onClick={() => onZoomImage(card.image)}>
                  <img 
                    src={card.image} 
                    alt={card.title} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                    onError={(e) => { e.target.onerror = null; e.target.src = card.fallbackImage; }}
                  />
                  <div className="absolute bottom-3 right-3 bg-black/70 text-white p-2 rounded-xl text-xs font-bold flex items-center gap-1">
                    <ZoomIn size={14}/> Click to Zoom
                  </div>
                </div>
                <h3 className="font-black text-lg mt-4 text-zinc-900">{card.title}</h3>
                <p className="text-xs text-zinc-500 font-medium">{card.subtitle}</p>
              </div>
            ))}
          </div>
          <button onClick={() => navigateTo('menucards')} className="mt-8 px-8 py-3 bg-zinc-900 text-white font-bold rounded-2xl hover:bg-red-600 transition shadow-md">
            Open Menu Cards Section
          </button>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// OFFICIAL PRINTED MENU CARDS PAGE
// ============================================================================
function MenuCardsPage({ onZoomImage }) {
  return (
    <div className="py-16 bg-zinc-50 min-h-screen animate-in fade-in">
      <div className="container mx-auto px-4 max-w-5xl text-center">
        <div className="mb-12">
          <span className="bg-red-100 text-red-700 text-xs font-black uppercase px-4 py-1.5 rounded-full tracking-widest">Printed Menu</span>
          <h1 className="text-4xl md:text-5xl font-black text-zinc-900 mt-3 mb-4 uppercase tracking-tight text-3d-title">Official Menu Cards</h1>
          <p className="text-zinc-600 font-semibold max-w-xl mx-auto">Click on any image to view in full resolution.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {MENU_CARDS.map((card) => (
            <div key={card.id} className="bg-white rounded-[2rem] p-6 shadow-xl border border-zinc-200 card-3d-hover text-left flex flex-col justify-between">
              <div>
                <div 
                  className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-900 cursor-pointer group mb-6 border border-zinc-100"
                  onClick={() => onZoomImage(card.image)}
                >
                  <img 
                    src={card.image} 
                    alt={card.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => { e.target.onerror = null; e.target.src = card.fallbackImage; }}
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                    <span className="bg-white/90 text-zinc-900 font-black px-4 py-2 rounded-xl text-xs flex items-center gap-2 shadow-2xl group-hover:scale-110 transition-transform">
                      <ZoomIn size={16}/> View Full Resolution
                    </span>
                  </div>
                </div>
                <h3 className="font-black text-2xl text-zinc-900 mb-2">{card.title}</h3>
                <p className="text-sm text-zinc-500 font-medium leading-relaxed">{card.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// CUSTOMER REVIEWS PAGE & SYSTEM
// ============================================================================
function ReviewsPage({ reviews, onAddReview }) {
  const [form, setForm] = useState({ name: '', orderType: 'Delivery', rating: 5, comment: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.comment) return;
    
    onAddReview({
      id: Date.now(),
      name: form.name,
      orderType: form.orderType,
      rating: Number(form.rating),
      comment: form.comment,
      date: "Just now"
    });

    setForm({ name: '', orderType: 'Delivery', rating: 5, comment: '' });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const avgRating = (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <div className="py-16 bg-zinc-50 min-h-screen animate-in fade-in">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-12">
          <span className="bg-yellow-100 text-yellow-800 text-xs font-black uppercase px-4 py-1.5 rounded-full tracking-widest">Feedback & Ratings</span>
          <h1 className="text-4xl md:text-5xl font-black text-zinc-900 mt-3 mb-4 uppercase tracking-tight text-3d-title">Customer Reviews</h1>
          <div className="flex items-center justify-center gap-2 text-2xl font-black text-zinc-800">
            <span className="text-amber-500 text-3xl flex items-center gap-1"><Star fill="currentColor" size={28}/> {avgRating}</span>
            <span className="text-zinc-400 font-normal">/ 5.0 ({reviews.length} reviews)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* REVIEW FORM */}
          <div className="lg:col-span-1 bg-white p-8 rounded-[2rem] shadow-xl border border-zinc-200 h-fit">
            <h2 className="text-2xl font-black text-zinc-900 mb-6 flex items-center gap-2">
              <MessageSquare className="text-red-600"/> Leave a Review
            </h2>

            {submitted && (
              <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-2xl text-xs font-bold mb-6 flex items-center gap-2">
                <CheckCircle2 size={18}/> Thank you! Your review has been published.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-zinc-600 mb-2">Your Name</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Enter your full name" className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-red-500" />
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-zinc-600 mb-2">Dining Type</label>
                <select value={form.orderType} onChange={(e) => setForm({ ...form, orderType: e.target.value })} className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm font-bold outline-none">
                  <option value="Delivery">Home Delivery</option>
                  <option value="Dine-In">Dine-In Restaurant</option>
                  <option value="Takeaway">Takeaway</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-zinc-600 mb-2">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button type="button" key={star} onClick={() => setForm({ ...form, rating: star })} className="p-1 text-2xl transition-transform hover:scale-125">
                      <Star fill={star <= form.rating ? "#eab308" : "none"} className={star <= form.rating ? "text-yellow-500" : "text-zinc-300"} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-zinc-600 mb-2">Your Feedback</label>
                <textarea required rows="4" value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} placeholder="Write your dining experience..." className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-sm font-bold outline-none resize-none"></textarea>
              </div>

              <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-4 rounded-xl text-base btn-3d flex items-center justify-center gap-2">
                <Send size={18}/> Submit Review
              </button>
            </form>
          </div>

          {/* REVIEWS LIST */}
          <div className="lg:col-span-2 space-y-6">
            {reviews.map((r) => (
              <div key={r.id} className="bg-white p-6 rounded-3xl shadow-sm border border-zinc-200 card-3d-hover">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-red-50 text-red-600 rounded-full flex items-center justify-center font-black text-lg">
                      <User size={20}/>
                    </div>
                    <div>
                      <h3 className="font-black text-lg text-zinc-900">{r.name}</h3>
                      <span className="text-xs font-bold text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded">{r.orderType} • {r.date}</span>
                    </div>
                  </div>
                  <div className="flex text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill={i < r.rating ? "currentColor" : "none"} className={i < r.rating ? "text-yellow-500" : "text-zinc-200"} />
                    ))}
                  </div>
                </div>
                <p className="text-zinc-700 text-sm font-medium leading-relaxed">{r.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MenuPage({ menuItems, addToCart, onZoomImage }) {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);
  const [search, setSearch] = useState('');
  const categoryRefs = useRef({});

  const filteredItems = useMemo(() => {
    if (search.trim()) {
      return menuItems.filter(item => item.name.toLowerCase().includes(search.toLowerCase()) || item.category.toLowerCase().includes(search.toLowerCase()));
    }
    return menuItems;
  }, [menuItems, search]);

  const displayedCategories = search.trim() ? [...new Set(filteredItems.map(i => i.category))] : CATEGORIES;

  const scrollToCategory = (cat) => {
    setActiveCategory(cat);
    const el = categoryRefs.current[cat];
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen animate-in fade-in bg-zinc-50">
      <aside className="hidden md:block w-72 shrink-0 bg-white border-r border-zinc-200 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto">
        <div className="p-6">
          <input type="text" placeholder="Search menu..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full bg-zinc-100 border border-zinc-200 rounded-2xl px-5 py-3.5 text-sm font-bold outline-none" />
        </div>
        <div className="pb-8 px-4 space-y-1">
          {displayedCategories.map(cat => (
            <button key={cat} onClick={() => scrollToCategory(cat)} className={`w-full text-left px-5 py-3.5 rounded-2xl font-black text-sm transition-all ${activeCategory === cat ? 'bg-red-600 text-white' : 'bg-transparent text-zinc-600 hover:bg-zinc-100'}`}>{cat}</button>
          ))}
        </div>
      </aside>

      <div className="flex-1 p-4 md:p-8 lg:p-12">
        {displayedCategories.map(cat => (
          <div key={cat} ref={el => categoryRefs.current[cat] = el} className="mb-16 scroll-mt-32">
            <h2 className="text-3xl font-black text-zinc-900 mb-8 uppercase tracking-tighter flex items-center gap-4 text-3d-title">
              {cat}
              <div className="h-1 bg-zinc-200 flex-1 rounded-full opacity-50"></div>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredItems.filter(item => item.category === cat).map(item => (
                <MenuItemCard key={item.id} item={item} addToCart={addToCart} onZoomImage={onZoomImage} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MenuItemCard({ item, addToCart, onZoomImage }) {
  const [selectedVariant, setSelectedVariant] = useState(item.variants ? item.variants[0] : null);

  return (
    <div className="card-3d-hover bg-white rounded-3xl border border-zinc-200 shadow-sm flex flex-col h-full overflow-hidden group">
      <div className="h-48 bg-zinc-100 w-full relative overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out cursor-zoom-in" 
          onClick={() => onZoomImage(item.image)} 
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80";
          }}
        />
        <button onClick={() => onZoomImage(item.image)} className="absolute bottom-4 right-4 bg-zinc-950/80 text-white p-2.5 rounded-xl text-[10px] font-black uppercase"><ZoomIn size={14}/> Zoom</button>
      </div>
      
      <div className="p-6 flex-1 flex flex-col justify-between bg-white relative z-10">
        <div>
          <h3 className="font-black text-xl text-zinc-900 leading-tight mb-2">{item.name}</h3>
          {item.desc && <p className="text-sm text-zinc-500 font-medium leading-relaxed mb-4 line-clamp-2">{item.desc}</p>}
        </div>
        <div className="pt-5 mt-auto border-t border-zinc-100 flex flex-col gap-4">
          {item.variants ? (
            <select className="w-full bg-zinc-50 border border-zinc-200 text-zinc-900 text-sm rounded-xl px-4 py-3 font-bold appearance-none cursor-pointer" value={selectedVariant.name} onChange={(e) => setSelectedVariant(item.variants.find(v => v.name === e.target.value))}>
              {item.variants.map((v, i) => <option key={i} value={v.name}>{v.name} - Rs. {v.price}</option>)}
            </select>
          ) : (
            <div className="text-2xl font-black text-red-600 tracking-tight">Rs. {item.price}</div>
          )}
          <button onClick={() => addToCart(item, selectedVariant)} className="w-full bg-zinc-900 hover:bg-red-600 text-white font-black py-4 rounded-xl transition-colors flex justify-center items-center gap-2 btn-3d"><Plus size={20} /> Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

function GalleryPage({ menuItems, addToCart, onZoomImage }) {
  return (
    <div className="py-20 bg-zinc-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-7xl text-center">
        <h1 className="text-5xl font-black text-zinc-900 mb-6 uppercase text-3d-title">Food Gallery</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {menuItems.map(item => (
            <div key={item.id} className="card-3d-hover bg-white rounded-[2rem] overflow-hidden border border-zinc-200 shadow-md">
              <div className="h-64 bg-zinc-100 relative cursor-pointer" onClick={() => onZoomImage(item.image)}>
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 bg-white flex items-center justify-between">
                <span className="font-black text-zinc-800 text-lg">{item.name}</span>
                <button onClick={() => addToCart(item, item.variants ? item.variants[0] : null)} className="bg-zinc-900 text-white font-black px-4 py-2 rounded-xl text-xs"><Plus size={14}/></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BranchesPage() {
  return (
    <div className="py-20 bg-zinc-50 min-h-[80vh]">
      <div className="container mx-auto px-4 max-w-6xl text-center">
        <h1 className="text-4xl md:text-5xl font-black text-zinc-900 mb-6 uppercase text-3d-title">Our Premium Outlets</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {BRANCHES.map((b) => (
            <div key={b.id} className="card-3d-hover bg-white p-10 rounded-[2.5rem] border border-zinc-200 shadow-lg text-left">
              <h3 className="font-black text-2xl text-zinc-900 mb-2">{b.name}</h3>
              <p className="text-zinc-500 font-semibold mb-6">{b.address}</p>
              <div className="flex gap-4">
                <a href={b.mapsLink} target="_blank" rel="noreferrer" className="flex-1 bg-zinc-900 text-white font-black py-4 rounded-2xl text-center text-sm btn-3d">Maps Direction</a>
                {b.rawWhatsapp && (
                  <a href={`https://wa.me/${b.rawWhatsapp}`} target="_blank" rel="noreferrer" className="bg-[#25D366] text-white font-black py-4 px-6 rounded-2xl text-sm btn-3d">WhatsApp</a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CartDrawer({ cart, close, updateQty, remove, total }) {
  const [isCheckout, setIsCheckout] = useState(false);

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm" onClick={close}></div>
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        <div className="p-6 border-b border-zinc-100 flex justify-between items-center bg-white">
          <h2 className="font-black text-2xl text-zinc-900">{isCheckout ? 'Checkout' : 'Your Order'}</h2>
          <button onClick={close} className="p-2 text-zinc-400 hover:text-red-600"><X size={24} /></button>
        </div>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-zinc-500">
            <ShoppingCart size={48} className="text-zinc-300 mb-4" />
            <p className="text-xl font-black text-zinc-800">Your cart is empty</p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-6">
            {isCheckout ? <CheckoutForm cart={cart} total={total} close={close} /> : (
              <div className="space-y-4">
                {cart.map(item => (
                  <div key={item.cartId} className="bg-white p-4 rounded-2xl border border-zinc-200 flex justify-between items-center">
                    <div>
                      <h4 className="font-black text-zinc-900">{item.name}</h4>
                      <p className="text-xs text-red-600 font-black">Rs. {item.activePrice * item.qty}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQty(item.cartId, -1)} className="w-7 h-7 bg-zinc-100 rounded font-black"><Minus size={14}/></button>
                      <span className="font-black text-sm">{item.qty}</span>
                      <button onClick={() => updateQty(item.cartId, 1)} className="w-7 h-7 bg-zinc-100 rounded font-black"><Plus size={14}/></button>
                      <button onClick={() => remove(item.cartId)} className="text-zinc-400 ml-2"><Trash2 size={16}/></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {!isCheckout && cart.length > 0 && (
          <div className="p-6 bg-white border-t border-zinc-200">
            <div className="flex justify-between mb-4 font-black text-2xl text-zinc-900"><span>Total</span><span className="text-red-600">Rs. {total}</span></div>
            <button onClick={() => setIsCheckout(true)} className="w-full bg-red-600 text-white font-black py-4 rounded-2xl btn-3d">Proceed to Checkout</button>
          </div>
        )}
      </div>
    </div>
  );
}

function CheckoutForm({ cart, total, close }) {
  const [form, setForm] = useState({ name: '', phone: '', whatsapp: '', area: '', address: '', notes: '' });

  const submitOrder = (e) => {
    e.preventDefault();
    let text = `🍔 *NEW ORDER - LITTLE CHEF*\n\nName: ${form.name}\nPhone: ${form.phone}\nArea: ${form.area}\nAddress: ${form.address}\n\n*Ordered Items:*\n`;
    cart.forEach(item => { text += `• ${item.qty}x ${item.name} - Rs. ${item.activePrice * item.qty}\n`; });
    text += `\n*Total:* PKR ${total}`;
    window.open(`https://wa.me/${GLOBAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
    close();
  };

  return (
    <form onSubmit={submitOrder} className="space-y-4">
      <input required placeholder="Full Name *" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full bg-zinc-50 border p-3.5 rounded-xl font-bold text-sm outline-none" />
      <input required type="tel" placeholder="Phone Number *" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="w-full bg-zinc-50 border p-3.5 rounded-xl font-bold text-sm outline-none" />
      <input required placeholder="Area / Sector *" value={form.area} onChange={e => setForm({...form, area: e.target.value})} className="w-full bg-zinc-50 border p-3.5 rounded-xl font-bold text-sm outline-none" />
      <textarea required placeholder="Complete Delivery Address *" rows="3" value={form.address} onChange={e => setForm({...form, address: e.target.value})} className="w-full bg-zinc-50 border p-3.5 rounded-xl font-bold text-sm outline-none resize-none"></textarea>
      <button type="submit" className="w-full bg-[#25D366] text-white font-black py-4 rounded-xl text-base btn-3d flex items-center justify-center gap-2"><MessageSquare size={20}/> Send via WhatsApp</button>
    </form>
  );
}

function AboutPage() {
  return (
    <div className="py-20 bg-zinc-50 min-h-[80vh]">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h1 className="text-4xl md:text-5xl font-black text-zinc-900 mb-6 uppercase text-3d-title">About Little Chef</h1>
        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-zinc-200 text-left">
          <p className="text-zinc-600 font-semibold text-lg leading-relaxed mb-6">
            Located in the heart of Karim Park near Lala Dahi Bhallay, Little Chef Restaurant has grown to become a beloved landmark for food enthusiasts in Lahore.
          </p>
        </div>
      </div>
    </div>
  );
}