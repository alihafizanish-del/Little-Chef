import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  MapPin, ShoppingCart, Phone, Menu as MenuIcon, X, Plus, Minus, Trash2, 
  Home, Info, Image as ImageIcon, MessageSquare, Star, 
  Navigation, Clock, Utensils, ArrowRight, ShieldCheck, 
  Settings, CheckCircle2, LayoutDashboard, List, Wallet, Award, CreditCard, Smartphone, ZoomIn
} from 'lucide-react';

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
// LOGO & MULTI-BRANCH LOCATIONS DATA
// ============================================================================
const APP_LOGO = "/image_a61d87.png"; // Set as absolute public path for Vite root serving

const BUSINESS_INFO = {
  name: "Little Chef",
  fullName: "Al Sheikh Little Chef",
  tagline: "Your Always Favorite",
  address: "Near Lala Dahi Bhallay, Karim Park, Lahore, Pakistan",
  whatsapp: "0300-4506277",
  whatsappCall: { name: "WhatsApp Chat & Call", phone: "0300-4506277", raw: "03004506277" },
  timing: "11:00 AM to 4:00 AM",
  discount: "10% Discount For Schools, Colleges & Universities",
  facebook: "https://www.facebook.com/share/1J8iY8cscz/",
  instagram: "https://www.instagram.com/littlechefpk"
};

