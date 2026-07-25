import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  MapPin, ShoppingCart, Phone, Menu as MenuIcon, X, Plus, Minus, Trash2, 
  Home, Info, Image as ImageIcon, MessageSquare, Star, 
  Navigation, Clock, Utensils, ArrowRight, ShieldCheck, 
  Settings, CheckCircle2, LayoutDashboard, List, Wallet, Award, CreditCard, Smartphone, ZoomIn, ZoomOut, RotateCcw, ChevronDown, Send, User, ExternalLink, Download, Maximize2, Sparkles
} from 'lucide-react';

// ============================================================================
// ADVANCED 3D CSS STYLES FOR ULTRA-PROFESSIONAL HD EXPERIENCE
// ============================================================================
const global3DCss = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800;900&display=swap');

  body {
    font-family: 'Plus Jakarta Sans', sans-serif;
    background-color: #09090b;
    color: #f4f4f5;
  }

  .text-3d-glow {
    color: #ffffff;
    text-shadow: 
      0 0 12px rgba(239, 68, 68, 0.6),
      0 0 24px rgba(239, 68, 68, 0.4),
      2px 2px 0px #991b1b,
      4px 4px 0px #7f1d1d,
      6px 6px 14px rgba(0,0,0,0.8);
  }

  /* STYLISH 3D HEADER TEXT STYLES */
  .text-3d-header-title {
    color: #ef4444;
    font-weight: 900;
    text-shadow: 
      1px 1px 0px #b91c1c,
      2px 2px 0px #991b1b,
      3px 3px 0px #7f1d1d,
      4px 4px 8px rgba(0, 0, 0, 0.8);
    letter-spacing: 0.08em;
  }

  .text-3d-header-tagline {
    color: #fbbf24;
    font-weight: 900;
    text-shadow: 
      1px 1px 0px #d97706,
      2px 2px 4px rgba(0, 0, 0, 0.9);
    letter-spacing: 0.22em;
  }

  .text-3d-title {
    color: #ef4444;
    text-shadow: 1px 1px 0px #991b1b, 2px 2px 0px #7f1d1d, 4px 4px 8px rgba(0,0,0,0.6);
    letter-spacing: 0.05em;
  }

  .sharp-hd-image {
    image-rendering: -webkit-optimize-contrast;
    image-rendering: crisp-edges;
    image-rendering: high-quality;
    backface-visibility: hidden;
    transform: translateZ(0);
  }
  
  .animate-float {
    animation: float 5s ease-in-out infinite;
  }
  
  .animate-float-delayed {
    animation: float 5s ease-in-out 2.5s infinite;
  }
  
  .animate-pulse-slow {
    animation: pulseSlow 4s ease-in-out infinite;
  }
  
  @keyframes float {
    0% { transform: translateY(0px) rotate(0deg) rotateX(0deg); }
    50% { transform: translateY(-16px) rotate(1.5deg) rotateX(4deg); }
    100% { transform: translateY(0px) rotate(0deg) rotateX(0deg); }
  }

  @keyframes pulseSlow {
    0%, 100% { opacity: 0.35; transform: scale(1); }
    50% { opacity: 0.7; transform: scale(1.08); }
  }
  
  .card-3d-perspective {
    perspective: 1200px;
  }

  .card-3d-hover {
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    transform-style: preserve-3d;
  }
  
  .card-3d-hover:hover {
    transform: translateY(-12px) rotateX(4deg) rotateY(-2deg) scale(1.02);
    box-shadow: 
      0 30px 60px -12px rgba(0, 0, 0, 0.5),
      0 0 35px rgba(239, 68, 68, 0.2);
  }
  
  .btn-3d {
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 6px 0px #7f1d1d, 0 10px 20px rgba(0,0,0,0.4);
    transform: translateY(0);
  }
  
  .btn-3d:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 0px #7f1d1d, 0 14px 25px rgba(220, 38, 38, 0.4);
  }

  .btn-3d:active {
    transform: translateY(4px);
    box-shadow: 0 2px 0px #7f1d1d, 0 4px 10px rgba(0,0,0,0.2);
  }

  .btn-3d-green {
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 6px 0px #128c7e, 0 10px 20px rgba(0,0,0,0.3);
  }

  .btn-3d-green:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 0px #128c7e, 0 14px 25px rgba(37, 211, 102, 0.4);
  }

  .btn-3d-green:active {
    transform: translateY(4px);
    box-shadow: 0 2px 0px #128c7e;
  }

  .custom-scrollbar::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  .custom-scrollbar::-webkit-scrollbar-track {
    background: #09090b;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb {
    background: #ef4444;
    border-radius: 4px;
  }

  .glass-3d-card {
    background: rgba(24, 24, 27, 0.8);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    border: 1px solid rgba(255, 255, 255, 0.12);
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
  }
