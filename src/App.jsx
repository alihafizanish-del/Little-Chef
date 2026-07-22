import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  MapPin, ShoppingCart, Phone, Menu as MenuIcon, X, Plus, Minus, Trash2, 
  Home, Info, Image as ImageIcon, MessageSquare, Star, 
  Navigation, Clock, Utensils, ArrowRight, ShieldCheck, 
  Settings, CheckCircle2, LayoutDashboard, List, Wallet, Award, CreditCard, Smartphone, ZoomIn, ChevronDown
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
// COMPLETE INTEGRATED MENU - EVERY SINGLE DISH HAS A EXPLICIT APPETIZING PHOTO
// ============================================================================
const INITIAL_MENU = [
  // --- PIZZAS ---
  { id: "pizza_tikka", name: "Chicken Tikka Pizza", category: "Pizzas", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Small 7"', price: 500 }, { name: 'Medium 10"', price: 950 }, { name: 'Large 13"', price: 1500 }] },
  { id: "pizza_fajita", name: "Chicken Fajita Pizza", category: "Pizzas", image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Small 7"', price: 500 }, { name: 'Medium 10"', price: 950 }, { name: 'Large 13"', price: 1500 }] },
  { id: "pizza_bbq", name: "Bar B.Q Pizza", category: "Pizzas", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Small 7"', price: 500 }, { name: 'Medium 10"', price: 950 }, { name: 'Large 13"', price: 1500 }] },
  { id: "pizza_hot_spicy", name: "Hot & Spicy Pizza", category: "Pizzas", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Small 7"', price: 500 }, { name: 'Medium 10"', price: 950 }, { name: 'Large 13"', price: 1500 }] },
  { id: "pizza_achari", name: "Chicken Achari Pizza", category: "Pizzas", image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Small 7"', price: 500 }, { name: 'Medium 10"', price: 950 }, { name: 'Large 13"', price: 1500 }] },
  { id: "pizza_veg", name: "Vegetable Pizza", category: "Pizzas", image: "https://images.unsplash.com/photo-1571066811602-71683a3f680d?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Small 7"', price: 500 }, { name: 'Medium 10"', price: 950 }, { name: 'Large 13"', price: 1500 }] },

  // --- LITTLE CHEF SPECIAL ---
  { id: "special_malai", name: "Malai Boti Pizza", category: "Little Chef Special", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Small 7"', price: 600 }, { name: 'Medium 10"', price: 1200 }, { name: 'Large 13"', price: 1700 }] },
  { id: "special_crown", name: "Crown Crust Pizza", category: "Little Chef Special", image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Small 7"', price: 600 }, { name: 'Medium 10"', price: 1200 }, { name: 'Large 13"', price: 1700 }] },

  // --- BURGERS ---
  { id: "burger_zinger", name: "Zinger Burger", category: "Burgers", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80", price: 320 },
  { id: "burger_rocket", name: "Rocket Burger", category: "Burgers", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80", price: 350 },
  { id: "burger_grill", name: "Grill Burger", category: "Burgers", image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80", price: 350 },

  // --- BAR-B-Q ---
  { id: "bbq_1", name: "Nablets", category: "Bar-B-Q", image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Regular', price: 280 }, { name: 'Quarter', price: 430 }, { name: 'Half', price: 850 }, { name: 'Full (kg)', price: 1700 }] },
  { id: "bbq_2", name: "Chicken Tikka", category: "Bar-B-Q", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Regular', price: 250 }, { name: 'Quarter', price: 380 }, { name: 'Half', price: 750 }, { name: 'Full (kg)', price: 1500 }] },
  { id: "bbq_3", name: "Malai Boti", category: "Bar-B-Q", image: "https://images.unsplash.com/photo-1628294895950-9805252327bc?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Regular', price: 300 }, { name: 'Quarter', price: 450 }, { name: 'Half', price: 900 }, { name: 'Full (kg)', price: 1800 }] },
  { id: "bbq_4", name: "Kastoori Boti", category: "Bar-B-Q", image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Regular', price: 310 }, { name: 'Quarter', price: 480 }, { name: 'Half', price: 900 }, { name: 'Full (kg)', price: 1900 }] },

  // --- KABAB ---
  { id: "kabab_1", name: "Chicken Kabab", category: "Kabab", image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Regular', price: 120 }, { name: 'Half', price: 800 }, { name: 'Full (kg)', price: 1600 }] },
  { id: "kabab_3", name: "Reshmi Kabab", category: "Kabab", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Regular', price: 130 }, { name: 'Half', price: 850 }, { name: 'Full (kg)', price: 1700 }] },
  { id: "kabab_4", name: "Gola Kabab", category: "Kabab", image: "https://images.unsplash.com/photo-1532636875304-0c8fe119ff91?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Regular', price: 130 }, { name: 'Half', price: 850 }, { name: 'Full (kg)', price: 1700 }] },

  // --- CHICKEN PIECE ---
  { id: "cpiece_1", name: "Chicken Chest Piece", category: "Chicken Piece", image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=600&q=80", price: 480 },
  { id: "cpiece_2", name: "Chicken Leg Piece", category: "Chicken Piece", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80", price: 450 },

  // --- BALOCHI SAJJI ---
  { id: "sajji_1", name: "Sajji", category: "Balochi Sajji", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Quarter Leg', price: 700 }, { name: 'Quarter Chest', price: 750 }, { name: 'Half', price: 1200 }, { name: 'Full (kg)', price: 2400 }] },

  // --- KARAHI ---
  { id: "karahi_1", name: "Mutton Karahi", category: "Karahi", image: "https://images.unsplash.com/photo-1601050690597-df056fb49785?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Half (kg)', price: 1899 }, { name: 'Full (kg)', price: 3799 }] },
  { id: "karahi_3", name: "Chicken Karahi", category: "Karahi", image: "https://images.unsplash.com/photo-1601050690597-df056fb49785?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Half (kg)', price: 999 }, { name: 'Full (kg)', price: 1799 }] },

  // --- BONELESS HANDI ---
  { id: "handi_2", name: "Chicken Makhni Handi", category: "Boneless Handi", image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Half Plate', price: 800 }, { name: 'Full Plate', price: 1500 }] },

  // --- TAWA CHICKEN ---
  { id: "tawa_1", name: "Chatkhara Tawa Piece", category: "Tawa Chicken", image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80", price: 750 },
  { id: "tawa_8", name: "Chicken Qeema", category: "Tawa Chicken", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80", price: 750 },

  // --- FISH ---
  { id: "fish_1", name: "Grill Fish", category: "Fish", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Full (kg)', price: 1680 }] },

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

  const cartTotal = cart.reduce((sum, item) => sum + (item.activePrice * item.qty), 0);

  const navigateTo = (page) => {
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 selection:bg-red-500 selection:text-white">
      {/* 3D Global CSS Injected Here */}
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

          <nav className="hidden md:flex items-center gap-8 font-bold text-sm uppercase tracking-wide">
            <button onClick={() => navigateTo('home')} className={`hover:text-red-600 hover:-translate-y-0.5 transition-all ${currentPage === 'home' ? 'text-red-600' : 'text-zinc-600'}`}>Home</button>
            <button onClick={() => navigateTo('menu')} className={`hover:text-red-600 hover:-translate-y-0.5 transition-all ${currentPage === 'menu' ? 'text-red-600' : 'text-zinc-600'}`}>Menu</button>
            <button onClick={() => navigateTo('gallery')} className={`hover:text-red-600 hover:-translate-y-0.5 transition-all ${currentPage === 'gallery' ? 'text-red-600' : 'text-zinc-600'}`}>Gallery</button>
            <button onClick={() => navigateTo('branches')} className={`hover:text-red-600 hover:-translate-y-0.5 transition-all ${currentPage === 'branches' ? 'text-red-600' : 'text-zinc-600'}`}>Branches</button>
            <button onClick={() => navigateTo('about')} className={`hover:text-red-600 hover:-translate-y-0.5 transition-all ${currentPage === 'about' ? 'text-red-600' : 'text-zinc-600'}`}>About</button>
          </nav>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsCallModalOpen(true)}
              className="hidden lg:flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-xl font-black text-sm btn-3d hover:bg-red-100 border-b-4 border-red-300 active:border-b"
            >
              <Phone size={16} /> Call Sim
            </button>
            <a href={`https://wa.me/${GLOBAL_WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" 
               className="hidden lg:flex items-center gap-2 bg-green-500 border border-green-600 text-white px-4 py-2 rounded-xl font-black text-sm btn-3d hover:bg-green-600 border-b-4 border-green-700 active:border-b">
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
            <button className="md:hidden p-2 text-zinc-700" onClick={() => setIsMobileMenuOpen(true)}>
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
              <span className="font-black text-xl text-red-600 text-3d-title">Menu</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-white rounded-full shadow-md text-zinc-500 hover:text-red-600 transition-transform hover:rotate-90">
                <X size={20} />
              </button>
            </div>
            <div className="p-4 flex flex-col gap-3 font-black text-lg text-zinc-700 overflow-y-auto custom-scrollbar">
              <button onClick={() => navigateTo('home')} className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-100 shadow-sm hover:shadow-md hover:-translate-y-1 hover:text-red-600 transition-all text-left"><Home size={22}/> Home</button>
              <button onClick={() => navigateTo('menu')} className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-100 shadow-sm hover:shadow-md hover:-translate-y-1 hover:text-red-600 transition-all text-left"><Utensils size={22}/> Full Menu</button>
              <button onClick={() => navigateTo('gallery')} className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-100 shadow-sm hover:shadow-md hover:-translate-y-1 hover:text-red-600 transition-all text-left"><ImageIcon size={22}/> Gallery</button>
              <button onClick={() => navigateTo('branches')} className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-100 shadow-sm hover:shadow-md hover:-translate-y-1 hover:text-red-600 transition-all text-left"><MapPin size={22}/> Branches</button>
              <button onClick={() => navigateTo('about')} className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-50 border border-zinc-100 shadow-sm hover:shadow-md hover:-translate-y-1 hover:text-red-600 transition-all text-left"><Info size={22}/> About Us</button>
              <button onClick={() => { setIsMobileMenuOpen(false); setIsCallModalOpen(true); }} className="flex items-center gap-4 p-4 rounded-2xl bg-red-50 border border-red-100 shadow-sm hover:shadow-md hover:-translate-y-1 text-red-600 transition-all text-left"><Phone size={22}/> Call Local Sim</button>
            </div>
            <div className="mt-auto p-6 bg-zinc-100 border-t border-zinc-200">
              <p className="text-xs text-zinc-500 font-black uppercase mb-3 text-center tracking-widest">Need help? Contact us</p>
              <a href={`https://wa.me/${GLOBAL_WHATSAPP_NUMBER}`} className="flex items-center justify-center gap-2 bg-[#25D366] text-white p-4 rounded-2xl font-black btn-3d border-b-4 border-[#128C7E] active:border-b text-lg tracking-wide">
                <MessageSquare size={22} /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      )}

      {/* PAGE CONTENT */}
      <main className="min-h-[80vh]">
        {currentPage === 'home' && <HomePage navigateTo={navigateTo} openCallModal={() => setIsCallModalOpen(true)} />}
        {currentPage === 'menu' && <MenuPage menuItems={menuItems} addToCart={addToCart} onZoomImage={setZoomedImage} />}
        {currentPage === 'gallery' && <GalleryPage menuItems={menuItems} addToCart={addToCart} onZoomImage={setZoomedImage} />}
        {currentPage === 'branches' && <BranchesPage />}
        {currentPage === 'about' && <AboutPage />}
      </main>

      {/* FOOTER */}
      <footer className="bg-zinc-950 text-zinc-300 pt-16 pb-8 border-t-[8px] border-red-600 relative overflow-hidden">
        {/* Subtle 3D background shapes in footer */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10 relative z-10">
          <div className="card-3d-hover bg-zinc-900/50 p-6 rounded-3xl border border-zinc-800">
            <div className="flex items-center gap-3 mb-6">
              <LogoComponent size="small" />
              <div>
                <h2 className="text-xl font-black text-white uppercase leading-none drop-shadow-lg">Little Chef</h2>
                <p className="text-[10px] font-bold text-amber-500 uppercase tracking-widest mt-1">Your Always Favorite</p>
              </div>
            </div>
            <p className="text-sm text-zinc-400 mb-6 leading-relaxed font-medium">
              Premium fresh and authentic Desi cuisine, Balochi Sajji, BBQ, and Tawa items delivered fresh to your doorstep in Lahore.
            </p>
            <div className="flex gap-4">
              <a href={BUSINESS_INFO.facebook} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg shadow-black">
                <FacebookIcon />
              </a>
              <a href={BUSINESS_INFO.instagram} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg shadow-black">
                <InstagramIcon />
              </a>
              <a href={BUSINESS_INFO.mapsLink} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center hover:bg-green-600 hover:text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg shadow-black">
                <MapPin size={22} />
              </a>
            </div>
          </div>
          
          <div className="p-4">
            <h3 className="text-white font-black text-lg mb-6 flex items-center gap-2 uppercase tracking-wide"><Navigation size={18} className="text-red-500"/> Quick Links</h3>
            <ul className="space-y-4 text-sm font-bold">
              <li><button onClick={() => navigateTo('home')} className="hover:text-red-500 hover:translate-x-1 transition-all">Home</button></li>
              <li><button onClick={() => navigateTo('menu')} className="hover:text-red-500 hover:translate-x-1 transition-all">Order Online</button></li>
              <li><button onClick={() => navigateTo('gallery')} className="hover:text-red-500 hover:translate-x-1 transition-all">Food Gallery</button></li>
              <li><button onClick={() => navigateTo('branches')} className="hover:text-red-500 hover:translate-x-1 transition-all">Our Branches</button></li>
              <li><button onClick={() => navigateTo('about')} className="hover:text-red-500 hover:translate-x-1 transition-all">About Us</button></li>
            </ul>
          </div>

          <div className="p-4">
            <h3 className="text-white font-black text-lg mb-6 flex items-center gap-2 uppercase tracking-wide"><MapPin size={18} className="text-red-500"/> Karim Park (Main)</h3>
            <ul className="space-y-5 text-sm">
              <li className="flex items-start gap-3 group">
                <div className="p-2 bg-zinc-900 rounded-lg group-hover:bg-red-600 transition-colors"><MapPin size={16} className="text-red-500 group-hover:text-white transition-colors" /></div>
                <span className="leading-tight font-medium mt-1">{BRANCHES[0].address}</span>
              </li>
              <li className="flex flex-col gap-3">
                <span className="text-xs text-zinc-500 font-black block uppercase tracking-widest border-b border-zinc-800 pb-2">Local Sim Calls:</span>
                {BRANCHES[0].contacts.map((contact, i) => (
                  <a key={i} href={`tel:${contact.raw}`} className="flex items-center gap-3 text-zinc-300 hover:text-white group">
                    <div className="p-1.5 bg-zinc-900 rounded-md group-hover:bg-red-600 transition-colors"><Smartphone size={14} className="text-red-500 group-hover:text-white transition-colors" /></div>
                    <span className="font-semibold">{contact.name}: <span className="font-black tracking-wider ml-1">{contact.phone}</span></span>
                  </a>
                ))}
              </li>
              <li className="flex items-center gap-3 pt-2">
                <div className="p-2 bg-green-900/30 rounded-lg"><MessageSquare size={16} className="text-green-500" /></div>
                <a href={`https://wa.me/${GLOBAL_WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="font-black text-lg tracking-wide hover:text-green-400 transition-colors">
                  {BRANCHES[0].whatsapp}
                </a>
              </li>
            </ul>
          </div>

          <div className="p-4">
            <h3 className="text-white font-black text-lg mb-6 flex items-center gap-2 uppercase tracking-wide"><Wallet size={18} className="text-red-500" /> Bank Transfers</h3>
            <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-2xl space-y-4 shadow-inner">
              <div className="text-xs text-zinc-500 font-black uppercase tracking-widest border-b border-zinc-800 pb-2">EasyPaisa & JazzCash:</div>
              {BRANCHES[0].payments.map((p, i) => (
                <div key={i} className="flex flex-col gap-1 border-b border-zinc-800/50 pb-3 last:border-0 last:pb-0">
                  <div className="flex justify-between items-end">
                    <span className="font-black text-white">{p.provider}</span>
                    <span className="font-black text-red-500 text-sm tracking-wider select-all bg-red-500/10 px-2 py-0.5 rounded">{p.number}</span>
                  </div>
                  <span className="text-[10px] text-zinc-400 font-bold uppercase">{p.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 mt-16 pt-8 border-t border-zinc-800/80 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-500 font-bold tracking-wide">
          <p>&copy; {new Date().getFullYear()} {BUSINESS_INFO.fullName}. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex gap-4">
             <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
             <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </footer>

      {/* CALL MODAL */}
      {isCallModalOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-md transition-opacity animate-in fade-in" onClick={() => setIsCallModalOpen(false)}></div>
          <div className="bg-white rounded-[2rem] p-8 max-w-sm w-full relative z-10 shadow-2xl shadow-red-900/20 animate-in zoom-in-95 duration-200">
            <button onClick={() => setIsCallModalOpen(false)} className="absolute top-5 right-5 text-zinc-400 hover:text-red-500 bg-zinc-100 p-2 rounded-full hover:bg-red-50 transition-colors">
              <X size={20}/>
            </button>
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-red-600 mx-auto mb-6 shadow-inner">
              <Phone size={28} className="animate-pulse"/>
            </div>
            <h3 className="font-black text-2xl text-zinc-900 mb-2 text-center tracking-tight">Call Local Sim</h3>
            <p className="text-sm text-zinc-500 mb-8 font-medium text-center">Tap any number to call directly via your mobile sim.</p>
            <div className="space-y-3">
              {BRANCHES[0].contacts.map((contact, i) => (
                <a 
                  key={i} 
                  href={`tel:${contact.raw}`}
                  className="flex items-center justify-between p-4 bg-white hover:bg-red-50 hover:border-red-200 rounded-2xl border-2 border-zinc-100 transition-all font-bold text-sm shadow-sm hover:shadow-md hover:-translate-y-1 group"
                >
                  <span className="text-zinc-700 group-hover:text-red-800">{contact.name}</span>
                  <span className="text-red-600 flex items-center gap-2 text-base tracking-wider">{contact.phone} <Phone size={14}/></span>
                </a>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t-2 border-dashed border-zinc-100">
              <a href={`https://wa.me/${GLOBAL_WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-4 rounded-2xl font-black text-sm btn-3d hover:bg-[#1da851] border-b-4 border-[#128C7E] active:border-b transition-all">
                <MessageSquare size={18}/> Chat on WhatsApp Instead
              </a>
            </div>
          </div>
        </div>
      )}

      {/* IMAGE PREVIEW LIGHTBOX */}
      {zoomedImage && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-zinc-950/90 backdrop-blur-xl animate-in fade-in" onClick={() => setZoomedImage(null)}></div>
          <div className="bg-white rounded-3xl overflow-hidden max-w-4xl w-full relative z-10 shadow-2xl animate-in zoom-in-90 duration-300 border border-zinc-800">
            <button onClick={() => setZoomedImage(null)} className="absolute top-4 right-4 bg-black/50 hover:bg-red-600 text-white p-3 rounded-full transition-colors z-20 backdrop-blur-sm">
              <X size={24}/>
            </button>
            <div className="relative aspect-video w-full bg-zinc-900 flex items-center justify-center p-2">
              <img 
                src={zoomedImage} 
                alt="Zoomed view" 
                className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-2xl"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80";
                }} 
              />
            </div>
            <div className="p-5 bg-white border-t border-zinc-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck size={20} className="text-red-600" />
                <span className="font-black text-zinc-800 text-lg tracking-tight">100% Authentic Quality</span>
              </div>
              <span className="text-xs font-black text-red-600 uppercase tracking-widest bg-red-50 px-4 py-2 rounded-full border border-red-100">Freshly Prepared</span>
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

function HomePage({ navigateTo, openCallModal }) {
  return (
    <div className="animate-in fade-in duration-700">
      <section className="relative bg-zinc-950 text-white overflow-hidden min-h-[90vh] flex items-center">
        {/* 3D Floating Background Orbs */}
        <div className="absolute inset-0 opacity-40 pointer-events-none overflow-hidden">
           <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[70%] rounded-full bg-red-600 blur-[150px] animate-float"></div>
           <div className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[70%] rounded-full bg-yellow-600 blur-[150px] animate-float-delayed"></div>
           <div className="absolute top-[40%] left-[30%] w-[20%] h-[30%] rounded-full bg-orange-600 blur-[100px] animate-float"></div>
        </div>

        <div className="container mx-auto px-4 py-20 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-800/80 border border-zinc-700 text-yellow-400 text-xs font-black uppercase tracking-widest backdrop-blur-md shadow-lg animate-float">
              <Star size={14} fill="currentColor" /> The Grill Master Experience
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black leading-[1.05] tracking-tighter drop-shadow-2xl">
              Fresh, Delicious & <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 drop-shadow-lg">Authentic</span> Desi Grill
            </h1>
            
            <p className="text-lg md:text-xl text-zinc-300 font-semibold max-w-lg mx-auto lg:mx-0 leading-relaxed text-shadow-sm">
              Experience the best Balochi Sajji, Karahi, Kabab and Bar-B-Q in Lahore. Prepared fresh, delivered hot!
            </p>
            
            <div className="card-3d-hover bg-zinc-900/60 backdrop-blur-xl border border-zinc-700/50 p-6 rounded-3xl max-w-xl mx-auto lg:mx-0 shadow-2xl">
              <span className="text-xs font-black text-zinc-400 uppercase tracking-widest block mb-4 border-b border-zinc-800 pb-2 text-center lg:text-left">Quick Connect</span>
              <div className="flex flex-col sm:flex-row gap-4 mb-4">
                {BRANCHES[0].contacts.map((contact, idx) => (
                  <a key={idx} href={`tel:${contact.raw}`} className="flex-1 bg-zinc-800 hover:bg-red-600 text-white p-4 rounded-2xl flex items-center justify-between transition-all duration-300 border border-zinc-700 hover:border-red-500 shadow-lg group hover:-translate-y-1">
                    <div className="text-left">
                      <span className="block text-[10px] text-zinc-400 font-bold uppercase tracking-widest group-hover:text-red-200 transition-colors">{contact.name}</span>
                      <span className="font-black text-sm tracking-wider text-white mt-1 block">{contact.phone}</span>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-zinc-700 group-hover:bg-white/20 flex items-center justify-center transition-colors">
                      <Phone size={16} className="text-red-400 group-hover:text-white" />
                    </div>
                  </a>
                ))}
              </div>
              <a href={`https://wa.me/${GLOBAL_WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 w-full bg-[#25D366]/10 hover:bg-[#25D366] text-[#25D366] hover:text-white border border-[#25D366]/30 p-3 rounded-xl transition-all duration-300 font-black tracking-wide text-sm group">
                <MessageSquare size={18} className="group-hover:scale-110 transition-transform"/> WhatsApp Order: {BUSINESS_INFO.whatsapp}
              </a>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-5 justify-center lg:justify-start pt-4">
              <button onClick={() => navigateTo('menu')} className="w-full sm:w-auto px-10 py-5 bg-red-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-red-600/30 flex items-center justify-center gap-3 btn-3d border-b-[5px] border-red-800 active:border-b-0">
                Order Online Menu <ArrowRight size={22} className="animate-pulse" />
              </button>
            </div>
          </div>
          
          <div className="hidden lg:flex justify-center relative perspective-1000">
            {/* 3D Floating Hero Logo Image */}
            <div className="relative animate-float shadow-2xl rounded-full">
              <LogoComponent size="large" />
              
              {/* 3D Floating Badges around the logo */}
              <div className="absolute top-12 -right-4 bg-white/95 backdrop-blur-sm text-zinc-900 font-black px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-2 text-sm transform rotate-6 animate-float-delayed border border-zinc-200">
                <Star size={18} fill="#eab308" className="text-yellow-500"/> 5-Star Rated
              </div>
              <div className="absolute bottom-16 -left-8 bg-red-600 text-white font-black px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-2 text-sm transform -rotate-6 animate-float border-2 border-red-400">
                <ShieldCheck size={18}/> 100% Halal Fresh
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="py-16 bg-white relative z-20 -mt-8 rounded-t-[3rem] shadow-[0_-20px_50px_rgba(0,0,0,0.1)] border-b border-zinc-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="card-3d-hover p-6 rounded-3xl bg-zinc-50 border border-zinc-100 shadow-sm">
              <div className="w-16 h-16 mx-auto bg-red-100 rounded-2xl flex items-center justify-center text-red-600 mb-4 transform -rotate-6 shadow-inner"><ShieldCheck size={32} /></div>
              <h3 className="font-black text-zinc-800 text-lg">Premium Quality</h3>
              <p className="text-xs text-zinc-500 mt-2 font-medium">100% Fresh Meat Guaranteed</p>
            </div>
            <div className="card-3d-hover p-6 rounded-3xl bg-zinc-50 border border-zinc-100 shadow-sm">
              <div className="w-16 h-16 mx-auto bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 mb-4 transform rotate-3 shadow-inner"><Clock size={32} /></div>
              <h3 className="font-black text-zinc-800 text-lg">Fast Delivery</h3>
              <p className="text-xs text-zinc-500 mt-2 font-medium">Hot and Ready at your Door</p>
            </div>
            <div className="card-3d-hover p-6 rounded-3xl bg-zinc-50 border border-zinc-100 shadow-sm">
              <div className="w-16 h-16 mx-auto bg-yellow-100 rounded-2xl flex items-center justify-center text-yellow-600 mb-4 transform -rotate-3 shadow-inner"><Award size={32} /></div>
              <h3 className="font-black text-zinc-800 text-lg">Famous Sajji</h3>
              <p className="text-xs text-zinc-500 mt-2 font-medium">Authentic Balochi Style</p>
            </div>
            <div className="card-3d-hover p-6 rounded-3xl bg-zinc-50 border border-zinc-100 shadow-sm">
              <div className="w-16 h-16 mx-auto bg-green-100 rounded-2xl flex items-center justify-center text-green-600 mb-4 transform rotate-6 shadow-inner"><MapPin size={32} /></div>
              <h3 className="font-black text-zinc-800 text-lg">Karim Park</h3>
              <p className="text-xs text-zinc-500 mt-2 font-medium">Prime Location in Lahore</p>
            </div>
          </div>
        </div>
      </section>

      {/* ONLINE TRANSFER (3D styled) */}
      <section className="py-24 bg-gradient-to-b from-zinc-50 to-zinc-100 border-y border-zinc-200 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-100 rounded-full blur-[100px] opacity-50"></div>
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 bg-red-100 border border-red-200 text-red-800 font-black px-5 py-2 rounded-full text-xs uppercase tracking-widest shadow-sm">
            <CreditCard size={16}/> Easy & Secure Payments
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-zinc-900 leading-tight tracking-tight text-3d-title">Online Bank Transfers!</h2>
          <p className="text-zinc-600 max-w-xl mx-auto font-semibold text-lg leading-relaxed">After placing your order, you can easily transfer payments to our trusted EasyPaisa or JazzCash accounts.</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto pt-8">
            {BRANCHES[0].payments.map((p, i) => (
              <div key={i} className="card-3d-hover bg-white p-8 rounded-[2rem] shadow-xl border border-red-100 flex flex-col justify-between text-left relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-32 h-32 ${i===0?'bg-green-500':'bg-red-500'} rounded-full blur-3xl opacity-10 -translate-y-1/2 translate-x-1/2`}></div>
                <div>
                  <span className="text-sm font-black text-zinc-400 uppercase tracking-widest block mb-2">{p.provider}</span>
                  <span className="block font-black text-zinc-900 text-2xl tracking-tight">{p.name}</span>
                </div>
                <div className="mt-8 pt-6 border-t-2 border-dashed border-zinc-100 flex items-center justify-between">
                  <span className="block text-zinc-400 text-[10px] font-black uppercase tracking-widest">Account Number</span>
                  <span className="block bg-zinc-900 text-white font-black text-lg px-4 py-2 rounded-xl select-all shadow-md">{p.number}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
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
      <aside className="hidden md:block w-72 shrink-0 bg-white border-r border-zinc-200 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto custom-scrollbar shadow-[5px_0_15px_rgba(0,0,0,0.03)] z-10">
        <div className="p-6">
          <input type="text" placeholder="Search menu..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full bg-zinc-100 border border-zinc-200 rounded-2xl px-5 py-3.5 text-sm font-bold focus:ring-4 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all shadow-inner" />
        </div>
        <div className="pb-8 px-4 space-y-1">
          {displayedCategories.map(cat => (
            <button key={cat} onClick={() => scrollToCategory(cat)} className={`w-full text-left px-5 py-3.5 rounded-2xl font-black text-sm transition-all ${activeCategory === cat ? 'bg-red-600 text-white shadow-md shadow-red-600/20 translate-x-1' : 'bg-transparent text-zinc-600 hover:bg-zinc-100'}`}>{cat}</button>
          ))}
        </div>
      </aside>

      <div className="md:hidden bg-white/90 backdrop-blur-md sticky top-20 z-40 border-b border-zinc-200 shadow-sm">
        <div className="p-4">
          <input type="text" placeholder="Search menu..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full bg-zinc-100 border border-zinc-200 rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-red-500 outline-none shadow-inner" />
        </div>
        {!search && (
          <div className="flex overflow-x-auto custom-scrollbar px-4 pb-4 gap-3">
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => scrollToCategory(cat)} className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-black transition-all shadow-sm ${activeCategory === cat ? 'bg-red-600 text-white border-transparent' : 'bg-white text-zinc-600 border border-zinc-200 hover:bg-zinc-50'}`}>{cat}</button>
            ))}
          </div>
        )}
      </div>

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
          loading="lazy" 
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80";
          }}
        />
        <button onClick={() => onZoomImage(item.image)} className="absolute bottom-4 right-4 bg-zinc-950/80 backdrop-blur-md hover:bg-red-600 text-white p-2.5 rounded-xl transition-colors shadow-lg flex items-center gap-1.5 text-[10px] font-black tracking-wider uppercase"><ZoomIn size={14}/> Zoom</button>
        <span className="absolute top-4 left-4 bg-red-600/90 backdrop-blur-sm text-white font-black text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-lg border border-white/20">{item.category}</span>
      </div>
      
      <div className="p-6 flex-1 flex flex-col justify-between bg-white relative z-10">
        <div>
          <h3 className="font-black text-xl text-zinc-900 leading-tight mb-2 tracking-tight group-hover:text-red-600 transition-colors">{item.name}</h3>
          {item.desc && <p className="text-sm text-zinc-500 font-medium leading-relaxed mb-4 line-clamp-2">{item.desc}</p>}
        </div>
        <div className="pt-5 mt-auto border-t border-zinc-100 flex flex-col gap-4">
          {item.variants ? (
            <div className="relative">
              <select className="w-full bg-zinc-50 border border-zinc-200 text-zinc-900 text-sm rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-red-500 font-bold shadow-inner appearance-none cursor-pointer" value={selectedVariant.name} onChange={(e) => setSelectedVariant(item.variants.find(v => v.name === e.target.value))}>
                {item.variants.map((v, i) => <option key={i} value={v.name}>{v.name} - Rs. {v.price}</option>)}
              </select>
              <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none"/>
            </div>
          ) : (
            <div className="text-2xl font-black text-red-600 tracking-tight">Rs. {item.price}</div>
          )}
          <button onClick={() => addToCart(item, selectedVariant)} className="w-full bg-zinc-900 hover:bg-red-600 text-white font-black py-4 rounded-xl transition-colors flex justify-center items-center gap-2 shadow-lg hover:shadow-red-600/30 btn-3d"><Plus size={20} /> Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

function GalleryPage({ menuItems, addToCart, onZoomImage }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const galleryCategories = ['All', ...CATEGORIES];

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return menuItems;
    return menuItems.filter(item => item.category === selectedCategory);
  }, [menuItems, selectedCategory]);

  return (
    <div className="py-20 animate-in fade-in bg-zinc-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-black text-zinc-900 mb-6 uppercase tracking-tighter text-3d-title drop-shadow-md">Interactive Food Gallery</h1>
          <div className="w-24 h-1.5 bg-red-600 mx-auto rounded-full mb-6"></div>
          <p className="text-zinc-600 font-semibold text-lg max-w-2xl mx-auto">Feast your eyes on our premium culinary offerings. Click any image to view in high resolution!</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {galleryCategories.map((cat) => (
            <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest border-2 transition-all duration-300 btn-3d ${selectedCategory === cat ? 'bg-red-600 text-white border-red-700 shadow-red-600/30' : 'bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-100 hover:border-zinc-300 shadow-sm'}`}>{cat}</button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredItems.map(item => (
            <div key={item.id} className="card-3d-hover bg-white rounded-[2rem] overflow-hidden border border-zinc-200 shadow-md flex flex-col h-full group relative">
              <div className="h-64 bg-zinc-100 relative overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 group-hover:rotate-1 transition-all duration-700 ease-out cursor-zoom-in" 
                  onClick={() => onZoomImage(item.image)} 
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80";
                  }}
                />
                {/* 3D overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                
                <button onClick={() => onZoomImage(item.image)} className="absolute inset-0 m-auto w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 scale-50 group-hover:scale-100 shadow-2xl border border-white/40"><ZoomIn size={28}/></button>
                
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="inline-block bg-red-600 text-white font-black text-[9px] uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-lg mb-2">{item.category}</span>
                  <h3 className="font-black text-2xl text-white leading-tight drop-shadow-md">{item.name}</h3>
                </div>
              </div>
              <div className="p-6 bg-white flex items-center justify-between z-10">
                <span className="font-black text-red-600 text-xl tracking-tight">{item.variants ? `Rs. ${item.variants[0].price}+` : `Rs. ${item.price}`}</span>
                <button onClick={() => addToCart(item, item.variants ? item.variants[0] : null)} className="bg-zinc-100 hover:bg-zinc-900 text-zinc-900 hover:text-white font-black px-5 py-3 rounded-xl text-xs transition-colors flex items-center gap-2 shadow-sm"><Plus size={16}/> Add To Cart</button>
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
    <div className="py-20 animate-in fade-in bg-zinc-50 min-h-[80vh]">
      <div className="container mx-auto px-4 max-w-6xl text-center">
        <h1 className="text-4xl md:text-5xl font-black text-zinc-900 mb-6 uppercase tracking-tighter text-3d-title">Our Premium Outlets</h1>
        <div className="w-24 h-1.5 bg-red-600 mx-auto rounded-full mb-12"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {BRANCHES.map((b) => (
            <div key={b.id} className="card-3d-hover bg-white p-10 rounded-[2.5rem] border border-zinc-200 shadow-lg flex flex-col justify-between text-left relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-red-100 transition-colors"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-red-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-red-600/30 transform -rotate-6 group-hover:rotate-0 transition-transform">
                    <MapPin size={28}/>
                  </div>
                  <h3 className="font-black text-2xl text-zinc-900 tracking-tight">{b.name}</h3>
                </div>
                <p className="text-zinc-500 text-base font-semibold mb-8 pl-2 border-l-4 border-zinc-200">{b.address}</p>
                
                {b.contacts.length > 0 && (
                  <div className="bg-zinc-50 p-6 rounded-3xl border border-zinc-100 mb-8 space-y-4">
                    <span className="text-xs text-zinc-400 font-black block uppercase tracking-widest border-b border-zinc-200 pb-2">Helpline Contacts:</span>
                    {b.contacts.map((c, i) => (
                      <a key={i} href={`tel:${c.raw}`} className="flex items-center justify-between text-sm font-bold text-zinc-700 hover:text-red-600 transition-colors p-2 hover:bg-white rounded-xl">
                        <span className="flex items-center gap-2"><Smartphone size={18} className="text-zinc-400"/> {c.name}</span>
                        <span className="text-red-600 font-black text-base">{c.phone}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-6 border-t-2 border-dashed border-zinc-200 flex flex-col sm:flex-row gap-4 relative z-10">
                <a 
                  href={b.mapsLink} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex-1 bg-zinc-900 text-white font-black py-4 px-4 rounded-2xl text-sm text-center flex items-center justify-center gap-2 btn-3d hover:bg-zinc-800"
                >
                  <Navigation size={18}/> Maps Direction
                </a>
                {b.rawWhatsapp && (
                  <a 
                    href={`https://wa.me/${b.rawWhatsapp}`} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="bg-[#25D366] text-white font-black py-4 px-6 rounded-2xl text-sm text-center flex items-center justify-center gap-2 btn-3d hover:bg-[#1da851]"
                  >
                    <MessageSquare size={18}/> WhatsApp
                  </a>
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
      <div className="absolute inset-0 bg-zinc-950/60 backdrop-blur-sm transition-opacity" onClick={close}></div>
      <div className="relative w-full max-w-md bg-white h-full shadow-[inset_10px_0_20px_rgba(0,0,0,0.1)] flex flex-col animate-in slide-in-from-right duration-300">
        <div className="p-6 border-b border-zinc-100 flex justify-between items-center bg-white shadow-sm z-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-600 shadow-inner">
              <ShoppingCart size={24} />
            </div>
            <h2 className="font-black text-2xl text-zinc-900 tracking-tight">{isCheckout ? 'Checkout' : 'Your Order'}</h2>
          </div>
          <button onClick={close} className="p-2 text-zinc-400 hover:text-red-600 bg-zinc-50 rounded-full hover:bg-red-50 transition-colors"><X size={24} /></button>
        </div>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-zinc-500 bg-zinc-50">
            <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mb-6 shadow-xl shadow-zinc-200">
              <ShoppingCart size={48} className="text-zinc-300" />
            </div>
            <p className="text-2xl font-black text-zinc-800 tracking-tight">Your cart is empty</p>
            <button onClick={close} className="mt-8 px-8 py-4 bg-red-600 text-white rounded-2xl font-black shadow-lg shadow-red-600/20 hover:bg-red-700 btn-3d">Browse Menu</button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto custom-scrollbar bg-zinc-50 p-6">
              {isCheckout ? <CheckoutForm cart={cart} total={total} close={close} /> : (
                <div className="space-y-4">
                  {cart.map(item => (
                    <div key={item.cartId} className="bg-white p-5 rounded-3xl shadow-sm border border-zinc-100 flex gap-4 hover:shadow-md transition-shadow group">
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-black text-lg text-zinc-900 leading-tight">{item.name}</h4>
                            {item.variant && <p className="text-xs text-zinc-600 font-bold mt-1.5 uppercase bg-zinc-100 border border-zinc-200 inline-block px-2.5 py-1 rounded-md">{item.variant.name}</p>}
                          </div>
                          <button onClick={() => remove(item.cartId)} className="text-zinc-300 hover:text-red-600 hover:bg-red-50 p-2 rounded-xl transition-colors"><Trash2 size={18} /></button>
                        </div>
                        <div className="flex justify-between items-center mt-6">
                          <div className="font-black text-xl text-red-600">Rs. {item.activePrice * item.qty}</div>
                          <div className="flex items-center gap-1 bg-zinc-100 rounded-xl p-1 shadow-inner border border-zinc-200">
                            <button onClick={() => updateQty(item.cartId, -1)} className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm text-zinc-600 hover:text-red-600 font-black"><Minus size={16}/></button>
                            <span className="font-black w-8 text-center text-sm">{item.qty}</span>
                            <button onClick={() => updateQty(item.cartId, 1)} className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm text-zinc-600 hover:text-green-600 font-black"><Plus size={16}/></button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {!isCheckout && (
              <div className="p-8 bg-white border-t border-zinc-200 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] relative z-10">
                <div className="flex justify-between mb-3 text-zinc-500 text-sm font-bold"><span>Subtotal</span><span>Rs. {total}</span></div>
                <div className="flex justify-between mb-6 text-zinc-500 text-sm font-bold"><span>Delivery Charges</span><span>Calculated on WhatsApp</span></div>
                <div className="flex justify-between mb-8 font-black text-3xl text-zinc-900 tracking-tight"><span>Total</span><span className="text-red-600">Rs. {total}</span></div>
                <button onClick={() => setIsCheckout(true)} className="w-full bg-red-600 text-white font-black py-5 rounded-2xl text-lg hover:bg-red-700 shadow-xl shadow-red-600/20 flex items-center justify-center gap-3 btn-3d">Proceed to Checkout <ArrowRight size={22}/></button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function CheckoutForm({ cart, total, close }) {
  const [form, setForm] = useState({ name: '', phone: '', whatsapp: '', house: '', street: '', area: '', city: 'Lahore', address: '', locationLink: '', notes: '' });
  const [locating, setLocating] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const getLocation = () => {
    setLocating(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          setForm(prev => ({ ...prev, locationLink: `https://maps.google.com/?q=${lat},${lng}` }));
          setLocating(false);
        },
        () => {
          alert("Could not get location. Please ensure location permissions are granted.");
          setLocating(false);
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
      setLocating(false);
    }
  };

  const submitOrder = (e) => {
    e.preventDefault();
    let text = `🍔 *NEW ORDER - ${BRANCHES[0].name.toUpperCase()}*\n\n`;
    text += `*Customer Info:*\nName: ${form.name}\nPhone: ${form.phone}\n`;
    if(form.whatsapp) text += `WhatsApp: ${form.whatsapp}\n`;
    text += `\n*Delivery Address:*\n`;
    if(form.house) text += `House: ${form.house}, `;
    if(form.street) text += `Street: ${form.street}, `;
    text += `\nArea: ${form.area}\nCity: ${form.city}\n`;
    if(form.address) text += `Full Address: ${form.address}\n`;
    if(form.locationLink) text += `📍 Maps Link: ${form.locationLink}\n`;
    text += `\n*Ordered Items:*\n`;
    cart.forEach(item => {
      text += `• ${item.qty}x ${item.name}${item.variant ? ` (${item.variant.name})` : ''} - Rs. ${item.activePrice * item.qty}\n`;
    });
    text += `\n*Total Amount:* PKR ${total}\n`;
    if(form.notes) text += `\n*Notes:* ${form.notes}\n`;
    text += `\nPlease confirm my order.`;

    window.open(`https://wa.me/${GLOBAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
    close();
  };

  return (
    <form onSubmit={submitOrder} className="space-y-6 pb-8">
      <div className="bg-red-50 border-2 border-red-100 p-5 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-20 h-20 bg-white rounded-full blur-xl opacity-50 -translate-y-1/2 translate-x-1/2"></div>
        <h4 className="font-black text-red-800 text-sm uppercase flex items-center gap-2 mb-3"><Wallet size={18}/> Online Transfer Accounts</h4>
        <div className="space-y-3 relative z-10">
          {BRANCHES[0].payments.map((p, idx) => (
            <div key={idx} className="bg-white p-4 rounded-2xl flex justify-between items-center text-sm shadow-sm border border-red-50">
              <div>
                 <span className="font-black text-zinc-900 block">{p.provider}</span>
                 <span className="text-[10px] font-bold text-zinc-500 uppercase">{p.name}</span>
              </div>
              <span className="font-black text-red-600 select-all tracking-wider text-base">{p.number}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm">
        <h3 className="font-black text-lg text-zinc-900 mb-5 flex items-center gap-2"><Phone size={20} className="text-red-500"/> Contact Info</h3>
        <div className="space-y-4">
          <input required name="name" value={form.name} onChange={handleChange} placeholder="Full Name *" className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-5 py-3.5 text-sm font-bold focus:ring-4 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all shadow-inner" />
          <input required type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number *" className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-5 py-3.5 text-sm font-bold focus:ring-4 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all shadow-inner" />
          <input type="tel" name="whatsapp" value={form.whatsapp} onChange={handleChange} placeholder="WhatsApp Number (Optional)" className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-5 py-3.5 text-sm font-bold focus:ring-4 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all shadow-inner" />
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm">
        <div className="flex justify-between items-center mb-5">
          <h3 className="font-black text-lg text-zinc-900 flex items-center gap-2"><MapPin size={20} className="text-red-500"/> Delivery Location</h3>
          <button type="button" onClick={getLocation} className="text-xs font-black text-blue-700 bg-blue-50 px-4 py-2 rounded-xl flex items-center gap-1.5 hover:bg-blue-100 transition-colors btn-3d">
            {locating ? <span className="animate-pulse">Locating...</span> : <><Navigation size={14}/> Get GPS</>}
          </button>
        </div>
        <div className="space-y-4">
          {form.locationLink && <div className="text-xs font-bold bg-green-50 text-green-700 p-3 rounded-xl flex items-center gap-2 border border-green-200"><CheckCircle2 size={16}/> GPS Location Captured</div>}
          <div className="grid grid-cols-2 gap-4">
            <input name="house" value={form.house} onChange={handleChange} placeholder="House / Flat No." className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-5 py-3.5 text-sm font-bold focus:ring-4 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all shadow-inner" />
            <input name="street" value={form.street} onChange={handleChange} placeholder="Street No." className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-5 py-3.5 text-sm font-bold focus:ring-4 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all shadow-inner" />
          </div>
          <input required name="area" value={form.area} onChange={handleChange} placeholder="Area / Block / Sector *" className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-5 py-3.5 text-sm font-bold focus:ring-4 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all shadow-inner" />
          <input required name="city" value={form.city} onChange={handleChange} placeholder="City *" className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-5 py-3.5 text-sm font-bold focus:ring-4 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all shadow-inner" readOnly />
          <textarea name="address" value={form.address} onChange={handleChange} placeholder="Complete Address Details *" rows="3" className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-5 py-3.5 text-sm font-bold focus:ring-4 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all shadow-inner resize-none"></textarea>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm">
         <h3 className="font-black text-lg text-zinc-900 mb-5 flex items-center gap-2"><List size={20} className="text-red-500"/> Extra Notes</h3>
         <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Any special instructions for the chef or rider?" rows="3" className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-5 py-3.5 text-sm font-bold focus:ring-4 focus:ring-red-500/20 focus:border-red-500 outline-none transition-all shadow-inner resize-none"></textarea>
      </div>

      <button type="submit" className="w-full bg-[#25D366] text-white font-black py-5 rounded-2xl text-lg hover:bg-[#1da851] shadow-xl shadow-[#25D366]/20 flex items-center justify-center gap-3 btn-3d mt-4">
        <MessageSquare size={24}/> Send Order via WhatsApp
      </button>
    </form>
  );
}

function AboutPage() {
  return (
    <div className="py-20 animate-in fade-in">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-zinc-900 mb-4">About Al Sheikh Little Chef</h1>
          <div className="w-20 h-1 bg-red-600 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-zinc-600 font-medium leading-relaxed">Lahore's ultimate destination for authentic and juicy grills.</p>
        </div>
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-zinc-100">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-left">
              <h2 className="text-3xl font-bold text-zinc-800">Our Story</h2>
              <p className="text-zinc-600 leading-relaxed text-justify">Located in Karim Park and other premium locations in Lahore, Al Sheikh Little Chef has built a robust reputation for grilling perfection. Our Balochi Sajji is marinated in traditional secret spices and slow-cooked to juicy tenderness, while our BBQ botis and fresh seekh kababs represent authentic desi mastery.</p>
              <div className="bg-red-50 p-4 rounded-2xl border border-red-100/60 space-y-2">
                <span className="font-black text-red-800 text-xs block uppercase">EasyPaisa / JazzCash Payments:</span>
                <span className="text-xs text-zinc-600 block">We accept online bank transfers directly to our account numbers. Simply capture the receipt and share it on WhatsApp!</span>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-zinc-900 rounded-3xl overflow-hidden flex items-center justify-center relative shadow-2xl">
                 <img src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80" alt="Little Chef Kitchen" className="absolute inset-0 w-full h-full object-cover opacity-30" />
                 <div className="text-center relative z-10">
                   <div className="text-yellow-500 font-black text-2xl tracking-widest uppercase mb-2">Since</div>
                   <div className="text-white text-6xl font-black opacity-50">EST.</div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminPage({ menuItems }) {
  return (
    <div className="min-h-screen bg-zinc-100 py-10 animate-in fade-in">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-zinc-200">
          <div className="bg-zinc-900 text-white p-8 flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-black flex items-center gap-3"><LayoutDashboard /> Admin Dashboard</h1>
              <p className="text-zinc-400 mt-2 font-medium">Manage your restaurant menu and view orders.</p>
            </div>
          </div>
          <div className="p-8">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-zinc-100">
                  <th className="p-4">Name</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>
              <tbody>
                {menuItems.slice(0, 10).map(item => (
                  <tr key={item.id} className="border-b">
                    <td className="p-4 font-bold">{item.name}</td>
                    <td className="p-4">{item.category}</td>
                    <td className="p-4"><button className="text-blue-600">Edit</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}