const BRANCHES = [
  {
    id: "karim_park",
    name: "Karim Park (Main Branch)",
    address: "Near Lala Dahi Bhallay, Karim Park, Lahore",
    mapsLink: "https://maps.app.goo.gl/sHecj3re5wd2Zqso7?g_st=awb",
    whatsapp: "0300-4506277",
    rawWhatsapp: "03004506277",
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
    contacts: [
      { name: "Local Sim Helpline", phone: "0307-4082396", raw: "03074082396" }
    ]
  },
  {
    id: "shad_bagh",
    name: "Shad Bagh Branch",
    address: "Shad Bagh, Lahore",
    mapsLink: "https://maps.app.goo.gl/ygNUepNST8ZxWAuZ7",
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
// COMPLETE MENU DATA - EXCLUSIVELY DESI & BAR-B-Q WITH UNIQUE STABLE IMAGES
// ============================================================================
const INITIAL_MENU = [
  // --- BAR-B-Q ---
  { 
    id: "bbq_1", 
    name: "Nablets", 
    category: "Bar-B-Q", 
    image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Regular', price: 280 }, { name: 'Quarter', price: 430 }, { name: 'Half', price: 850 }, { name: 'Full (kg)', price: 1700 }] 
  },
  { 
    id: "bbq_2", 
    name: "Chicken Tikka", 
    category: "Bar-B-Q", 
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Regular', price: 250 }, { name: 'Quarter', price: 380 }, { name: 'Half', price: 750 }, { name: 'Full (kg)', price: 1500 }] 
  },
  { 
    id: "bbq_3", 
    name: "Malai Boti", 
    category: "Bar-B-Q", 
    image: "https://images.unsplash.com/photo-1628294895950-9805252327bc?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Regular', price: 300 }, { name: 'Quarter', price: 450 }, { name: 'Half', price: 900 }, { name: 'Full (kg)', price: 1800 }] 
  },
  { 
    id: "bbq_4", 
    name: "Kastoori Boti", 
    category: "Bar-B-Q", 
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Regular', price: 310 }, { name: 'Quarter', price: 480 }, { name: 'Half', price: 900 }, { name: 'Full (kg)', price: 1900 }] 
  },
  { 
    id: "bbq_5", 
    name: "Green Boti", 
    category: "Bar-B-Q", 
    image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Regular', price: 320 }, { name: 'Quarter', price: 480 }, { name: 'Half', price: 900 }, { name: 'Full (kg)', price: 1900 }] 
  },
  { 
    id: "bbq_6", 
    name: "Achari Boti", 
    category: "Bar-B-Q", 
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Regular', price: 320 }, { name: 'Quarter', price: 480 }, { name: 'Half', price: 900 }, { name: 'Full (kg)', price: 1900 }] 
  },
  { 
    id: "bbq_7", 
    name: "Sweet Peri Boti", 
    category: "Bar-B-Q", 
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Regular', price: 320 }, { name: 'Quarter', price: 480 }, { name: 'Half', price: 900 }, { name: 'Full (kg)', price: 1900 }] 
  },
  { 
    id: "bbq_8", 
    name: "Sheesh Tao Boti", 
    category: "Bar-B-Q", 
    image: "https://images.unsplash.com/photo-1532636875304-0c8fe119ff91?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Regular', price: 320 }, { name: 'Quarter', price: 480 }, { name: 'Half', price: 900 }, { name: 'Full (kg)', price: 1900 }] 
  },
  { 
    id: "bbq_9", 
    name: "Cheese Boti", 
    category: "Bar-B-Q", 
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Regular', price: 400 }, { name: 'Quarter', price: 550 }, { name: 'Half', price: 1100 }, { name: 'Full (kg)', price: 2100 }] 
  },
  { 
    id: "bbq_10", 
    name: "Irani Tikka", 
    category: "Bar-B-Q", 
    image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Regular', price: 300 }, { name: 'Quarter', price: 400 }, { name: 'Half', price: 800 }, { name: 'Full (kg)', price: 1600 }] 
  },

  // --- BALOCHI SAJJI ---
  { 
    id: "sajji_1", 
    name: "Sajji", 
    category: "Balochi Sajji", 
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Quarter Leg', price: 700 }, { name: 'Quarter Chest', price: 750 }, { name: 'Half', price: 1200 }, { name: 'Full (kg)', price: 2400 }] 
  },
  { 
    id: "sajji_2", 
    name: "Kastori Sajji", 
    category: "Balochi Sajji", 
    image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Quarter Leg', price: 750 }, { name: 'Quarter Chest', price: 800 }, { name: 'Half', price: 1300 }, { name: 'Full (kg)', price: 2600 }] 
  },
  { 
    id: "sajji_3", 
    name: "Achari Sajji", 
    category: "Balochi Sajji", 
    image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Quarter Leg', price: 750 }, { name: 'Quarter Chest', price: 800 }, { name: 'Half', price: 1300 }, { name: 'Full (kg)', price: 2600 }] 
  },

  // --- KABAB ---
  { 
    id: "kabab_1", 
    name: "Chicken Kabab", 
    category: "Kabab", 
    image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Regular', price: 120 }, { name: 'Half', price: 800 }, { name: 'Full (kg)', price: 1600 }] 
  },
  { 
    id: "kabab_2", 
    name: "Chicken Green Kabab", 
    category: "Kabab", 
    image: "https://images.unsplash.com/photo-1628294895950-9805252327bc?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Regular', price: 130 }, { name: 'Half', price: 850 }, { name: 'Full (kg)', price: 1650 }] 
  },
  { 
    id: "kabab_3", 
    name: "Reshmi Kabab", 
    category: "Kabab", 
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Regular', price: 130 }, { name: 'Half', price: 850 }, { name: 'Full (kg)', price: 1700 }] 
  },
  { 
    id: "kabab_4", 
    name: "Gola Kabab", 
    category: "Kabab", 
    image: "https://images.unsplash.com/photo-1532636875304-0c8fe119ff91?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Regular', price: 130 }, { name: 'Half', price: 850 }, { name: 'Full (kg)', price: 1700 }] 
  },
  { 
    id: "kabab_5", 
    name: "Little Chef Special Kabab", 
    category: "Kabab", 
    image: "https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Regular', price: 150 }, { name: 'Half', price: 1000 }, { name: 'Full (kg)', price: 1980 }] 
  },
  { 
    id: "kabab_6", 
    name: "Gola Cheese Kabab", 
    category: "Kabab", 
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Regular', price: 160 }, { name: 'Half', price: 1050 }, { name: 'Full (kg)', price: 2100 }] 
  },
  { 
    id: "kabab_7", 
    name: "Chicken Cheese Kabab", 
    category: "Kabab", 
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Regular', price: 150 }, { name: 'Half', price: 1050 }, { name: 'Full (kg)', price: 2050 }] 
  },
  { 
    id: "kabab_8", 
    name: "Beef Kabab", 
    category: "Kabab", 
    image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Regular', price: 140 }, { name: 'Half', price: 850 }, { name: 'Full (kg)', price: 1700 }] 
  },
  { 
    id: "kabab_9", 
    name: "Beef Cheese Kabab", 
    category: "Kabab", 
    image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Regular', price: 170 }, { name: 'Half', price: 1100 }, { name: 'Full (kg)', price: 2200 }] 
  },

  // --- TAWA CHICKEN ---
  { id: "tawa_1", name: "Chatkhara Tawa Piece", category: "Tawa Chicken", image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80", price: 750 },
  { id: "tawa_2", name: "Gravy Tawa Piece", category: "Tawa Chicken", image: "https://images.unsplash.com/photo-1601050690597-df056fb49785?auto=format&fit=crop&w=600&q=80", price: 800 },
  { id: "tawa_3", name: "Boneless Tawa Piece", category: "Tawa Chicken", image: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?auto=format&fit=crop&w=600&q=80", price: 800 },
  { id: "tawa_4", name: "Malai Tawa Piece", category: "Tawa Chicken", image: "https://images.unsplash.com/photo-1628294895950-9805252327bc?auto=format&fit=crop&w=600&q=80", price: 900 },
  { id: "tawa_5", name: "Boneless Malai Tawa Piece", category: "Tawa Chicken", image: "https://images.unsplash.com/photo-1628294895950-9805252327bc?auto=format&fit=crop&w=600&q=80", price: 900 },
  { id: "tawa_6", name: "Chicken Gravy Kabab", category: "Tawa Chicken", image: "https://images.unsplash.com/photo-1589187151032-573541a07e53?auto=format&fit=crop&w=600&q=80", price: 480 },
  { id: "tawa_7", name: "Beef Gravy Kabab", category: "Tawa Chicken", image: "https://images.unsplash.com/photo-1589187151032-573541a07e53?auto=format&fit=crop&w=600&q=80", price: 480 },
  { id: "tawa_8", name: "Chicken Qeema", category: "Tawa Chicken", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80", price: 750 },
  { id: "tawa_9", name: "Chicken Egg Qeema", category: "Tawa Chicken", image: "https://images.unsplash.com/photo-1606471191009-63994c53433b?auto=format&fit=crop&w=600&q=80", price: 800 },
  { id: "tawa_10", name: "Chicken White Qeema", category: "Tawa Chicken", image: "https://images.unsplash.com/photo-1606471191009-63994c53433b?auto=format&fit=crop&w=600&q=80", price: 900 },
  { id: "tawa_11", name: "Beef Qeema", category: "Tawa Chicken", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80", price: 1000 },

  // --- KARAHI ---
  { 
    id: "karahi_1", 
    name: "Mutton Karahi", 
    category: "Karahi", 
    image: "https://images.unsplash.com/photo-1601050690597-df056fb49785?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Half (kg)', price: 1899 }, { name: 'Full (kg)', price: 3799 }] 
  },
  { 
    id: "karahi_2", 
    name: "Mutton White Makhni Karahi", 
    category: "Karahi", 
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Half (kg)', price: 1999 }, { name: 'Full (kg)', price: 3999 }] 
  },
  { 
    id: "karahi_3", 
    name: "Chicken Karahi", 
    category: "Karahi", 
    image: "https://images.unsplash.com/photo-1601050690597-df056fb49785?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Half (kg)', price: 999 }, { name: 'Full (kg)', price: 1799 }] 
  },
  { 
    id: "karahi_4", 
    name: "Chicken White Karahi", 
    category: "Karahi", 
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Half (kg)', price: 1099 }, { name: 'Full (kg)', price: 2099 }] 
  },
  { 
    id: "karahi_5", 
    name: "Beef Karahi", 
    category: "Karahi", 
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Half (kg)', price: 1499 }, { name: 'Full (kg)', price: 2799 }] 
  },

  // --- BONELESS HANDI ---
  { 
    id: "handi_1", 
    name: "Special Reshmi Boti Handi", 
    category: "Boneless Handi", 
    image: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Half Plate', price: 800 }, { name: 'Full Plate', price: 1500 }] 
  },
  { 
    id: "handi_2", 
    name: "Chicken Makhni Handi", 
    category: "Boneless Handi", 
    image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Half Plate', price: 800 }, { name: 'Full Plate', price: 1500 }] 
  },
  { 
    id: "handi_3", 
    name: "Kastori Boti Handi", 
    category: "Boneless Handi", 
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Half Plate', price: 800 }, { name: 'Full Plate', price: 1500 }] 
  },
  { 
    id: "handi_4", 
    name: "White Badami Handi", 
    category: "Boneless Handi", 
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Half Plate', price: 800 }, { name: 'Full Plate', price: 1500 }] 
  },
  { 
    id: "handi_5", 
    name: "Achari Handi", 
    category: "Boneless Handi", 
    image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Half Plate', price: 800 }, { name: 'Full Plate', price: 1500 }] 
  },
  { 
    id: "handi_6", 
    name: "Jangli Tawa Handi", 
    category: "Boneless Handi", 
    image: "https://images.unsplash.com/photo-1601050690597-df056fb49785?auto=format&fit=crop&w=600&q=80",
    variants: [{ name: 'Half Plate', price: 700 }, { name: 'Full Plate', price: 1300 }] 
  },

  // --- CHICKEN PIECE ---
  { id: "cpiece_1", name: "Chicken Chest Piece", category: "Chicken Piece", image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=600&q=80", price: 480 },
  { id: "cpiece_2", name: "Chicken Leg Piece", category: "Chicken Piece", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80", price: 450 },
  { id: "cpiece_3", name: "Malai Piece", category: "Chicken Piece", image: "https://images.unsplash.com/photo-1628294895950-9805252327bc?auto=format&fit=crop&w=600&q=80", price: 500 },

  // --- GRILL CHARGHA ---
  { id: "chargha_1", name: "Grill Chargha", category: "Grill Chargha", image: "https://images.unsplash.com/photo-1598515214211-89d3e73ae83b?auto=format&fit=crop&w=600&q=80", price: 1700 },

  // --- FISH ---
  { id: "fish_1", name: "Grill Fish", category: "Fish", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80", price: 1680 },
  { id: "fish_2", name: "Crispy Finger Fish", category: "Fish", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80", price: 2800 },
  { id: "fish_3", name: "Fish Karahi", category: "Fish", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80", price: 2800 },

  // --- DEALS ---
  { id: "deal_1", name: "DEAL 1", category: "Deals", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80", desc: "Malai Boti 3 Pcs, Kastoori Boti 3 Pcs, 2 Kabab, Roghani Naan, Regular Drink", price: 850 },
  { id: "deal_2", name: "DEAL 2", category: "Deals", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80", desc: "Quarter Leg Sajji, Nebletts 6 Pcs, 2 Reshmi Kabab, 2 Regular Drinks", price: 1400 },
  { id: "deal_3", name: "DEAL 3", category: "Deals", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80", desc: "Chicken Leg Piece, Malai Boti 3 Pcs, Kastoori Boti 3 Pcs, 4 Kabab, 2 Roghani Naan, 2 Regular Drink", price: 1570 },
  { id: "deal_4", name: "DEAL 4", category: "Deals", image: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?auto=format&fit=crop&w=600&q=80", desc: "Half Makhni Handi, 1 Plate Kabab Masala, Pao Sheesh Tao Boneless, 3 Reshmi Kabab, 1 Quarter Sajji, 2 Rogni Naan Special, 1 Half Liter Drink", price: 2999 },
  { id: "deal_5", name: "DEAL 5", category: "Deals", image: "https://images.unsplash.com/photo-1601050690597-df056fb49785?auto=format&fit=crop&w=600&q=80", desc: "Half kg Chicken Karahi, Pao Sweet Pari Boti, 5 Pieces Gola Kabab, B.B.Q. Leg Piece, Chicken White Qeema, 1 Quarter Sajji, 3 Rogni Naan, 1 Liter Drink", price: 3799 },
  { id: "deal_6", name: "LITTLE CHEF SPECIAL PLATTER", category: "Deals", image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=600&q=80", desc: "1 Half Reshmi Handi, Half kg Chicken Karahi, 1 Full Chicken Qeema, 1 B.B.Q. Leg Piece, 1 Quarter Kastoori Boti, 1 Quarter Achari Boti, 1 Quarter Malai Boti, 1 Quarter Gola Kabab, 1 Quarter Gola Cheese Kabab, 1 Quarter Sajji, 5 Rogni Naan, 1 Jumbo Drink, Raita + Chatni", price: 6499 }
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
    document.title = `${BRANCHES[0].name} | ${BRANCHES[0].name}`;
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
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-zinc-100">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigateTo('home')}>
            <img 
              src={APP_LOGO} 
              alt="Little Chef Logo" 
              className="w-12 h-12 rounded-full shadow-md object-cover border border-zinc-200"
              onError={(e) => {
                e.target.onerror = null;
                // Elegant vector fallback if the logo file isn't found
                e.target.src = "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80";
              }}
            />
            <div>
              <h1 className="text-xl font-black tracking-tight text-red-600 uppercase leading-none">Little Chef</h1>
              <p className="text-[10px] font-semibold text-zinc-500 uppercase tracking-widest">Your Always Favorite</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 font-semibold text-sm">
            <button onClick={() => navigateTo('home')} className={`hover:text-red-600 transition-colors ${currentPage === 'home' ? 'text-red-600' : 'text-zinc-600'}`}>Home</button>
            <button onClick={() => navigateTo('menu')} className={`hover:text-red-600 transition-colors ${currentPage === 'menu' ? 'text-red-600' : 'text-zinc-600'}`}>Menu</button>
            <button onClick={() => navigateTo('gallery')} className={`hover:text-red-600 transition-colors ${currentPage === 'gallery' ? 'text-red-600' : 'text-zinc-600'}`}>Interactive Gallery</button>
            <button onClick={() => navigateTo('branches')} className={`hover:text-red-600 transition-colors ${currentPage === 'branches' ? 'text-red-600' : 'text-zinc-600'}`}>Our Branches</button>
            <button onClick={() => navigateTo('about')} className={`hover:text-red-600 transition-colors ${currentPage === 'about' ? 'text-red-600' : 'text-zinc-600'}`}>About</button>
          </nav>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsCallModalOpen(true)}
              className="hidden lg:flex items-center gap-2 bg-red-50 text-red-700 px-4 py-2 rounded-full font-bold text-sm hover:bg-red-100 transition"
            >
              <Phone size={16} /> Call Local Sim
            </button>
            <a href={`https://wa.me/${BRANCHES[0].rawWhatsapp}`} target="_blank" rel="noreferrer" 
               className="hidden lg:flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full font-bold text-sm hover:bg-green-100 transition">
              <MessageSquare size={16} /> WhatsApp Us
            </a>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-zinc-700 hover:text-red-600 transition-colors bg-zinc-100 rounded-full hover:bg-red-50"
            >
              <ShoppingCart size={22} />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-md border-2 border-white">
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
        <div className="fixed inset-0 z-[60] bg-zinc-900/40 backdrop-blur-sm flex justify-end">
          <div className="w-[80%] max-w-sm bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right-full duration-300">
            <div className="p-4 border-b border-zinc-100 flex justify-between items-center bg-zinc-50">
              <span className="font-black text-lg text-red-600">Menu</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-white rounded-full shadow-sm text-zinc-500 hover:text-red-600">
                <X size={20} />
              </button>
            </div>
            <div className="p-4 flex flex-col gap-4 font-bold text-lg text-zinc-700">
              <button onClick={() => navigateTo('home')} className="flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 hover:text-red-600 transition text-left"><Home size={20}/> Home</button>
              <button onClick={() => navigateTo('menu')} className="flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 hover:text-red-600 transition text-left"><Utensils size={20}/> Full Menu</button>
              <button onClick={() => navigateTo('gallery')} className="flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 hover:text-red-600 transition text-left"><ImageIcon size={20}/> Interactive Gallery</button>
              <button onClick={() => navigateTo('branches')} className="flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 hover:text-red-600 transition text-left"><MapPin size={20}/> Our Branches</button>
              <button onClick={() => navigateTo('about')} className="flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 hover:text-red-600 transition text-left"><Info size={20}/> About Us</button>
              <button onClick={() => { setIsMobileMenuOpen(false); setIsCallModalOpen(true); }} className="flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 hover:text-red-600 transition text-left text-red-600"><Phone size={20}/> Call Local Sim</button>
            </div>
            <div className="mt-auto p-6 bg-zinc-50 border-t border-zinc-100">
              <p className="text-sm text-zinc-500 font-semibold mb-3 text-center">Need help? Contact us</p>
              <a href={`https://wa.me/${BRANCHES[0].rawWhatsapp}`} className="flex items-center justify-center gap-2 bg-green-500 text-white p-3 rounded-xl font-bold shadow-md shadow-green-200">
                <MessageSquare size={20} /> WhatsApp Us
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
        {currentPage === 'admin' && <AdminPage menuItems={menuItems} />}
      </main>

      {/* FOOTER */}
      <footer className="bg-zinc-950 text-zinc-300 pt-16 pb-8 border-t-[6px] border-red-600">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <img 
                src={APP_LOGO} 
                alt="Little Chef Footer Logo" 
                className="w-10 h-10 rounded-full shadow-md object-cover border border-zinc-700"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80";
                }}
              />
              <div>
                <h2 className="text-xl font-black text-white uppercase leading-none">Little Chef</h2>
                <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest">Your Always Favorite</p>
              </div>
            </div>
            <p className="text-sm text-zinc-400 mb-6 leading-relaxed">
              Premium fresh and authentic Desi cuisine, Balochi Sajji, BBQ, and Tawa items delivered fresh to your doorstep in Lahore.
            </p>
            <div className="flex gap-4">
              <a href={BUSINESS_INFO.facebook} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                <FacebookIcon />
              </a>
              <a href={BUSINESS_INFO.instagram} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-colors">
                <InstagramIcon />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2"><Navigation size={18} className="text-red-500"/> Quick Links</h3>
            <ul className="space-y-3 text-sm font-medium">
              <li><button onClick={() => navigateTo('home')} className="hover:text-red-500 transition">Home</button></li>
              <li><button onClick={() => navigateTo('menu')} className="hover:text-red-500 transition">Order Online</button></li>
              <li><button onClick={() => navigateTo('gallery')} className="hover:text-red-500 transition">Interactive Gallery</button></li>
              <li><button onClick={() => navigateTo('branches')} className="hover:text-red-500 transition">Our Branches</button></li>
              <li><button onClick={() => navigateTo('about')} className="hover:text-red-500 transition">About Us</button></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2"><MapPin size={18} className="text-red-500"/> Karim Park (Main)</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-red-500 shrink-0 mt-0.5" />
                <span className="leading-tight">{BRANCHES[0].address}</span>
              </li>
              <li className="flex flex-col gap-2 pl-7">
                <span className="text-xs text-zinc-400 font-bold block mb-1">Local Sim Calls:</span>
                {BRANCHES[0].contacts.map((contact, i) => (
                  <a key={i} href={`tel:${contact.raw}`} className="flex items-center gap-2 text-zinc-300 hover:text-red-500 transition">
                    <Smartphone size={14} className="text-red-500 shrink-0" />
                    <span><strong>{contact.name}:</strong> {contact.phone}</span>
                  </a>
                ))}
              </li>
              <li className="flex items-center gap-3">
                <MessageSquare size={18} className="text-green-500 shrink-0" />
                <a href={`https://wa.me/${BRANCHES[0].rawWhatsapp}`} target="_blank" rel="noreferrer" className="font-semibold hover:underline">
                  WhatsApp: {BRANCHES[0].whatsapp}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={18} className="text-yellow-500 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-semibold">Timing: {BUSINESS_INFO.timing}</span>
                  <span className="block text-xs text-yellow-500 mt-1">{BUSINESS_INFO.discount}</span>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6"><Wallet size={18} className="inline text-red-500 mr-2" /> Bank Transfers</h3>
            <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl space-y-3">
              <div className="text-xs text-zinc-400 font-semibold mb-1">EasyPaisa & JazzCash Accounts:</div>
              {BRANCHES[0].payments.map((p, i) => (
                <div key={i} className="flex justify-between items-center text-xs border-b border-zinc-800 pb-2 last:border-0 last:pb-0">
                  <div>
                    <span className="font-bold text-white block">{p.provider}</span>
                    <span className="text-[10px] text-zinc-400">{p.accountName}</span>
                  </div>
                  <span className="font-black text-red-500 select-all">{p.number}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-zinc-800 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-500 font-medium">
          <p>&copy; {new Date().getFullYear()} {BUSINESS_INFO.fullName}. All rights reserved.</p>
          <button onClick={() => navigateTo('admin')} className="mt-4 md:mt-0 opacity-50 hover:opacity-100 flex items-center gap-1"><Settings size={12}/> Admin Panel</button>
        </div>
      </footer>

      {/* CALL MODAL */}
      {isCallModalOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 animate-fade-in">
          <div className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm" onClick={() => setIsCallModalOpen(false)}></div>
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full relative z-10 shadow-2xl text-center">
            <button onClick={() => setIsCallModalOpen(false)} className="absolute top-4 right-4 text-zinc-400 hover:text-red-500 p-1 rounded-full hover:bg-zinc-100 transition">
              <X size={20}/>
            </button>
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 mx-auto mb-4">
              <Phone size={24}/>
            </div>
            <h3 className="font-black text-xl text-zinc-800 mb-2">Call Local Sim</h3>
            <p className="text-xs text-zinc-500 mb-6 font-medium">Click on any number below to call directly via your mobile sim.</p>
            <div className="space-y-3">
              {BRANCHES[0].contacts.map((contact, i) => (
                <a 
                  key={i} 
                  href={`tel:${contact.raw}`}
                  className="flex items-center justify-between p-4 bg-zinc-50 hover:bg-red-50 hover:text-red-700 rounded-2xl border border-zinc-100 hover:border-red-200 transition font-bold text-sm"
                >
                  <span className="text-zinc-700">{contact.name}</span>
                  <span className="text-red-600 flex items-center gap-1.5">{contact.phone} <Phone size={14}/></span>
                </a>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-zinc-100">
              <a href={`https://wa.me/${BRANCHES[0].rawWhatsapp}`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 text-green-600 hover:text-green-700 font-bold text-xs">
                <MessageSquare size={16}/> Or Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {/* IMAGE PREVIEW LIGHTBOX */}
      {zoomedImage && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm" onClick={() => setZoomedImage(null)}></div>
          <div className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full relative z-10 shadow-2xl text-center">
            <button onClick={() => setZoomedImage(null)} className="absolute top-4 right-4 bg-zinc-950/60 text-white hover:bg-red-600 p-2 rounded-full transition z-20">
              <X size={20}/>
            </button>
            <div className="relative aspect-video w-full bg-zinc-900 flex items-center justify-center">
              <img 
                src={zoomedImage} 
                alt="Zoomed view" 
                className="max-w-full max-h-[85vh] object-contain"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80";
                }} 
              />
            </div>
            <div className="p-4 bg-white border-t border-zinc-100 flex items-center justify-between">
              <span className="text-xs font-black text-red-600 uppercase tracking-widest bg-red-50 px-3 py-1.5 rounded-full">Fresh & Hot</span>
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

function HomePage({ navigateTo, openCallModal, logoError, setLogoError }) {
  return (
    <div className="animate-in fade-in duration-500">
      <section className="relative bg-zinc-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
           <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[60%] rounded-full bg-red-600 blur-[120px]"></div>
           <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[60%] rounded-full bg-yellow-500 blur-[120px]"></div>
        </div>

        <div className="container mx-auto px-4 py-24 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-800/80 border border-zinc-700 text-yellow-500 text-xs font-bold uppercase tracking-wider">
              <Star size={12} fill="currentColor" /> Grill Master
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tight">
              Fresh, Delicious & <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600">Authentic</span> Desi Grill
            </h1>
            <p className="text-lg md:text-xl text-zinc-300 font-medium max-w-lg mx-auto md:mx-0 leading-relaxed">
              Experience the best Balochi Sajji, Karahi, Kabab and Bar-B-Q in Lahore. Prepared fresh, delivered hot!
            </p>
            
            <div className="bg-zinc-800/60 backdrop-blur border border-zinc-700 p-5 rounded-3xl max-w-lg mx-auto md:mx-0">
              <span className="text-xs font-black text-red-500 uppercase block mb-3 text-center md:text-left">Click to make a direct Sim Call:</span>
              <div className="flex flex-col sm:flex-row gap-3">
                {BRANCHES[0].contacts.map((contact, idx) => (
                  <a key={idx} href={`tel:${contact.raw}`} className="flex-1 bg-zinc-900 hover:bg-red-600 text-white p-3 rounded-2xl flex items-center justify-between transition border border-zinc-700 hover:border-red-500 shadow-md group">
                    <div className="text-left">
                      <span className="block text-[9px] text-zinc-400 font-bold uppercase group-hover:text-red-200">{contact.name}</span>
                      <span className="font-bold text-xs text-white">{contact.phone}</span>
                    </div>
                    <Phone size={14} className="text-red-500 group-hover:text-white" />
                  </a>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-700 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
                <span className="text-zinc-400 font-medium">WhatsApp Call & Chat:</span>
                <a href={`https://wa.me/${BRANCHES[0].rawWhatsapp}`} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-green-500 hover:text-green-400 font-bold">
                  <MessageSquare size={14}/> {BRANCHES[0].whatsapp}
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <button onClick={() => navigateTo('menu')} className="w-full sm:w-auto px-8 py-4 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-bold text-lg shadow-lg flex items-center justify-center gap-2">
                Order Online <ArrowRight size={20} />
              </button>
              <button onClick={openCallModal} className="w-full sm:w-auto px-8 py-4 bg-zinc-800 hover:bg-zinc-700 text-white rounded-2xl font-bold text-lg border border-zinc-700 transition flex items-center justify-center gap-2">
                <Phone size={20} className="text-red-500"/> Call Local Sim
              </button>
            </div>
          </div>
          
          <div className="hidden md:flex justify-center relative">
            <div className="w-[400px] h-[400px] relative rounded-full border-[8px] border-zinc-800 bg-white shadow-2xl overflow-hidden flex items-center justify-center">
              <img 
                src={APP_LOGO} 
                alt="Logo Signboard" 
                className="absolute inset-0 w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-red-950/20 to-transparent pointer-events-none"></div>
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="py-12 bg-white border-b border-zinc-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-x divide-zinc-100">
            <div className="p-4"><ShieldCheck size={32} className="mx-auto text-red-600 mb-3" /><h3 className="font-bold text-zinc-800">Quality Grill</h3><p className="text-xs text-zinc-500 mt-1">100% Fresh Meat</p></div>
            <div className="p-4"><Clock size={32} className="mx-auto text-red-600 mb-3" /><h3 className="font-bold text-zinc-800">Super Delivery</h3><p className="text-xs text-zinc-500 mt-1">Hot and Ready</p></div>
            <div className="p-4"><Award size={32} className="mx-auto text-red-600 mb-3" /><h3 className="font-bold text-zinc-800">Famous Sajji</h3><p className="text-xs text-zinc-500 mt-1">Balochi Style Sajji</p></div>
            <div className="p-4"><MapPin size={32} className="mx-auto text-red-600 mb-3" /><h3 className="font-bold text-zinc-800">Karim Park</h3><p className="text-xs text-zinc-500 mt-1">Lahore, Pakistan</p></div>
          </div>
        </div>
      </section>

      {/* ONLINE TRANSFER */}
      <section className="py-16 bg-gradient-to-br from-red-50 to-orange-50 border-y border-red-100">
        <div className="container mx-auto px-4 max-w-4xl text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-red-100 text-red-800 font-bold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider">
            <CreditCard size={14}/> Online Money Transfer Available
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-zinc-900 leading-tight">Online Payment Transfers Accepted!</h2>
          <p className="text-zinc-600 max-w-xl mx-auto font-medium">After placing your order, you can easily transfer payments to the following EasyPaisa or JazzCash accounts. Both accounts are hosted on the same number.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto pt-4">
            {BRANCHES[0].payments.map((p, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-red-100/60 flex items-center justify-between text-left">
                <div>
                  <span className="text-xs font-black text-red-600 uppercase tracking-widest">{p.provider}</span>
                  <span className="block text-zinc-500 text-[11px] font-semibold mt-1">Account Holder:</span>
                  <span className="block font-bold text-zinc-800 text-sm">{p.name}</span>
                </div>
                <div className="text-right">
                  <span className="block text-zinc-400 text-[10px] font-bold uppercase mb-1">Account No:</span>
                  <span className="block bg-red-50 text-red-700 font-black text-sm px-3 py-1.5 rounded-xl select-all border border-red-100">{p.number}</span>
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
    <div className="flex flex-col md:flex-row min-h-screen animate-in fade-in">
      <aside className="hidden md:block w-64 shrink-0 bg-white border-r border-zinc-200 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto">
        <div className="p-4">
          <input type="text" placeholder="Search menu..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full bg-zinc-100 border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-red-500 outline-none" />
        </div>
        <div className="pb-8">
          {displayedCategories.map(cat => (
            <button key={cat} onClick={() => scrollToCategory(cat)} className={`w-full text-left px-6 py-3 font-semibold text-sm border-l-4 transition-colors ${activeCategory === cat ? 'border-red-600 bg-red-50 text-red-700' : 'border-transparent text-zinc-600 hover:bg-zinc-50'}`}>{cat}</button>
          ))}
        </div>
      </aside>

      <div className="md:hidden bg-white sticky top-20 z-40 border-b border-zinc-200 shadow-sm">
        <div className="p-3">
          <input type="text" placeholder="Search menu..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full bg-zinc-100 border-none rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-red-500 outline-none" />
        </div>
        {!search && (
          <div className="flex overflow-x-auto px-2 pb-2 gap-2">
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => scrollToCategory(cat)} className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold border ${activeCategory === cat ? 'bg-red-600 text-white border-red-600' : 'bg-white text-zinc-600 border-zinc-200'}`}>{cat}</button>
            ))}
          </div>
        )}
      </div>

      <div className="flex-1 p-4 md:p-8 bg-zinc-50">
        {displayedCategories.map(cat => (
          <div key={cat} ref={el => categoryRefs.current[cat] = el} className="mb-12 scroll-mt-24">
            <h2 className="text-2xl font-black text-zinc-900 mb-6 uppercase tracking-tight flex items-center gap-3">{cat}<div className="h-px bg-zinc-200 flex-1"></div></h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
    <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm hover:shadow-xl transition-all flex flex-col h-full overflow-hidden group">
      <div className="h-44 bg-zinc-100 w-full relative overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500 cursor-zoom-in" 
          onClick={() => onZoomImage(item.image)} 
          loading="lazy" 
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80";
          }}
        />
        <button onClick={() => onZoomImage(item.image)} className="absolute bottom-3 right-3 bg-zinc-950/70 hover:bg-red-600 text-white p-2 rounded-xl transition shadow flex items-center gap-1 text-[10px] font-bold"><ZoomIn size={12}/> View Large</button>
        <span className="absolute top-3 left-3 bg-red-600 text-white font-bold text-[10px] uppercase px-2 py-1 rounded shadow">{item.category}</span>
      </div>
      
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-black text-lg text-zinc-800 leading-tight mb-1">{item.name}</h3>
          {item.desc && <p className="text-xs text-zinc-500 leading-relaxed mb-3 line-clamp-3">{item.desc}</p>}
        </div>
        <div className="pt-4 flex flex-col gap-3">
          {item.variants ? (
            <select className="w-full bg-zinc-50 border border-zinc-200 text-zinc-700 text-sm rounded-lg px-3 py-2 outline-none font-bold" value={selectedVariant.name} onChange={(e) => setSelectedVariant(item.variants.find(v => v.name === e.target.value))}>
              {item.variants.map((v, i) => <option key={i} value={v.name}>{v.name} - Rs. {v.price}</option>)}
            </select>
          ) : (
            <div className="text-xl font-black text-red-600">Rs. {item.price}</div>
          )}
          <button onClick={() => addToCart(item, selectedVariant)} className="w-full bg-zinc-900 hover:bg-red-600 text-white font-bold py-3 rounded-xl transition flex justify-center items-center gap-2"><Plus size={18} /> Add to Cart</button>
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
    <div className="py-12 bg-zinc-50 animate-in fade-in">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-black text-zinc-900 mb-4 uppercase tracking-tight">Interactive Food Gallery</h1>
          <div className="w-20 h-1 bg-red-600 mx-auto rounded-full mb-4"></div>
          <p className="text-zinc-600 font-medium">Click on any food image to preview it in high resolution, or click any category to filter!</p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {galleryCategories.map((cat) => (
            <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-5 py-2.5 rounded-full text-xs font-black uppercase border transition-all ${selectedCategory === cat ? 'bg-red-600 text-white border-red-600' : 'bg-white text-zinc-700 hover:bg-zinc-100'}`}>{cat}</button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map(item => (
            <div key={item.id} className="bg-white rounded-3xl overflow-hidden border border-zinc-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 group flex flex-col h-full">
              <div className="h-48 bg-zinc-100 relative overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500 cursor-zoom-in" 
                  onClick={() => onZoomImage(item.image)} 
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80";
                  }}
                />
                <button onClick={() => onZoomImage(item.image)} className="absolute bottom-4 right-4 bg-zinc-950/70 hover:bg-red-600 text-white p-2 rounded-xl transition shadow flex items-center gap-1 text-[10px] font-bold"><ZoomIn size={12}/> View Large</button>
                <span className="absolute bottom-4 left-4 bg-red-600 text-white font-bold text-[10px] uppercase px-2 py-1 rounded shadow">{item.category}</span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-black text-lg text-zinc-800 leading-tight mb-2">{item.name}</h3>
                  {item.desc && <p className="text-xs text-zinc-500 leading-relaxed">{item.desc}</p>}
                </div>
                <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
                  <span className="font-black text-red-600 text-lg">{item.variants ? `Rs. ${item.variants[0].price}+` : `Rs. ${item.price}`}</span>
                  <button onClick={() => addToCart(item, item.variants ? item.variants[0] : null)} className="bg-zinc-900 hover:bg-red-600 text-white font-bold px-4 py-2 rounded-xl text-xs transition flex items-center gap-1"><Plus size={14}/> Add To Cart</button>
                </div>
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
    <div className="py-16 bg-zinc-50 animate-in fade-in">
      <div className="container mx-auto px-4 max-w-6xl text-center">
        <h1 className="text-4xl md:text-5xl font-black text-zinc-900 mb-4 uppercase tracking-tight">Our Outlets</h1>
        <div className="w-20 h-1 bg-red-600 mx-auto rounded-full mb-10"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {BRANCHES.map((b) => (
            <div key={b.id} className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between text-left">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-red-50 text-red-600 rounded-full flex items-center justify-center">
                    <MapPin size={22}/>
                  </div>
                  <h3 className="font-black text-xl text-zinc-800">{b.name}</h3>
                </div>
                <p className="text-zinc-500 text-sm font-semibold pl-13 mb-6">{b.address}</p>
                
                {b.contacts.length > 0 && (
                  <div className="pl-13 space-y-3 mb-6">
                    <span className="text-xs text-zinc-400 font-bold block uppercase tracking-wider">Helpline Contacts:</span>
                    {b.contacts.map((c, i) => (
                      <a key={i} href={`tel:${c.raw}`} className="flex items-center gap-2 text-sm font-bold text-zinc-700 hover:text-red-600 transition">
                        <Smartphone size={16} className="text-red-500"/>
                        <span>{c.name}: <span className="text-red-600 font-black">{c.phone}</span></span>
                      </a>
                    ))}
                  </div>
                )}

                {b.payments && (
                  <div className="pl-13 space-y-2 mb-6 bg-red-50/50 p-4 rounded-2xl border border-red-100/50">
                    <span className="text-xs text-red-800 font-black block uppercase tracking-wider mb-2">Online Payments (Karim Park):</span>
                    {b.payments.map((p, i) => (
                      <div key={i} className="flex justify-between items-center text-xs font-semibold text-zinc-600">
                        <span>{p.provider} ({p.name}):</span>
                        <span className="font-bold text-zinc-800 select-all">{p.number}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-6 border-t border-zinc-100 flex flex-col sm:flex-row gap-3">
                <a 
                  href={b.mapsLink} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex-1 bg-zinc-900 hover:bg-red-600 text-white font-bold py-3 px-4 rounded-xl text-xs text-center transition flex items-center justify-center gap-1.5"
                >
                  <Navigation size={14}/> Get Directions on Maps
                </a>
                {b.rawWhatsapp && (
                  <a 
                    href={`https://wa.me/${b.rawWhatsapp}`} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="bg-green-50 text-green-700 hover:bg-green-100 font-bold py-3 px-6 rounded-xl text-xs text-center transition flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare size={14}/> WhatsApp Us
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
      <div className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm" onClick={close}></div>
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        <div className="p-5 border-b border-zinc-100 flex justify-between items-center bg-zinc-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-red-600"><ShoppingCart size={20} /></div>
            <h2 className="font-black text-xl text-zinc-800">{isCheckout ? 'Checkout' : 'Your Order'}</h2>
          </div>
          <button onClick={close} className="p-2 text-zinc-400 hover:text-red-600"><X size={24} /></button>
        </div>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-zinc-500">
            <ShoppingCart size={64} className="mb-4 text-zinc-200" />
            <p className="text-lg font-bold text-zinc-700">Your cart is empty</p>
            <button onClick={close} className="mt-6 px-6 py-3 bg-red-600 text-white rounded-full font-bold shadow-lg">Browse Menu</button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto bg-zinc-50 p-4">
              {isCheckout ? <CheckoutForm cart={cart} total={total} close={close} /> : (
                <div className="space-y-4">
                  {cart.map(item => (
                    <div key={item.cartId} className="bg-white p-4 rounded-2xl shadow-sm border border-zinc-100 flex gap-4">
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-bold text-zinc-800 leading-tight">{item.name}</h4>
                            {item.variant && <p className="text-xs text-zinc-500 font-medium mt-1 uppercase bg-zinc-100 inline-block px-2 py-0.5 rounded">{item.variant.name}</p>}
                          </div>
                          <button onClick={() => remove(item.cartId)} className="text-zinc-400"><Trash2 size={16} /></button>
                        </div>
                        <div className="flex justify-between items-center mt-4">
                          <div className="font-black text-red-600">Rs. {item.activePrice * item.qty}</div>
                          <div className="flex items-center gap-3 bg-zinc-100 rounded-lg p-1">
                            <button onClick={() => updateQty(item.cartId, -1)} className="w-7 h-7 bg-white rounded flex items-center justify-center shadow-sm text-zinc-600 hover:text-red-600"><Minus size={14}/></button>
                            <span className="font-bold w-4 text-center text-sm">{item.qty}</span>
                            <button onClick={() => updateQty(item.cartId, 1)} className="w-7 h-7 bg-white rounded flex items-center justify-center shadow-sm text-zinc-600 hover:text-green-600"><Plus size={14}/></button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {!isCheckout && (
              <div className="p-6 bg-white border-t border-zinc-200">
                <div className="flex justify-between mb-2 text-zinc-500 text-sm font-medium"><span>Subtotal</span><span>Rs. {total}</span></div>
                <div className="flex justify-between mb-4 text-zinc-500 text-sm font-medium"><span>Delivery Charges</span><span>Calculated on WhatsApp</span></div>
                <div className="flex justify-between mb-6 font-black text-xl text-zinc-800"><span>Total</span><span className="text-red-600">Rs. {total}</span></div>
                <button onClick={() => setIsCheckout(true)} className="w-full bg-red-600 text-white font-bold py-4 rounded-xl text-lg hover:bg-red-700 flex items-center justify-center gap-2">Proceed to Checkout <ArrowRight size={20}/></button>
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

    window.open(`https://wa.me/${BRANCHES[0].rawWhatsapp}?text=${encodeURIComponent(text)}`, '_blank');
    close();
  };

  return (
    <form onSubmit={submitOrder} className="space-y-5 pb-6">
      <div className="bg-red-50 border border-red-100 p-4 rounded-2xl">
        <h4 className="font-black text-red-800 text-xs uppercase flex items-center gap-1.5 mb-2 text-left"><Wallet size={14}/> Online Money Transfer Details</h4>
        <p className="text-[11px] text-zinc-600 mb-3 text-left">Transfer the total payment directly to these accounts:</p>
        <div className="space-y-2">
          {BRANCHES[0].payments.map((p, idx) => (
            <div key={idx} className="bg-white p-3 rounded-xl flex justify-between text-xs border border-red-50">
              <span className="font-bold text-zinc-700">{p.provider} ({p.name}):</span>
              <span className="font-black text-red-600 select-all">{p.number}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm">
        <h3 className="font-bold text-zinc-800 mb-4 flex items-center gap-2"><Phone size={18} className="text-red-500"/> Contact Details</h3>
        <div className="space-y-3">
          <input required name="name" value={form.name} onChange={handleChange} placeholder="Full Name *" className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm outline-none" />
          <input required type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number *" className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm outline-none" />
          <input type="tel" name="whatsapp" value={form.whatsapp} onChange={handleChange} placeholder="WhatsApp Number (Optional)" className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm outline-none" />
        </div>
      </div>

      <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-zinc-800 flex items-center gap-2"><MapPin size={18} className="text-red-500"/> Delivery Address</h3>
          <button type="button" onClick={getLocation} className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full flex items-center gap-1">
            {locating ? <span className="animate-pulse">Locating...</span> : <><Navigation size={12}/> Get GPS</>}
          </button>
        </div>
        <div className="space-y-3">
          {form.locationLink && <div className="text-xs bg-green-50 text-green-700 p-2 rounded flex items-center gap-2 border border-green-200"><CheckCircle2 size={14}/> GPS Location Captured</div>}
          <div className="grid grid-cols-2 gap-3">
            <input name="house" value={form.house} onChange={handleChange} placeholder="House / Flat No." className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm outline-none" />
            <input name="street" value={form.street} onChange={handleChange} placeholder="Street No." className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm outline-none" />
          </div>
          <input required name="area" value={form.area} onChange={handleChange} placeholder="Area / Block / Sector *" className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm outline-none" />
          <input required name="city" value={form.city} onChange={handleChange} placeholder="City *" className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm outline-none" readOnly />
          <textarea name="address" value={form.address} onChange={handleChange} placeholder="Complete Address Details *" rows="2" className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm outline-none resize-none"></textarea>
        </div>
      </div>

      <div className="bg-white p-5 rounded-2xl border border-zinc-200 shadow-sm">
         <h3 className="font-bold text-zinc-800 mb-4 flex items-center gap-2"><List size={18} className="text-red-500"/> Extra Notes</h3>
         <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Any special instructions for the chef or rider?" rows="2" className="w-full bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 text-sm outline-none resize-none"></textarea>
      </div>

      <button type="submit" className="w-full bg-[#25D366] text-white font-bold py-4 rounded-xl text-lg hover:bg-[#20bd5a] shadow-xl flex items-center justify-center gap-2">
        <MessageSquare size={22}/> Send Order via WhatsApp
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