`;

// ============================================================================
// BULLETPROOF GLOBAL WHATSAPP NUMBER
// ============================================================================
const GLOBAL_WHATSAPP_NUMBER = "923004506277"; 

// ============================================================================
// USER-PROVIDED EXACT IMAGE URL CONSTANTS
// ============================================================================
const USER_LOGO_IMAGE = "https://i.postimg.cc/bDZpkxqh/logo.jpg";
const USER_HERO_IMAGE_1 = "https://i.postimg.cc/yD6q0mTP/hero.jpg";
const USER_HERO_IMAGE_2 = "https://i.postimg.cc/rDzkvGtQ/hero2.jpg";

// FALLBACK SAFE FOOD IMAGE IF ANY LINK IS TEMPORARILY UNREACHABLE
const SAFE_FALLBACK_FOOD_IMG = "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80";

// ============================================================================
// BRAND LOGO COMPONENT
// ============================================================================
const LogoComponent = ({ size = "medium", onClick }) => {
  const sizeClasses = size === "small" ? "w-14 h-14" : size === "large" ? "w-72 h-72 md:w-80 md:h-80" : "w-16 h-16";
  
  return (
    <div 
      onClick={onClick}
      className={`${sizeClasses} rounded-full border-4 border-amber-500/80 flex items-center justify-center shadow-[0_10px_30px_rgba(239,68,68,0.5)] overflow-hidden shrink-0 transition-transform duration-300 hover:scale-110 active:scale-95 bg-zinc-900 cursor-pointer relative group/logo`}
      title="Click to view Logo picture in full clarity"
    >
      <img 
        src={USER_LOGO_IMAGE} 
        alt="Al Sheikh Little Chef Logo" 
        className="w-full h-full object-cover sharp-hd-image"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = SAFE_FALLBACK_FOOD_IMG;
        }}
      />
      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover/logo:opacity-100 transition-opacity flex items-center justify-center">
        <ZoomIn size={18} className="text-amber-400 drop-shadow-md" />
      </div>
    </div>
  );
};

// ============================================================================
// ULTRA HD 3D HERO DISPLAY SHOWCASE
// ============================================================================
const HeroImageComponent = () => {
  return (
    <div className="relative group card-3d-perspective flex items-center justify-center py-6">
      <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-orange-500 to-amber-500 rounded-full blur-3xl opacity-50 group-hover:opacity-80 transition-opacity animate-pulse-slow"></div>
      
      <div className="w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] rounded-[3rem] border-4 border-amber-500/60 bg-gradient-to-b from-zinc-900 via-zinc-950 to-black shadow-[0_30px_70px_rgba(0,0,0,0.9)] overflow-hidden relative flex flex-col items-center justify-between p-6 animate-float transition-all duration-500 card-3d-hover">
        
        <div className="w-full flex items-center justify-between border-b border-zinc-800 pb-3 z-10">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-red-600 rounded-full flex items-center justify-center text-white font-black text-xs shadow-md">
              <span>👨‍🍳</span>
            </div>
            <span className="font-black text-xs sm:text-sm text-amber-400 tracking-wider uppercase">Al Sheikh Little Chef</span>
          </div>
          <span className="bg-red-600 text-white font-black text-[9px] uppercase px-2.5 py-1 rounded-full tracking-widest shadow-md">
            Grill Master
          </span>
        </div>

        <div className="relative w-full flex-1 flex items-center justify-center my-2">
          <div className="absolute left-2 w-48 h-48 sm:w-60 sm:h-60 rounded-2xl overflow-hidden border-2 border-red-500/50 shadow-2xl transform -rotate-6 group-hover:-rotate-3 transition-transform duration-500 z-10 bg-zinc-900">
            <img 
              src={USER_HERO_IMAGE_1} 
              alt="Al Sheikh Grill Specialty" 
              className="w-full h-full object-cover sharp-hd-image"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = SAFE_FALLBACK_FOOD_IMG;
              }}
            />
            <div className="absolute bottom-2 left-2 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-black text-amber-400 uppercase border border-amber-500/30">
              Fresh BBQ & Sajji
            </div>
          </div>

          <div className="absolute right-2 w-48 h-48 sm:w-60 sm:h-60 rounded-full overflow-hidden border-4 border-amber-400 shadow-2xl transform rotate-6 group-hover:rotate-12 transition-transform duration-500 z-20 bg-zinc-900">
            <img 
              src={USER_HERO_IMAGE_2} 
              alt="Al Sheikh Special Platter" 
              className="w-full h-full object-cover sharp-hd-image"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80";
              }}
            />
            <div className="absolute bottom-3 right-3 bg-red-600 text-white px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-lg">
              Hot Deals
            </div>
          </div>
        </div>

        <div className="w-full text-center bg-zinc-900/90 backdrop-blur-md p-3 rounded-2xl border border-zinc-800 z-30 shadow-lg">
          <p className="text-xs sm:text-sm font-black text-white tracking-wide">Authentic Desi Grill & Fast Food</p>
          <p className="text-[10px] font-bold text-amber-400 uppercase tracking-widest mt-0.5">Karim Park, Lahore</p>
        </div>
      </div>

      <div className="absolute -top-2 -right-2 bg-white/95 backdrop-blur-md text-zinc-950 font-black px-5 py-2.5 rounded-2xl shadow-[0_15px_30px_rgba(0,0,0,0.4)] flex items-center gap-2 text-xs transform rotate-6 animate-float-delayed border border-amber-400 z-40">
        <Star size={16} fill="#eab308" className="text-yellow-500 animate-spin" style={{ animationDuration: '8s' }}/> 
        <span>5-Star Rated Desi Grill</span>
      </div>

      <div className="absolute -bottom-4 -left-2 bg-red-600 text-white font-black px-5 py-3 rounded-2xl shadow-[0_15px_30px_rgba(220,38,38,0.5)] flex items-center gap-2 text-xs transform -rotate-6 animate-float border-2 border-red-400 z-40">
        <ShieldCheck size={18} className="text-amber-300"/> 
        <span>100% Halal Fresh</span>
      </div>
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
// ULTRA-HIGH RESOLUTION DIRECT IMAGE LINKS FOR OFFICIAL MENU CARDS
// ============================================================================
const MENU_CARDS = [
  {
    id: "card_deals",
    title: "Official Deals & Special Platter Menu",
    subtitle: "Includes Little Chef Special Platter, Deals 1 to 5 & Event Booking",
    image: "https://i.postimg.cc/dkmzyKnD/menu-deals.jpg",
    highResImage: "https://i.postimg.cc/dkmzyKnD/menu-deals.jpg"
  },
  {
    id: "card_main",
    title: "Official Bar-B-Q, Sajji, Karahi & Tawa Menu",
    subtitle: "Complete Desi Cuisine & Bar-B-Q Price List",
    image: "https://i.postimg.cc/tZSNfS4F/menu-main.jpg",
    highResImage: "https://i.postimg.cc/tZSNfS4F/menu-main.jpg"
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
// HIGHLY ACCURATE MATCHING HD DISH IMAGES
// ============================================================================
const imgBBQ = "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80";
const imgMalaiBoti = "https://images.unsplash.com/photo-1628294895950-9805252327bc?auto=format&fit=crop&w=600&q=80";
const imgKastooriBoti = "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=600&q=80";
const imgKabab = "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=600&q=80";
const imgSajji = "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80";
const imgKarahi = "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80";
const imgWhiteKarahi = "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80";
const imgHandi = "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=600&q=80";
const imgReshmiHandi = "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?auto=format&fit=crop&w=600&q=80";
const imgTawaPiece = "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80";
const imgQeema = "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80";
const imgChargha = "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=600&q=80";
const imgFish = "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80";
const imgDeals = "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80";
const imgPlatter = "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=600&q=80";
const imgChickenPiece = "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=600&q=80";

// VISUAL CATEGORIES FOR HOME PAGE
const QUICK_CATEGORIES = [
  { name: 'Deals', img: imgDeals },
  { name: 'Little Chef Special Platter', img: imgPlatter },
  { name: 'Bar-B-Q', img: imgBBQ },
  { name: 'Kabab', img: imgKabab },
  { name: 'Chicken Piece', img: imgChickenPiece },
  { name: 'Balochi Sajji', img: imgSajji },
  { name: 'Karahi', img: imgKarahi },
  { name: 'Boneless Handi', img: imgHandi },
  { name: 'Tawa Chicken', img: imgTawaPiece },
  { name: 'Grill Chargha', img: imgChargha },
  { name: 'Fish', img: imgFish }
];

const INITIAL_MENU = [
  // --- 1. DEALS ---
  { id: "deal_1", name: "DEAL 1", category: "Deals", image: imgDeals, desc: "Malai Boti 3 Pcs, Kastoori Boti 3 Pcs, 2 Kabab, Roghani Naan, Regular Drink", price: 850 },
  { id: "deal_2", name: "DEAL 2", category: "Deals", image: imgSajji, desc: "Quarter Leg Sajji, Nebletts 6 Pcs, 2 Reshmi Kabab, 2 Regular Drinks", price: 1400 },
  { id: "deal_3", name: "DEAL 3", category: "Deals", image: imgBBQ, desc: "Chicken Leg Piece, Malai Boti 3 Pcs, Kastoori Boti 3 Pcs, 4 Kabab, 2 Roghani Naan, 2 Regular Drink", price: 1570 },
  { id: "deal_4", name: "DEAL 4", category: "Deals", image: imgHandi, desc: "Half Makhni Handi, 1 Plate Kabab Masala, Pao Sheesh Tao Boneless, 3 Reshmi Kabab, 1 Quarter Sajji, 2 Rogni Naan Special, 1 Half Liter Drink", price: 2999 },
  { id: "deal_5", name: "DEAL 5", category: "Deals", image: imgKarahi, desc: "Half kg Chicken Karahi, Pao Sweet Pari Boti, 5 Pieces Gola Kabab, B.B.Q. Leg Piece, Chicken White Qeema, 1 Quarter Sajji, 3 Rogni Naan, 1 Liter Drink", price: 3799 },

  // --- 2. LITTLE CHEF SPECIAL PLATTER ---
  { id: "deal_platter", name: "LITTLE CHEF SPECIAL PLATTER", category: "Little Chef Special Platter", image: imgPlatter, desc: "1 Half Reshmi Handi, Half kg Chicken Karahi, 1 Full Chicken Qeema, 1 B.B.Q. Leg Piece, 1 Quarter Kastoori Boti, 1 Quarter Achari Boti, 1 Quarter Malai Boti, 1 Quarter Gola Kabab, 1 Quarter Gola Cheese Kabab, 1 Quarter Sajji, 5 Rogni Naan, 1 Jumbo Drink, Raita + Chatni", price: 6499 },

  // --- 3. BAR-B-Q ---
  { id: "bbq_1", name: "Nablets", category: "Bar-B-Q", image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Regular', price: 280 }, { name: 'Quarter', price: 430 }, { name: 'Half', price: 850 }, { name: 'Full (kg)', price: 1700 }] },
  { id: "bbq_2", name: "Chicken Tikka", category: "Bar-B-Q", image: imgBBQ, variants: [{ name: 'Regular', price: 250 }, { name: 'Quarter', price: 380 }, { name: 'Half', price: 750 }, { name: 'Full (kg)', price: 1500 }] },
  { id: "bbq_3", name: "Malai Boti", category: "Bar-B-Q", image: imgMalaiBoti, variants: [{ name: 'Regular', price: 300 }, { name: 'Quarter', price: 450 }, { name: 'Half', price: 900 }, { name: 'Full (kg)', price: 1800 }] },
  { id: "bbq_4", name: "Kastoori Boti", category: "Bar-B-Q", image: imgKastooriBoti, variants: [{ name: 'Regular', price: 310 }, { name: 'Quarter', price: 480 }, { name: 'Half', price: 900 }, { name: 'Full (kg)', price: 1900 }] },
  { id: "bbq_5", name: "Green Boti", category: "Bar-B-Q", image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Regular', price: 320 }, { name: 'Quarter', price: 480 }, { name: 'Half', price: 900 }, { name: 'Full (kg)', price: 1900 }] },
  { id: "bbq_6", name: "Achari Boti", category: "Bar-B-Q", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Regular', price: 320 }, { name: 'Quarter', price: 480 }, { name: 'Half', price: 900 }, { name: 'Full (kg)', price: 1900 }] },
  { id: "bbq_7", name: "Sweet Peri Boti", category: "Bar-B-Q", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Regular', price: 320 }, { name: 'Quarter', price: 480 }, { name: 'Half', price: 900 }, { name: 'Full (kg)', price: 1900 }] },
  { id: "bbq_8", name: "Sheesh Tao Boti", category: "Bar-B-Q", image: "https://images.unsplash.com/photo-1532636875304-0c8fe119ff91?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Regular', price: 320 }, { name: 'Quarter', price: 480 }, { name: 'Half', price: 900 }, { name: 'Full (kg)', price: 1900 }] },
  { id: "bbq_9", name: "Cheese Boti", category: "Bar-B-Q", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Regular', price: 400 }, { name: 'Quarter', price: 550 }, { name: 'Half', price: 1100 }, { name: 'Full (kg)', price: 2100 }] },
  { id: "bbq_10", name: "Irani Tikka", category: "Bar-B-Q", image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Regular', price: 300 }, { name: 'Quarter', price: 400 }, { name: 'Half', price: 800 }, { name: 'Full (kg)', price: 1600 }] },

  // --- 4. KABAB ---
  { id: "kabab_1", name: "Chicken Kabab", category: "Kabab", image: imgKabab, variants: [{ name: 'Regular', price: 120 }, { name: 'Half', price: 800 }, { name: 'Full (kg)', price: 1600 }] },
  { id: "kabab_2", name: "Chicken Green Kabab", category: "Kabab", image: "https://images.unsplash.com/photo-1628294895950-9805252327bc?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Regular', price: 130 }, { name: 'Half', price: 850 }, { name: 'Full (kg)', price: 1650 }] },
  { id: "kabab_3", name: "Reshmi Kabab", category: "Kabab", image: imgKabab, variants: [{ name: 'Regular', price: 130 }, { name: 'Half', price: 850 }, { name: 'Full (kg)', price: 1700 }] },
  { id: "kabab_4", name: "Gola Kabab", category: "Kabab", image: "https://images.unsplash.com/photo-1532636875304-0c8fe119ff91?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Regular', price: 130 }, { name: 'Half', price: 850 }, { name: 'Full (kg)', price: 1700 }] },
  { id: "kabab_5", name: "Little Chef Special Kabab", category: "Kabab", image: "https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Regular', price: 150 }, { name: 'Half', price: 1000 }, { name: 'Full (kg)', price: 1980 }] },
  { id: "kabab_6", name: "Gola Cheese Kabab", category: "Kabab", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Regular', price: 160 }, { name: 'Half', price: 1050 }, { name: 'Full (kg)', price: 2100 }] },
  { id: "kabab_7", name: "Chicken Cheese Kabab", category: "Kabab", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Regular', price: 150 }, { name: 'Half', price: 1050 }, { name: 'Full (kg)', price: 2050 }] },
  { id: "kabab_8", name: "Beef Kabab", category: "Kabab", image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Regular', price: 140 }, { name: 'Half', price: 850 }, { name: 'Full (kg)', price: 1700 }] },
  { id: "kabab_9", name: "Beef Cheese Kabab", category: "Kabab", image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Regular', price: 170 }, { name: 'Half', price: 1100 }, { name: 'Full (kg)', price: 2200 }] },

  // --- 5. CHICKEN PIECE ---
  { id: "cpiece_1", name: "Chicken Chest Piece", category: "Chicken Piece", image: imgChickenPiece, price: 480 },
  { id: "cpiece_2", name: "Chicken Leg Piece", category: "Chicken Piece", image: imgSajji, price: 450 },
  { id: "cpiece_3", name: "Malai Piece", category: "Chicken Piece", image: imgMalaiBoti, price: 500 },

  // --- 6. BALOCHI SAJJI ---
  { id: "sajji_1", name: "Sajji", category: "Balochi Sajji", image: imgSajji, variants: [{ name: 'Quarter Leg', price: 700 }, { name: 'Quarter Chest', price: 750 }, { name: 'Half', price: 1200 }, { name: 'Full (kg)', price: 2400 }] },
  { id: "sajji_2", name: "Kastori Sajji", category: "Balochi Sajji", image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Quarter Leg', price: 750 }, { name: 'Quarter Chest', price: 800 }, { name: 'Half', price: 1300 }, { name: 'Full (kg)', price: 2600 }] },
  { id: "sajji_3", name: "Achari Sajji", category: "Balochi Sajji", image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Quarter Leg', price: 750 }, { name: 'Quarter Chest', price: 800 }, { name: 'Half', price: 1300 }, { name: 'Full (kg)', price: 2600 }] },

  // --- 7. KARAHI ---
  { id: "karahi_1", name: "Mutton Karahi", category: "Karahi", image: imgKarahi, variants: [{ name: 'Half (kg)', price: 1899 }, { name: 'Full (kg)', price: 3799 }] },
  { id: "karahi_2", name: "Mutton White Makhni Karahi", category: "Karahi", image: imgWhiteKarahi, variants: [{ name: 'Half (kg)', price: 1999 }, { name: 'Full (kg)', price: 3999 }] },
  { id: "karahi_3", name: "Chicken Karahi", category: "Karahi", image: imgKarahi, variants: [{ name: 'Half (kg)', price: 999 }, { name: 'Full (kg)', price: 1799 }] },
  { id: "karahi_4", name: "Chicken White Karahi", category: "Karahi", image: imgWhiteKarahi, variants: [{ name: 'Half (kg)', price: 1099 }, { name: 'Full (kg)', price: 2099 }] },
  { id: "karahi_5", name: "Beef Karahi", category: "Karahi", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Half (kg)', price: 1499 }, { name: 'Full (kg)', price: 2799 }] },

  // --- 8. BONELESS HANDI ---
  { id: "handi_1", name: "Special Reshmi Boti Handi", category: "Boneless Handi", image: imgReshmiHandi, variants: [{ name: 'Half Plate', price: 800 }, { name: 'Full Plate', price: 1500 }] },
  { id: "handi_2", name: "Chicken Makhni Handi", category: "Boneless Handi", image: imgHandi, variants: [{ name: 'Half Plate', price: 800 }, { name: 'Full Plate', price: 1500 }] },
  { id: "handi_3", name: "Kastori Boti Handi", category: "Boneless Handi", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Half Plate', price: 800 }, { name: 'Full Plate', price: 1500 }] },
  { id: "handi_4", name: "White Badami Handi", category: "Boneless Handi", image: imgWhiteKarahi, variants: [{ name: 'Half Plate', price: 800 }, { name: 'Full Plate', price: 1500 }] },
  { id: "handi_5", name: "Achari Handi", category: "Boneless Handi", image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80", variants: [{ name: 'Half Plate', price: 800 }, { name: 'Full Plate', price: 1500 }] },
  { id: "handi_6", name: "Jangli Tawa Handi", category: "Boneless Handi", image: imgKarahi, variants: [{ name: 'Half Plate', price: 700 }, { name: 'Full Plate', price: 1300 }] },

  // --- 9. TAWA CHICKEN ---
  { id: "tawa_1", name: "Chatkhara Tawa Piece", category: "Tawa Chicken", image: imgTawaPiece, price: 750 },
  { id: "tawa_2", name: "Gravy Tawa Piece", category: "Tawa Chicken", image: imgKarahi, price: 800 },
  { id: "tawa_3", name: "Boneless Tawa Piece", category: "Tawa Chicken", image: imgReshmiHandi, price: 800 },
  { id: "tawa_4", name: "Malai Tawa Piece", category: "Tawa Chicken", image: imgMalaiBoti, price: 900 },
  { id: "tawa_5", name: "Bonless Malai Tawa Piece", category: "Tawa Chicken", image: imgMalaiBoti, price: 900 },
  { id: "tawa_6", name: "Chicken Gravy Kabab", category: "Tawa Chicken", image: "https://images.unsplash.com/photo-1589187151032-573541a07e53?auto=format&fit=crop&w=600&q=80", price: 480 },
  { id: "tawa_7", name: "Beef Gravy Kabab", category: "Tawa Chicken", image: "https://images.unsplash.com/photo-1589187151032-573541a07e53?auto=format&fit=crop&w=600&q=80", price: 480 },
  { id: "tawa_8", name: "Chicken Qeema", category: "Tawa Chicken", image: imgQeema, price: 750 },
  { id: "tawa_9", name: "Chicken Egg Qeema", category: "Tawa Chicken", image: "https://images.unsplash.com/photo-1606471191009-63994c53433b?auto=format&fit=crop&w=600&q=80", price: 800 },
  { id: "tawa_10", name: "Chicken White Qeema", category: "Tawa Chicken", image: "https://images.unsplash.com/photo-1606471191009-63994c53433b?auto=format&fit=crop&w=600&q=80", price: 900 },
  { id: "tawa_11", name: "Beef Qeema", category: "Tawa Chicken", image: imgQeema, price: 1000 },

  // --- 10. GRILL CHARGHA ---
  { id: "chargha_1", name: "Grill Chargha", category: "Grill Chargha", image: imgChargha, price: 1700 },

  // --- 11. FISH ---
  { id: "fish_1", name: "Grill Fish", category: "Fish", image: imgFish, variants: [{ name: 'Full (kg)', price: 1680 }] },
  { id: "fish_2", name: "Crispy Finger Fish", category: "Fish", image: imgFish, variants: [{ name: 'Full (kg)', price: 2800 }] },
  { id: "fish_3", name: "Fish Karahi", category: "Fish", image: imgFish, variants: [{ name: 'Full (kg)', price: 2800 }] }
];

const CATEGORIES = [...new Set(INITIAL_MENU.map(item => item.category))];

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const [zoomedImage, setZoomedImage] = useState(null); 
  const [zoomScale, setZoomScale] = useState(1);
  const [menuItems] = useState(INITIAL_MENU);
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);

  useEffect(() => {
    document.title = `${BUSINESS_INFO.name} | ${BUSINESS_INFO.tagline}`;
  }, []);

  const openZoomModal = (imgUrl) => {
    setZoomedImage(imgUrl);
    setZoomScale(1);
  };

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

  const navigateTo = (page, categoryName = null) => {
    setCurrentPage(page);
    if (categoryName) {
      setActiveCategory(categoryName);
    }
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100 selection:bg-red-600 selection:text-white overflow-x-hidden">
      <style>{global3DCss}</style>

      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-zinc-950/90 backdrop-blur-xl shadow-2xl border-b border-zinc-800">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* LOGO ICON - CLICKING OPENS FULL HD LOGO PICTURE IN LIGHTBOX */}
            <LogoComponent size="small" onClick={() => openZoomModal(USER_LOGO_IMAGE)} />
            
            {/* BRAND TEXT - 3D STYLED AND CLICKABLE TO HOME */}
            <div className="flex flex-col justify-center cursor-pointer group" onClick={() => navigateTo('home')}>
              <h1 className="text-2xl font-black uppercase leading-none text-3d-header-title group-hover:scale-105 transition-transform duration-300">
                Little Chef
              </h1>
              <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.22em] mt-1 text-3d-header-tagline">
                Your Always Favorite
              </p>
            </div>
          </div>

          <nav className="hidden xl:flex items-center gap-7 font-bold text-xs uppercase tracking-widest text-zinc-300">
            <button onClick={() => navigateTo('home')} className={`hover:text-red-500 hover:-translate-y-0.5 transition-all ${currentPage === 'home' ? 'text-red-500 font-black' : ''}`}>Home</button>
            <button onClick={() => navigateTo('menu')} className={`hover:text-red-500 hover:-translate-y-0.5 transition-all ${currentPage === 'menu' ? 'text-red-500 font-black' : ''}`}>Menu</button>
            <button onClick={() => navigateTo('menucards')} className={`hover:text-red-500 hover:-translate-y-0.5 transition-all ${currentPage === 'menucards' ? 'text-red-500 font-black' : 'text-amber-400'}`}>Your Full Menu Pictures</button>
            <button onClick={() => navigateTo('reviews')} className={`hover:text-red-500 hover:-translate-y-0.5 transition-all ${currentPage === 'reviews' ? 'text-red-500 font-black' : ''}`}>Reviews</button>
            <button onClick={() => navigateTo('branches')} className={`hover:text-red-500 hover:-translate-y-0.5 transition-all ${currentPage === 'branches' ? 'text-red-500 font-black' : ''}`}>Branches</button>
            <button onClick={() => navigateTo('about')} className={`hover:text-red-500 hover:-translate-y-0.5 transition-all ${currentPage === 'about' ? 'text-red-500 font-black' : ''}`}>About</button>
          </nav>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsCallModalOpen(true)}
              className="hidden sm:flex items-center gap-2 bg-red-600/10 border border-red-500/30 text-red-400 px-4 py-2 rounded-xl font-black text-xs btn-3d hover:bg-red-600 hover:text-white transition-colors"
            >
              <Phone size={16} /> Call Sim
            </button>
            <a href={`https://wa.me/${GLOBAL_WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" 
               className="hidden md:flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-xl font-black text-xs btn-3d-green">
              <MessageSquare size={16} /> WhatsApp
            </a>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 text-zinc-200 btn-3d bg-zinc-900 rounded-full hover:bg-red-600 border border-zinc-700 transition-colors"
            >
              <ShoppingCart size={20} />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full shadow-md border-2 border-zinc-900 animate-bounce">
                  {cart.length}
                </span>
              )}
            </button>

            {/* THREE LINES HAMBURGER MENU BUTTON */}
            <button 
              className="xl:hidden p-2.5 bg-zinc-900 border border-zinc-700 text-zinc-200 rounded-xl hover:bg-red-600 hover:text-white transition-colors btn-3d flex items-center gap-2" 
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <MenuIcon size={20} /> <span className="text-xs font-black tracking-widest uppercase hidden sm:block">Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-zinc-950/80 backdrop-blur-md flex justify-end">
          <div className="w-[85%] max-w-sm bg-zinc-900 text-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right-full duration-300 border-l border-zinc-800">
            <div className="p-5 border-b border-zinc-800 flex justify-between items-center bg-zinc-950 shadow-sm z-10">
              <span className="font-black text-xl text-red-500 text-3d-title">Navigation</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-zinc-800 rounded-full text-zinc-400 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <div className="p-5 flex flex-col gap-3 font-black text-base uppercase tracking-wider text-zinc-300 overflow-y-auto">
              <button onClick={() => navigateTo('home')} className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-800/50 border border-zinc-700 text-left hover:text-red-500 transition"><Home size={20}/> Home</button>
              <button onClick={() => navigateTo('menu')} className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-800/50 border border-zinc-700 text-left hover:text-red-500 transition"><Utensils size={20}/> Order Online Menu</button>
              <button onClick={() => navigateTo('menucards')} className="flex items-center gap-4 p-4 rounded-2xl bg-red-600/20 border border-red-500/40 text-red-400 text-left"><ImageIcon size={20}/> Your Full Menu Pictures</button>
              <button onClick={() => navigateTo('reviews')} className="flex items-center gap-4 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-left"><Star size={20}/> Customer Reviews</button>
              <button onClick={() => navigateTo('branches')} className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-800/50 border border-zinc-700 text-left hover:text-red-500 transition"><MapPin size={20}/> Our Outlets</button>
              <button onClick={() => navigateTo('about')} className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-800/50 border border-zinc-700 text-left hover:text-red-500 transition"><Info size={20}/> About Us</button>
            </div>
            <div className="mt-auto p-6 bg-zinc-950 border-t border-zinc-800">
              <a href={`https://wa.me/${GLOBAL_WHATSAPP_NUMBER}`} className="flex items-center justify-center gap-2 bg-[#25D366] text-white p-4 rounded-2xl font-black text-base btn-3d-green">
                <MessageSquare size={20} /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      )}

      {/* PAGE CONTENT */}
      <main className="min-h-[80vh]">
        {currentPage === 'home' && <HomePage navigateTo={navigateTo} openCallModal={() => setIsCallModalOpen(true)} onZoomImage={openZoomModal} />}
        {currentPage === 'menu' && <MenuPage menuItems={menuItems} addToCart={addToCart} onZoomImage={openZoomModal} activeCategory={activeCategory} setActiveCategory={setActiveCategory} />}
        {currentPage === 'menucards' && <MenuCardsPage onZoomImage={openZoomModal} />}
        {currentPage === 'reviews' && <ReviewsPage reviews={reviews} onAddReview={addReview} />}
        {currentPage === 'branches' && <BranchesPage />}
        {currentPage === 'about' && <AboutPage />}
      </main>

      {/* FOOTER */}
      <footer className="bg-zinc-950 text-zinc-400 pt-16 pb-8 border-t-[6px] border-red-600 relative overflow-hidden">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10 relative z-10">
          <div className="glass-3d-card p-6 rounded-3xl">
            <div className="flex items-center gap-3 mb-6">
              <LogoComponent size="small" onClick={() => openZoomModal(USER_LOGO_IMAGE)} />
              <div>
                <h2 className="text-xl font-black text-white uppercase leading-none text-3d-header-title">Little Chef</h2>
                <p className="text-[10px] font-bold text-amber-400 uppercase tracking-widest mt-1 text-3d-header-tagline">Your Always Favorite</p>
              </div>
            </div>
            <p className="text-xs text-zinc-400 mb-6 leading-relaxed font-medium">
              Premium fresh and authentic Desi cuisine, Balochi Sajji, BBQ, and Tawa items delivered fresh in Lahore.
            </p>
            <div className="flex gap-3">
              <a href={BUSINESS_INFO.facebook} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                <FacebookIcon />
              </a>
              <a href={BUSINESS_INFO.instagram} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-all">
                <InstagramIcon />
              </a>
              <a href={BUSINESS_INFO.mapsLink} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center hover:bg-green-600 hover:text-white transition-all">
                <MapPin size={20} />
              </a>
            </div>
          </div>
          
          <div className="p-4">
            <h3 className="text-white font-black text-sm mb-6 flex items-center gap-2 uppercase tracking-widest"><Navigation size={16} className="text-red-500"/> Quick Links</h3>
            <ul className="space-y-3 text-xs font-bold uppercase tracking-wider">
              <li><button onClick={() => navigateTo('home')} className="hover:text-red-500 transition-all">Home</button></li>
              <li><button onClick={() => navigateTo('menu')} className="hover:text-red-500 transition-all">Order Online</button></li>
              <li><button onClick={() => navigateTo('menucards')} className="hover:text-red-500 transition-all text-amber-400">Your Full Menu Pictures</button></li>
              <li><button onClick={() => navigateTo('reviews')} className="hover:text-red-500 transition-all">Customer Reviews</button></li>
              <li><button onClick={() => navigateTo('branches')} className="hover:text-red-500 transition-all">Our Branches</button></li>
            </ul>
          </div>

          <div className="p-4">
            <h3 className="text-white font-black text-sm mb-6 flex items-center gap-2 uppercase tracking-widest"><MapPin size={16} className="text-red-500"/> Karim Park (Main)</h3>
            <ul className="space-y-4 text-xs font-medium">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-red-500 mt-0.5 shrink-0" />
                <span>{BRANCHES[0].address}</span>
              </li>
              <li className="flex flex-col gap-2">
                <span className="text-[10px] text-zinc-500 font-black block uppercase tracking-widest border-b border-zinc-800 pb-2">Local Sim Helpline:</span>
                {BRANCHES[0].contacts.map((contact, i) => (
                  <a key={i} href={`tel:${contact.raw}`} className="flex items-center gap-2 text-zinc-300 hover:text-white">
                    <Smartphone size={14} className="text-red-500 shrink-0" />
                    <span>{contact.name}: <strong>{contact.phone}</strong></span>
                  </a>
                ))}
              </li>
            </ul>
          </div>

          <div className="p-4">
            <h3 className="text-white font-black text-sm mb-6 flex items-center gap-2 uppercase tracking-widest"><Wallet size={16} className="text-red-500" /> Bank Transfers</h3>
            <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl space-y-3">
              {BRANCHES[0].payments.map((p, i) => (
                <div key={i} className="flex justify-between items-center text-xs border-b border-zinc-800/50 pb-2 last:border-0 last:pb-0">
                  <div>
                    <span className="font-black text-white block">{p.provider}</span>
                    <span className="text-[10px] text-zinc-500 font-bold uppercase">{p.name}</span>
                  </div>
                  <span className="font-black text-red-500 select-all tracking-wider">{p.number}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 mt-12 pt-6 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between text-[11px] text-zinc-500 font-bold">
          <p>&copy; {new Date().getFullYear()} {BUSINESS_INFO.fullName}. All rights reserved.</p>
        </div>
      </footer>

      {/* CALL MODAL */}
      {isCallModalOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-md" onClick={() => setIsCallModalOpen(false)}></div>
          <div className="bg-zinc-900 text-white rounded-3xl p-8 max-w-sm w-full relative z-10 shadow-2xl border border-zinc-800">
            <button onClick={() => setIsCallModalOpen(false)} className="absolute top-5 right-5 text-zinc-400 hover:text-red-500 bg-zinc-800 p-2 rounded-full">
              <X size={20}/>
            </button>
            <div className="w-16 h-16 bg-red-600/10 border border-red-500/30 rounded-full flex items-center justify-center text-red-500 mx-auto mb-6">
              <Phone size={28} />
            </div>
            <h3 className="font-black text-2xl text-white mb-2 text-center">Call Local Sim</h3>
            <div className="space-y-3 mt-6">
              {BRANCHES[0].contacts.map((contact, i) => (
                <a key={i} href={`tel:${contact.raw}`} className="flex items-center justify-between p-4 bg-zinc-800/60 hover:bg-red-600 rounded-2xl border border-zinc-700 font-bold text-sm transition-colors group">
                  <span className="group-hover:text-white">{contact.name}</span>
                  <span className="text-red-400 group-hover:text-white flex items-center gap-2">{contact.phone} <Phone size={14}/></span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ULTRA HD INTERACTIVE ZOOM LIGHTBOX (MODAL ON SAME PAGE) */}
      {zoomedImage && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-2 sm:p-4 animate-in fade-in">
          <div className="absolute inset-0 bg-zinc-950/95 backdrop-blur-2xl" onClick={() => setZoomedImage(null)}></div>
          
          <div className="bg-zinc-900 rounded-3xl overflow-hidden max-w-7xl w-full h-[92vh] relative z-10 shadow-2xl border border-zinc-800 flex flex-col">
            <div className="p-4 bg-zinc-950 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-3 z-20 shrink-0">
              <div className="flex items-center gap-3">
                <span className="bg-red-600 text-white font-black text-[10px] uppercase px-3 py-1 rounded-md tracking-wider">Ultra HD Resolution</span>
                <a 
                  href={zoomedImage} 
                  target="_blank" 
                  rel="noreferrer"
                  className="bg-green-600 hover:bg-green-500 text-white font-black text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 shadow-lg transition-transform active:scale-95"
                >
                  <ExternalLink size={16}/> Open Original Full HD Image
                </a>
              </div>
              
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setZoomScale(prev => Math.min(prev + 0.5, 3.5))} 
                  className="bg-zinc-800 hover:bg-red-600 text-white p-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition"
                  title="Zoom In"
                >
                  <ZoomIn size={18}/> <span className="hidden sm:inline">Zoom +</span>
                </button>
                <button 
                  onClick={() => setZoomScale(prev => Math.max(prev - 0.5, 1))} 
                  className="bg-zinc-800 hover:bg-red-600 text-white p-2.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition"
                  title="Zoom Out"
                >
                  <ZoomOut size={18}/> <span className="hidden sm:inline">Zoom -</span>
                </button>
                <button 
                  onClick={() => setZoomScale(1)} 
                  className="bg-zinc-800 hover:bg-zinc-700 text-white p-2.5 rounded-xl font-bold text-xs flex items-center gap-1 transition"
                  title="Reset Scale"
                >
                  <RotateCcw size={18}/>
                </button>
                <button 
                  onClick={() => setZoomedImage(null)} 
                  className="bg-red-600 hover:bg-red-700 text-white p-2.5 rounded-xl transition ml-2"
                >
                  <X size={20}/>
                </button>
              </div>
            </div>

            <div className="flex-1 w-full h-full overflow-auto custom-scrollbar p-2 sm:p-6 flex items-start justify-center bg-zinc-950">
              <div 
                className="transition-transform duration-200 ease-out flex justify-center items-start min-w-full" 
                style={{ 
                  transform: `scale(${zoomScale})`, 
                  transformOrigin: 'top center' 
                }}
              >
                <img 
                  src={zoomedImage} 
                  alt="Official Ultra HD Menu" 
                  className="max-w-none w-full md:w-[950px] lg:w-[1200px] h-auto object-contain sharp-hd-image shadow-2xl rounded-xl border border-zinc-800"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = SAFE_FALLBACK_FOOD_IMG;
                  }}
                />
              </div>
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
      <section className="relative bg-zinc-950 text-white overflow-hidden min-h-[90vh] flex items-center py-16">
        <div className="absolute inset-0 opacity-40 pointer-events-none overflow-hidden">
           <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[60%] rounded-full bg-red-600 blur-[160px] animate-float"></div>
           <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[60%] rounded-full bg-amber-600 blur-[160px] animate-float-delayed"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/90 border border-amber-500/40 text-amber-400 text-xs font-black uppercase tracking-widest shadow-xl animate-float">
              <Sparkles size={14} /> The 3D Grill Master Experience
            </div>
            
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-black leading-[1.02] tracking-tight">
              Fresh, Delicious & <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-amber-400 text-3d-glow">Authentic</span> Desi Grill
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-zinc-300 font-semibold max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Experience the best Balochi Sajji, Karahi, Kabab and Bar-B-Q in Lahore. Prepared fresh, delivered hot!
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start pt-2">
              <button onClick={() => navigateTo('menu')} className="w-full sm:w-auto px-8 py-4.5 bg-red-600 text-white rounded-2xl font-black text-base shadow-xl flex items-center justify-center gap-3 btn-3d uppercase tracking-wider">
                Order Online Menu <ArrowRight size={20} className="animate-pulse" />
              </button>
              <button onClick={() => navigateTo('menucards')} className="w-full sm:w-auto px-8 py-4.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 rounded-2xl font-black text-base shadow-xl flex items-center justify-center gap-2 btn-3d uppercase tracking-wider">
                <ImageIcon size={20}/> Your Full Menu Pictures
              </button>
            </div>
          </div>
          
          <div className="flex justify-center relative">
            <HeroImageComponent />
          </div>
        </div>
      </section>

      {/* VISUAL CATEGORY SECTION */}
      <section className="py-20 bg-zinc-900 border-y border-zinc-800">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight uppercase text-3d-title">Explore Categories</h2>
            <div className="w-20 h-1.5 bg-red-600 mx-auto rounded-full mb-6"></div>
            <p className="text-zinc-400 font-medium">Click on any category to view our delicious offerings.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {QUICK_CATEGORIES.map((cat, i) => (
              <div 
                key={i} 
                onClick={() => navigateTo('menu', cat.name)} 
                className="cursor-pointer group relative h-36 sm:h-48 rounded-3xl overflow-hidden card-3d-hover shadow-xl border border-zinc-800 bg-zinc-950"
              >
                <img 
                  src={cat.img} 
                  alt={cat.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out sharp-hd-image"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = SAFE_FALLBACK_FOOD_IMG;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/40 to-transparent group-hover:from-red-900/90 transition-colors duration-300"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-end pb-4 sm:pb-6 text-center px-2">
                   <h3 className="text-white font-black text-base sm:text-lg tracking-wider uppercase drop-shadow-md text-3d-glow">{cat.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRINTED MENU CARDS SHOWCASE */}
      <section className="py-20 bg-zinc-950 border-y border-zinc-800">
        <div className="container mx-auto px-4 text-center">
          <span className="bg-red-600/20 text-red-400 text-xs font-black uppercase px-4 py-1.5 rounded-full tracking-widest border border-red-500/30">Ultra HD Menu Cards</span>
          <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mt-3 mb-3 text-3d-title">Your Full Menu Pictures</h2>
          <p className="text-zinc-400 font-semibold mb-12 max-w-xl mx-auto">Click on any official menu card for interactive full HD zoom and pricing inspection!</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {MENU_CARDS.map(card => (
              <div key={card.id} className="glass-3d-card p-6 rounded-[2.5rem] card-3d-hover text-left flex flex-col justify-between">
                <div>
                  <div className="h-96 rounded-2xl overflow-hidden bg-zinc-950 relative cursor-pointer group border border-zinc-800 flex items-center justify-center p-2" onClick={() => onZoomImage(card.image)}>
                    <img 
                      src={card.image} 
                      alt={card.title} 
                      className="w-full h-full object-contain sharp-hd-image group-hover:scale-105 transition-transform duration-500" 
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = SAFE_FALLBACK_FOOD_IMG;
                      }}
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <span className="bg-zinc-950/90 text-white font-black px-5 py-3 rounded-2xl text-xs flex items-center gap-2 shadow-2xl border border-zinc-700 group-hover:scale-110 transition-transform">
                        <ZoomIn size={18} className="text-amber-400"/> Click to Zoom HD Menu Card
                      </span>
                    </div>
                  </div>
                  <h3 className="font-black text-2xl mt-5 text-white tracking-tight">{card.title}</h3>
                  <p className="text-xs text-zinc-400 font-medium mt-2 leading-relaxed">{card.subtitle}</p>
                </div>
              </div>
            ))}
          </div>

          <button onClick={() => navigateTo('menucards')} className="mt-12 px-10 py-4 bg-red-600 text-white font-black text-base rounded-2xl hover:bg-red-500 transition-colors shadow-xl btn-3d uppercase tracking-wider">
            Open Full Menu Pictures Section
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
    <div className="py-20 bg-zinc-950 min-h-screen animate-in fade-in">
      <div className="container mx-auto px-4 max-w-6xl text-center">
        <div className="mb-14">
          <span className="bg-red-600/20 text-red-400 text-xs font-black uppercase px-4 py-1.5 rounded-full tracking-widest border border-red-500/30">Official Menu Showcase</span>
          <h1 className="text-4xl md:text-6xl font-black text-white mt-4 mb-4 uppercase tracking-tight text-3d-title">Your Full Menu Pictures</h1>
          <p className="text-zinc-400 font-bold max-w-xl mx-auto">Click on any official menu card image below to view and zoom in crisp full HD resolution.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {MENU_CARDS.map((card) => (
            <div key={card.id} className="glass-3d-card rounded-[2.5rem] p-8 shadow-2xl card-3d-hover text-left flex flex-col justify-between">
              <div>
                <div 
                  className="relative h-[520px] rounded-2xl overflow-hidden bg-zinc-950 cursor-pointer group mb-6 border border-zinc-800 p-2 flex items-center justify-center"
                  onClick={() => onZoomImage(card.image)}
                >
                  <img 
                    src={card.image} 
                    alt={card.title} 
                    className="w-full h-full object-contain sharp-hd-image group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = SAFE_FALLBACK_FOOD_IMG;
                    }}
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                    <span className="bg-zinc-900/90 text-white font-black px-6 py-3.5 rounded-2xl text-xs flex items-center gap-2 shadow-2xl group-hover:scale-110 transition-transform border border-zinc-700">
                      <Maximize2 size={18} className="text-red-500"/> Open Ultra HD Zoom
                    </span>
                  </div>
                </div>
                <h3 className="font-black text-2xl text-white mb-2">{card.title}</h3>
                <p className="text-sm text-zinc-400 font-medium leading-relaxed mb-6">{card.subtitle}</p>
                <a 
                  href={card.highResImage} 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-black text-amber-400 hover:text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 px-5 py-3 rounded-xl transition"
                >
                  <ExternalLink size={14}/> View Full Original Image In New Tab
                </a>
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
    <div className="py-16 bg-zinc-950 min-h-screen animate-in fade-in">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-12">
          <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-black uppercase px-4 py-1.5 rounded-full tracking-widest">Feedback & Ratings</span>
          <h1 className="text-4xl md:text-5xl font-black text-white mt-3 mb-4 uppercase tracking-tight text-3d-title">Customer Reviews</h1>
          <div className="flex items-center justify-center gap-2 text-2xl font-black text-white">
            <span className="text-amber-400 text-3xl flex items-center gap-1.5"><Star fill="currentColor" size={28}/> {avgRating}</span>
            <span className="text-zinc-500 font-normal">/ 5.0 ({reviews.length} reviews)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-1 glass-3d-card p-8 rounded-[2rem] h-fit">
            <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-2">
              <MessageSquare className="text-red-500"/> Leave a Review
            </h2>

            {submitted && (
              <div className="bg-green-900/30 border border-green-500/40 text-green-400 p-4 rounded-2xl text-xs font-bold mb-6 flex items-center gap-2">
                <CheckCircle2 size={18}/> Thank you! Your review has been published.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-zinc-400 mb-2">Your Name</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Enter your full name" className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-red-500" />
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-zinc-400 mb-2">Dining Type</label>
                <select value={form.orderType} onChange={(e) => setForm({ ...form, orderType: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-4 py-3 text-sm font-bold outline-none">
                  <option value="Delivery">Home Delivery</option>
                  <option value="Dine-In">Dine-In Restaurant</option>
                  <option value="Takeaway">Takeaway</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-zinc-400 mb-2">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button type="button" key={star} onClick={() => setForm({ ...form, rating: star })} className="p-1 text-2xl transition-transform hover:scale-125">
                      <Star fill={star <= form.rating ? "#eab308" : "none"} className={star <= form.rating ? "text-yellow-500" : "text-zinc-700"} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-zinc-400 mb-2">Your Feedback</label>
                <textarea required rows="4" value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} placeholder="Write your dining experience..." className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-4 py-3 text-sm font-bold outline-none resize-none"></textarea>
              </div>

              <button type="submit" className="w-full bg-red-600 hover:bg-red-500 text-white font-black py-4 rounded-xl text-base btn-3d flex items-center justify-center gap-2">
                <Send size={18}/> Submit Review
              </button>
            </form>
          </div>

          <div className="lg:col-span-2 space-y-6">
            {reviews.map((r) => (
              <div key={r.id} className="glass-3d-card p-6 rounded-3xl card-3d-hover">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-red-600/20 text-red-500 border border-red-500/30 rounded-full flex items-center justify-center font-black text-lg">
                      <User size={20}/>
                    </div>
                    <div>
                      <h3 className="font-black text-lg text-white">{r.name}</h3>
                      <span className="text-xs font-bold text-zinc-400 bg-zinc-800 px-2.5 py-1 rounded-md">{r.orderType} • {r.date}</span>
                    </div>
                  </div>
                  <div className="flex text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill={i < r.rating ? "currentColor" : "none"} className={i < r.rating ? "text-yellow-500" : "text-zinc-800"} />
                    ))}
                  </div>
                </div>
                <p className="text-zinc-300 text-sm font-medium leading-relaxed">{r.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MenuPage({ menuItems, addToCart, onZoomImage, activeCategory, setActiveCategory }) {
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
    <div className="flex flex-col md:flex-row min-h-screen animate-in fade-in bg-zinc-950">
      <aside className="hidden md:block w-72 shrink-0 bg-zinc-900 border-r border-zinc-800 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto custom-scrollbar">
        <div className="p-6">
          <input type="text" placeholder="Search menu..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-2xl px-5 py-3.5 text-sm font-bold outline-none focus:border-red-500" />
        </div>
        <div className="pb-8 px-4 space-y-1">
          {displayedCategories.map(cat => (
            <button key={cat} onClick={() => scrollToCategory(cat)} className={`w-full text-left px-5 py-3.5 rounded-2xl font-black text-sm transition-all ${activeCategory === cat ? 'bg-red-600 text-white' : 'bg-transparent text-zinc-400 hover:bg-zinc-800 hover:text-white'}`}>{cat}</button>
          ))}
        </div>
      </aside>

      {/* MOBILE CATEGORY SCROLL */}
      <div className="md:hidden bg-zinc-900 sticky top-20 z-40 border-b border-zinc-800 shadow-xl">
        <div className="p-3">
          <input type="text" placeholder="Search menu..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full bg-zinc-950 border border-zinc-800 text-white rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-red-500" />
        </div>
        {!search && (
          <div className="flex overflow-x-auto custom-scrollbar px-3 pb-3 gap-2">
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => scrollToCategory(cat)} className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-black transition-colors border ${activeCategory === cat ? 'bg-red-600 text-white border-red-600' : 'bg-zinc-800 text-zinc-400 border-zinc-700'}`}>{cat}</button>
            ))}
          </div>
        )}
      </div>

      <div className="flex-1 p-4 md:p-8 lg:p-12">
        {displayedCategories.map(cat => (
          <div key={cat} ref={el => categoryRefs.current[cat] = el} className="mb-16 scroll-mt-32">
            <h2 className="text-3xl font-black text-white mb-8 uppercase tracking-tighter flex items-center gap-4 text-3d-title">
              {cat}
              <div className="h-1 bg-zinc-800 flex-1 rounded-full"></div>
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
    <div className="card-3d-hover glass-3d-card rounded-3xl overflow-hidden flex flex-col h-full group border border-zinc-800">
      <div className="h-48 bg-zinc-900 w-full relative overflow-hidden border-b border-zinc-800">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out cursor-zoom-in sharp-hd-image" 
          onClick={() => onZoomImage(item.image)} 
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = SAFE_FALLBACK_FOOD_IMG;
          }}
        />
        <button onClick={() => onZoomImage(item.image)} className="absolute bottom-4 right-4 bg-zinc-950/80 text-white p-2.5 rounded-xl text-[10px] font-black uppercase flex items-center gap-1 border border-zinc-700"><ZoomIn size={14}/> Zoom</button>
      </div>
      
      <div className="p-6 flex-1 flex flex-col justify-between relative z-10 bg-zinc-900/50">
        <div>
          <h3 className="font-black text-xl text-white leading-tight mb-2">{item.name}</h3>
          {item.desc && <p className="text-xs text-zinc-400 font-medium leading-relaxed mb-4 line-clamp-3">{item.desc}</p>}
        </div>
        <div className="pt-5 mt-auto flex flex-col gap-4">
          {item.variants ? (
            <div className="relative">
              <select 
                className="w-full bg-zinc-950 border border-zinc-700 text-white text-sm rounded-xl px-4 py-3.5 font-bold appearance-none cursor-pointer pr-10 hover:border-red-500 transition-colors shadow-inner" 
                value={selectedVariant.name} 
                onChange={(e) => setSelectedVariant(item.variants.find(v => v.name === e.target.value))}
              >
                {item.variants.map((v, i) => <option key={i} value={v.name}>{v.name} - Rs. {v.price}</option>)}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 bg-red-600 text-white p-1.5 rounded-lg pointer-events-none flex items-center justify-center shadow-lg shadow-red-600/30">
                <ChevronDown size={16} />
              </div>
            </div>
          ) : (
            <div className="text-2xl font-black text-red-500 tracking-tight">Rs. {item.price}</div>
          )}
          <button onClick={() => addToCart(item, selectedVariant)} className="w-full bg-red-600 hover:bg-red-500 text-white font-black py-4 rounded-xl transition-colors flex justify-center items-center gap-2 btn-3d"><Plus size={20} /> Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

function BranchesPage() {
  return (
    <div className="py-20 bg-zinc-950 min-h-[80vh]">
      <div className="container mx-auto px-4 max-w-6xl text-center">
        <h1 className="text-4xl md:text-5xl font-black text-white mb-6 uppercase text-3d-title">Our Premium Outlets</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {BRANCHES.map((b) => (
            <div key={b.id} className="card-3d-hover glass-3d-card p-10 rounded-[2.5rem] text-left">
              <h3 className="font-black text-2xl text-white mb-2">{b.name}</h3>
              <p className="text-zinc-400 font-semibold mb-6">{b.address}</p>
              <div className="flex gap-4">
                <a href={b.mapsLink} target="_blank" rel="noreferrer" className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white font-black py-4 rounded-2xl text-center text-sm btn-3d">Maps Direction</a>
                {b.rawWhatsapp && (
                  <a href={`https://wa.me/${b.rawWhatsapp}`} target="_blank" rel="noreferrer" className="bg-[#25D366] text-white font-black py-4 px-6 rounded-2xl text-sm btn-3d-green">WhatsApp</a>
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
      <div className="absolute inset-0 bg-zinc-950/70 backdrop-blur-sm" onClick={close}></div>
      <div className="relative w-full max-w-md bg-zinc-900 text-white h-full shadow-2xl flex flex-col border-l border-zinc-800">
        <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-zinc-950">
          <h2 className="font-black text-2xl text-white">{isCheckout ? 'Checkout' : 'Your Order'}</h2>
          <button onClick={close} className="p-2 text-zinc-400 hover:text-red-500"><X size={24} /></button>
        </div>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-zinc-500">
            <ShoppingCart size={48} className="text-zinc-600 mb-4" />
            <p className="text-xl font-black text-white">Your cart is empty</p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-6">
            {isCheckout ? <CheckoutForm cart={cart} total={total} close={close} /> : (
              <div className="space-y-4">
                {cart.map(item => (
                  <div key={item.cartId} className="bg-zinc-800/60 p-4 rounded-2xl border border-zinc-700 flex justify-between items-center">
                    <div>
                      <h4 className="font-black text-white">{item.name}</h4>
                      <p className="text-xs text-red-400 font-black">Rs. {item.activePrice * item.qty}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQty(item.cartId, -1)} className="w-7 h-7 bg-zinc-700 rounded font-black"><Minus size={14}/></button>
                      <span className="font-black text-sm">{item.qty}</span>
                      <button onClick={() => updateQty(item.cartId, 1)} className="w-7 h-7 bg-zinc-700 rounded font-black"><Plus size={14}/></button>
                      <button onClick={() => remove(item.cartId)} className="text-zinc-500 hover:text-red-400 ml-2"><Trash2 size={16}/></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {!isCheckout && cart.length > 0 && (
          <div className="p-6 bg-zinc-950 border-t border-zinc-800">
            <div className="flex justify-between mb-4 font-black text-2xl text-white"><span>Total</span><span className="text-red-500">Rs. {total}</span></div>
            <button onClick={() => setIsCheckout(true)} className="w-full bg-red-600 text-white font-black py-4 rounded-2xl btn-3d">Proceed to Checkout</button>
          </div>
        )}
      </div>
    </div>
  );
}

function CheckoutForm({ cart, total, close }) {
  const [form, setForm] = useState({
    name: '', phone: '', whatsapp: '', house: '', street: '', area: '', city: 'Lahore', address: '', locationLink: '', notes: ''
  });
  const [locating, setLocating] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const getLocation = () => {
    setLocating(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          const link = `https://maps.google.com/?q=${lat},${lng}`;
          setForm(prev => ({ ...prev, locationLink: link }));
          setLocating(false);
        },
        (error) => {
          alert("Could not get location. Please ensure location permissions are granted.");
          setLocating(false);
        },
        { enableHighAccuracy: true } // Fetches the most exact GPS coordinates
      );
    } else {
      alert("Geolocation is not supported by your browser.");
      setLocating(false);
    }
  };

  const submitOrder = (e) => {
    e.preventDefault();
    
    // Beautifully Formatted WhatsApp Message
    let text = `🌟 *NEW ORDER ALERT* 🌟\n`;
    text += `🍽️ *${BUSINESS_INFO.fullName.toUpperCase()}*\n`;
    text += `--------------------------------\n\n`;
    
    text += `👤 *CUSTOMER DETAILS*\n`;
    text += `🔹 *Name:* ${form.name}\n`;
    text += `📞 *Phone:* ${form.phone}\n`;
    if(form.whatsapp) text += `💬 *WhatsApp:* ${form.whatsapp}\n`;
    
    text += `\n🏠 *DELIVERY ADDRESS*\n`;
    if(form.house) text += `▪️ *House/Flat:* ${form.house}\n`;
    if(form.street) text += `▪️ *Street:* ${form.street}\n`;
    text += `▪️ *Area:* ${form.area}\n`;
    text += `▪️ *City:* ${form.city}\n`;
    if(form.address) text += `▪️ *Details:* ${form.address}\n`;
    if(form.locationLink) text += `📍 *Exact GPS Location:*\n${form.locationLink}\n`;
    
    text += `\n🛍️ *ORDER SUMMARY*\n`;
    cart.forEach(item => {
      const variantText = item.variant ? ` (${item.variant.name})` : '';
      text += `👉 ${item.qty}x ${item.name}${variantText} - Rs. ${item.activePrice * item.qty}\n`;
    });
    
    text += `--------------------------------\n`;
    text += `💰 *TOTAL AMOUNT:* PKR ${total}\n`;
    text += `--------------------------------\n`;
    
    if(form.notes) {
      text += `\n📝 *Extra Notes:*\n_${form.notes}_\n`;
    }

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/${BUSINESS_INFO.whatsapp.replace('+', '')}?text=${encodedText}`, '_blank');
    close();
  };

  return (
    <form onSubmit={submitOrder} className="space-y-5 pb-6">
      <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm">
        <h3 className="font-bold text-zinc-800 mb-4 flex items-center gap-2"><Phone size={18} className="text-red-500"/> Contact Details</h3>
        <div className="space-y-3">
          <input required name="name" value={form.name} onChange={handleChange} placeholder="Full Name *" className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-red-500 outline-none" />
          <input required type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number *" className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-red-500 outline-none" />
          <input type="tel" name="whatsapp" value={form.whatsapp} onChange={handleChange} placeholder="WhatsApp Number (Optional)" className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-red-500 outline-none" />
        </div>
      </div>

      <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-zinc-800 flex items-center gap-2"><MapPin size={18} className="text-red-500"/> Delivery Address</h3>
          <button type="button" onClick={getLocation} className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full flex items-center gap-1.5 hover:bg-blue-100 transition shadow-sm border border-blue-100">
            {locating ? <span className="animate-pulse">Locating...</span> : <><MapPin size={14}/> Get Exact Location</>}
          </button>
        </div>
        
        <div className="space-y-3">
          {form.locationLink && (
            <div className="text-xs bg-green-50 text-green-700 p-2.5 rounded-lg flex items-center gap-2 border border-green-200 font-bold">
               <CheckCircle2 size={16}/> Exact Location Captured Successfully
            </div>
          )}
          <div className="grid grid-cols-2 gap-3">
            <input name="house" value={form.house} onChange={handleChange} placeholder="House / Flat No." className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-red-500 outline-none" />
            <input name="street" value={form.street} onChange={handleChange} placeholder="Street No." className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-red-500 outline-none" />
          </div>
          <input required name="area" value={form.area} onChange={handleChange} placeholder="Area / Block / Sector *" className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-red-500 outline-none" />
          <input required name="city" value={form.city} onChange={handleChange} placeholder="City *" className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-red-500 outline-none" readOnly />
          <textarea name="address" value={form.address} onChange={handleChange} placeholder="Complete Address Details *" rows="2" className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-red-500 outline-none resize-none"></textarea>
        </div>
      </div>

      <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm">
         <h3 className="font-bold text-zinc-800 mb-4 flex items-center gap-2"><List size={18} className="text-red-500"/> Extra Notes</h3>
         <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Any special instructions for the chef or rider?" rows="2" className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-red-500 outline-none resize-none"></textarea>
      </div>

      <button type="submit" className="w-full bg-[#25D366] text-white font-bold py-4 rounded-xl text-lg hover:bg-[#20bd5a] shadow-xl shadow-[#25D366]/20 transition-transform active:scale-95 flex items-center justify-center gap-2">
        <MessageSquare size={22}/> Send Order via WhatsApp
      </button>
      <p className="text-xs text-center text-zinc-500 font-medium">You will be redirected to WhatsApp to confirm your order.</p>
    </form>
  );
}

function AboutPage() {
  return (
    <div className="py-20 bg-zinc-950 min-h-[80vh]">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h1 className="text-4xl md:text-5xl font-black text-white mb-6 uppercase text-3d-title">About Little Chef</h1>
        <div className="glass-3d-card p-10 rounded-[2.5rem] text-left">
          <p className="text-zinc-300 font-semibold text-lg leading-relaxed mb-6">
            Located in the heart of Karim Park near Lala Dahi Bhallay, Little Chef Restaurant has grown to become a beloved landmark for food enthusiasts in Lahore.
          </p>
        </div>
      </div>
    </div>
  );
}