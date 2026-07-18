import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  MapPin, ShoppingCart, Phone, Menu as MenuIcon, X, Plus, Minus, Trash2, 
  Home, Info, Image as ImageIcon, MessageSquare, Star, 
  Navigation, Clock, Utensils, ArrowRight, ShieldCheck, 
  Settings, CheckCircle2, LayoutDashboard, List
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
// DYNAMIC BEAUTIFUL FOOD IMAGES MAPPER (HIGH QUALITY & STABLE)
// ============================================================================
const FOOD_IMAGES = {
  pizzas: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
  burgers: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
  bbq: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
  shawarma: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=600&q=80",
  pasta: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
  fish: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80",
  sandwiches: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80",
  fried: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80",
  karahi: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=600&q=80", // Highly stable Chicken Karahi Pakistani food
  platters: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=600&q=80",
  deals: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=600&q=80",
  fallback: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80" // standard delicious food fallback
};

const getFoodImageByCategory = (category) => {
  const cat = category.toLowerCase();
  if (cat.includes("pizza")) return FOOD_IMAGES.pizzas;
  if (cat.includes("burger")) return FOOD_IMAGES.burgers;
  if (cat.includes("bar-b-q") || cat.includes("bbq") || cat.includes("kabab") || cat.includes("chicken piece")) return FOOD_IMAGES.bbq;
  if (cat.includes("shawarma") || cat.includes("wrap") || cat.includes("paratha roll") || cat.includes("donner")) return FOOD_IMAGES.shawarma;
  if (cat.includes("pasta")) return FOOD_IMAGES.pasta;
  if (cat.includes("fish")) return FOOD_IMAGES.fish;
  if (cat.includes("sandwich") || cat.includes("grilled")) return FOOD_IMAGES.sandwiches;
  if (cat.includes("fried") || cat.includes("wings")) return FOOD_IMAGES.fried;
  // Included all Desi/Karahi/Sajji/Handi categories
  if (cat.includes("karahi") || cat.includes("handi") || cat.includes("tawa") || cat.includes("sajji") || cat.includes("chargha")) return FOOD_IMAGES.karahi;
  if (cat.includes("platter")) return FOOD_IMAGES.platters;
  if (cat.includes("deal")) return FOOD_IMAGES.deals;
  return FOOD_IMAGES.fallback;
};

// ============================================================================
// DATA & CONSTANTS - STRICTLY EXTRACTED FROM UPLOADED MENU IMAGES
// ============================================================================

const BUSINESS_INFO = {
  name: "Little Chef",
  fullName: "Little Chef Restaurant",
  tagline: "Your Always Favorite",
  address: "Near Lala Dahi Bhallay, Karim Park, Lahore, Pakistan",
  whatsapp: "+923004506277",
  displayPhone: "0300-4506277",
  facebook: "https://www.facebook.com/share/1J8iY8cscz/",
  instagram: "https://www.instagram.com/littlechefpk",
  mapsLink: "https://maps.app.goo.gl/BpzDBVs7fYNZBGzc8",
  timing: "11am to 4am",
  discount: "10% Discount For School Colleges & University"
};

const INITIAL_MENU = [
  // --- PIZZAS ---
  ...["Chicken Tikka Pizza", "Chicken Fajita Pizza", "Bar B.Q Pizz", "Hot & Spicy Pizza", "Chicken Achari Pizza", "Vegetable Pizza", "Peri Peri Pizza", "Supreme Pizza", "Mexican Chilli Pizza"].map(name => ({
    id: `pizza_${name.replace(/\s+/g, '')}`,
    name,
    category: "Pizzas",
    variants: [{ name: 'Small 7"', price: 500 }, { name: 'Medium 10"', price: 950 }, { name: 'Large 13"', price: 1500 }]
  })),

  // --- LITTLE CHEF SPECIAL ---
  ...["Malai Boti Pizza", "Little Chef Special Pizza", "Crown Crust Pizza", "Lazania Pizza", "Four Season Pizza", "Kabab Stuff Pizza", "Afghani Pizza"].map(name => ({
    id: `special_${name.replace(/\s+/g, '')}`,
    name,
    category: "Little Chef Special",
    variants: [{ name: 'Small 7"', price: 600 }, { name: 'Medium 10"', price: 1200 }, { name: 'Large 13"', price: 1700 }]
  })),

  // --- CHEF RECOMMENDED ---
  ...["Kabbish Pizza", "Kabbab Bite", "Sandwich Pizza"].map(name => ({
    id: `chef_rec_${name.replace(/\s+/g, '')}`,
    name,
    category: "Chef Recommended",
    variants: [{ name: 'Medium 10"', price: 1300 }, { name: 'Large 13"', price: 1800 }]
  })),

  // --- FINGER FISH CORNER ---
  {
    id: "finger_fish_corner_1",
    name: "Finger Fish",
    category: "Finger Fish Corner",
    variants: [{ name: 'Quarter', price: 700 }, { name: 'Half', price: 1400 }, { name: 'Per KG', price: 2800 }]
  },

  // --- BURGERS ---
  { id: "burger_1", name: "Zinger Burger", category: "Burgers", price: 320 },
  { id: "burger_2", name: "Rocket Burger", category: "Burgers", price: 350 },
  { id: "burger_3", name: "Grill Burger", category: "Burgers", price: 350 },
  { id: "burger_4", name: "Tower Burger", category: "Burgers", price: 450 },
  { id: "burger_5", name: "Mighty Burger", category: "Burgers", price: 550 },
  { id: "burger_6", name: "Patty Burger", category: "Burgers", price: 250 },
  { id: "burger_7", name: "Double Patty Burger", category: "Burgers", price: 350 },
  { id: "burger_8", name: "Fish Burger", category: "Burgers", price: 450 },
  { id: "burger_9", name: "Double Patty Fish Burger", category: "Burgers", price: 750 },

  // --- SHAWARMA ---
  { id: "shawarma_1", name: "Chicken Shawarma", category: "Shawarma", variants: [{ name: 'Small', price: 200 }, { name: 'Large', price: 250 }] },
  { id: "shawarma_2", name: "Zinger Shawarma", category: "Shawarma", variants: [{ name: 'Large', price: 300 }] },
  { id: "shawarma_3", name: "Rocket Shawarma", category: "Shawarma", variants: [{ name: 'Large', price: 300 }] },
  { id: "shawarma_4", name: "Grilled Shawarma", category: "Shawarma", variants: [{ name: 'Large', price: 300 }] },
  { id: "shawarma_5", name: "Fish Shawarma", category: "Shawarma", variants: [{ name: 'Large', price: 400 }] },

  // --- PLATTERS ---
  { id: "platter_1", name: "Tikka Platter", category: "Platters", price: 650 },
  { id: "platter_2", name: "Malai Boti Platter", category: "Platters", price: 750 },
  { id: "platter_3", name: "Grilled Platter", category: "Platters", price: 550 },
  { id: "platter_4", name: "Chicken Platter", category: "Platters", price: 500 },

  // --- WRAPS ---
  { id: "wrap_1", name: "Grilled Wrap", category: "Wraps", price: 450 },
  { id: "wrap_2", name: "Rocket Wrap", category: "Wraps", price: 450 },
  { id: "wrap_3", name: "B.B.Q Wrap", category: "Wraps", price: 500 },
  { id: "wrap_4", name: "Fish Wrap", category: "Wraps", price: 550 },

  // --- FRIED CORNER ---
  { id: "fried_1", name: "Loaded Fries", category: "Fried Corner", price: 450 },
  { id: "fried_2", name: "French Fries Small", category: "Fried Corner", price: 100 },
  { id: "fried_3", name: "French Fries Large", category: "Fried Corner", price: 200 },
  { id: "fried_4", name: "5 Pcs Nuggets", category: "Fried Corner", price: 200 },
  { id: "fried_5", name: "10 Pcs Nuggets", category: "Fried Corner", price: 400 },

  // --- SANDWICHES ---
  { id: "sand_1", name: "Grill Sandwich", category: "Sandwiches", price: 450 },
  { id: "sand_2", name: "Club Sandwich", category: "Sandwiches", price: 400 },
  { id: "sand_3", name: "B.B.Q Sandwich", category: "Sandwiches", price: 550 },
  { id: "sand_4", name: "Rocket Sandwich", category: "Sandwiches", price: 500 },

  // --- GRILLED ---
  { id: "grill_1", name: "Grilled Sandwich", category: "Grilled", price: 450 },
  { id: "grill_2", name: "Grilled Burger", category: "Grilled", price: 350 },
  { id: "grill_3", name: "Grilled Shawarma", category: "Grilled", price: 300 },
  { id: "grill_4", name: "Grilled Paratha", category: "Grilled", price: 450 },
  { id: "grill_5", name: "Grilled Wrap", category: "Grilled", price: 450 },

  // --- PARATHA ROLL ---
  { id: "proll_1", name: "Tikka Paratha Roll", category: "Paratha Roll", price: 400 },
  { id: "proll_2", name: "Malai Boti Paratha Roll", category: "Paratha Roll", price: 450 },
  { id: "proll_3", name: "Kabab Paratha Roll", category: "Paratha Roll", price: 350 },
  { id: "proll_4", name: "Grill Paratha Roll", category: "Paratha Roll", price: 400 },
  { id: "proll_5", name: "Rocket Paratha Roll", category: "Paratha Roll", price: 350 },
  { id: "proll_6", name: "Zinger Paratha Roll", category: "Paratha Roll", price: 350 },

  // --- PASTA ---
  { id: "pasta_1", name: "Cheese Pasta", category: "Pasta", price: 650 },
  { id: "pasta_2", name: "Mexican Pasta", category: "Pasta", price: 750 },

  // --- WINGS ---
  { id: "wings_1", name: "Crispy Wings", category: "Wings", variants: [{ name: '5 Pcs', price: 300 }, { name: '10 Pcs', price: 500 }] },
  { id: "wings_2", name: "Grilled Wings", category: "Wings", variants: [{ name: '5 Pcs', price: 300 }, { name: '10 Pcs', price: 500 }] },
  { id: "wings_3", name: "Fish Hot Shots", category: "Wings", variants: [{ name: '5 Pcs', price: 350 }, { name: '10 Pcs', price: 700 }] },

  // --- DONNER ---
  { id: "donner_1", name: "Chicken Donner", category: "Donner", price: 400 },

  // --- DEALS ---
  { id: "deal_1", name: "DEAL 1", category: "Deals", desc: "Malai Boti 3 Pcs, Kastoori Boti 3 Pcs, 2 Kabab, Roghani Naan, Regular Drink", price: 850 },
  { id: "deal_2", name: "DEAL 2", category: "Deals", desc: "Quarter Leg Sajji, Nebletts 6 Pcs, 2 Reshmi Kabab, 2 Regular Drinks", price: 1400 },
  { id: "deal_3", name: "DEAL 3", category: "Deals", desc: "Chicken Leg Piece, Malai Boti 3 Pcs, Kastoori Boti 3 Pcs, 4 Kabab, 2 Roghani Naan, 2 Regular Drink", price: 1570 },
  { id: "deal_4", name: "DEAL 4", category: "Deals", desc: "Half Makhni Handi, 1 Plate Kabab Masala, Pao Sheesh Tao Boneless, 3 Reshmi Kabab, 1 Quarter Sajji, 2 Rogni Naan Special, 1 Half Liter Drink", price: 2999 },
  { id: "deal_5", name: "DEAL 5", category: "Deals", desc: "Half kg Chicken Karahi, Pao Sweet Pari Boti, 5 Pieces Gola Kabab, B.B.Q. Leg Piece, Chicken White Qeema, 1 Quarter Sajji, 3 Rogni Naan, 1 Liter Drink", price: 3799 },
  { id: "deal_6", name: "LITTLE CHEF SPECIAL PLATTER", category: "Deals", desc: "1 Half Reshmi Handi, Half kg Chicken Karahi, 1 Full Chicken Qeema, 1 B.B.Q. Leg Piece, 1 Quarter Kastoori Boti, 1 Quarter Achari Boti, 1 Quarter Malai Boti, 1 Quarter Gola Kabab, 1 Quarter Gola Cheese Kabab, 1 Quarter Sajji, 5 Rogni Naan, 1 Jumbo Drink, Raita + Chatni", price: 6499 },

  // --- PIZZA DEALS ---
  { id: "pdeal_1", name: "PIZZA DEAL 1", category: "Pizza Deals", desc: "1 Small Pizza, 1 Reg Drink", price: 500 },
  { id: "pdeal_2", name: "PIZZA DEAL 2", category: "Pizza Deals", desc: "2 Small Pizzas, 1 Half Liter Drink", price: 999 },
  { id: "pdeal_3", name: "PIZZA DEAL 3", category: "Pizza Deals", desc: "2 Medium Pizzas, 1.5 Liter Drink", price: 1999 },
  { id: "pdeal_4", name: "PIZZA DEAL 4", category: "Pizza Deals", desc: "1 Small Pizza, 1 Zinger Burger, 1 Half Liter Drink", price: 900 },
  { id: "pdeal_5", name: "PIZZA DEAL 5", category: "Pizza Deals", desc: "2 Large Pizzas, 1.5 Liter Drink", price: 2999 },
  { id: "pdeal_6", name: "PIZZA DEAL 6", category: "Pizza Deals", desc: "1 Medium Pizza, 1 Half Liter Drink", price: 1000 },
  { id: "pdeal_7", name: "PIZZA DEAL 7", category: "Pizza Deals", desc: "1 Small Pizza, 1 Medium Pizza, 1 Large Pizza, 1.5 Liter Drink", price: 2999 },

  // --- BURGERS DEALS ---
  { id: "bdeal_1", name: "SUPER DEAL", category: "Burgers Deals", desc: "1 Patty Burger, 1 Reg Fries, 1 Half Liter Drink", price: 450 },
  { id: "bdeal_2", name: "ZINGER DEAL", category: "Burgers Deals", desc: "1 Zinger Burger, 1 Reg Fries, 1 Half Liter Drink", price: 520 },
  { id: "bdeal_3", name: "GRILLED DEAL", category: "Burgers Deals", desc: "1 Grill Burger, 1 Reg Fries, 1 Half Liter Drink", price: 550 },
  { id: "bdeal_4", name: "ROCKET DEAL", category: "Burgers Deals", desc: "1 Rocket Burger, 1 Reg Fries, 1 Half Liter Drink", price: 550 },
  { id: "bdeal_5", name: "TOWER DEAL", category: "Burgers Deals", desc: "1 Tower Burger, 1 Reg Fries, 1 Half Liter Drink", price: 600 },
  { id: "bdeal_6", name: "SAVING DEAL", category: "Burgers Deals", desc: "1 Patty Burger, 1 Pc Chicken, 1 Reg Fries, 1 Half Liter Drink", price: 650 },
  { id: "bdeal_7", name: "JUMBO D-1", category: "Burgers Deals", desc: "1 Reg Pizza, 2 Pcs Chicken, 2 Half Liter Drink", price: 1100 },
  { id: "bdeal_8", name: "JUMBO D-2", category: "Burgers Deals", desc: "2 Zinger Burgers, 2 Reg Fries, 2 Pcs Chicken, 2 Half Liter Drink", price: 1450 },
  { id: "bdeal_9", name: "JUMBO D-3", category: "Burgers Deals", desc: "5 Zinger Burgers, 1.5 Liter Drink", price: 1700 },
  { id: "bdeal_10", name: "JUMBO D-4", category: "Burgers Deals", desc: "2 Zinger Burger, 2 Rocket Burger, 2 Patty Burger, 1.5 Liter Drink", price: 1950 },
  { id: "bdeal_11", name: "JUMBO D-5", category: "Burgers Deals", desc: "1 Large Pizza, 3 Zinger Burgers, 1 Large Fries, 1.5 Liter Drink", price: 2600 },
  { id: "bdeal_12", name: "JUMBO D-6", category: "Burgers Deals", desc: "1 Large Pizza, 10 Pcs Hot Wings, 10 Pcs Nuggets, 1 Large Fries, 1.5 Liter Drink", price: 2600 },

  // --- BAR-B-Q ---
  { id: "bbq_1", name: "Nablets", category: "Bar-B-Q", variants: [{ name: 'Regular', price: 280 }, { name: 'Quarter', price: 430 }, { name: 'Half', price: 850 }, { name: 'Full (kg)', price: 1700 }] },
  { id: "bbq_2", name: "Chicken Tikka", category: "Bar-B-Q", variants: [{ name: 'Regular', price: 250 }, { name: 'Quarter', price: 380 }, { name: 'Half', price: 750 }, { name: 'Full (kg)', price: 1500 }] },
  { id: "bbq_3", name: "Malai Boti", category: "Bar-B-Q", variants: [{ name: 'Regular', price: 300 }, { name: 'Quarter', price: 450 }, { name: 'Half', price: 900 }, { name: 'Full (kg)', price: 1800 }] },
  { id: "bbq_4", name: "Kastoori Boti", category: "Bar-B-Q", variants: [{ name: 'Regular', price: 310 }, { name: 'Quarter', price: 480 }, { name: 'Half', price: 900 }, { name: 'Full (kg)', price: 1900 }] },
  { id: "bbq_5", name: "Green Boti", category: "Bar-B-Q", variants: [{ name: 'Regular', price: 320 }, { name: 'Quarter', price: 480 }, { name: 'Half', price: 900 }, { name: 'Full (kg)', price: 1900 }] },
  { id: "bbq_6", name: "Achari Boti", category: "Bar-B-Q", variants: [{ name: 'Regular', price: 320 }, { name: 'Quarter', price: 480 }, { name: 'Half', price: 900 }, { name: 'Full (kg)', price: 1900 }] },
  { id: "bbq_7", name: "Sweet Peri Boti", category: "Bar-B-Q", variants: [{ name: 'Regular', price: 320 }, { name: 'Quarter', price: 480 }, { name: 'Half', price: 900 }, { name: 'Full (kg)', price: 1900 }] },
  { id: "bbq_8", name: "Sheesh Tao Boti", category: "Bar-B-Q", variants: [{ name: 'Regular', price: 320 }, { name: 'Quarter', price: 480 }, { name: 'Half', price: 900 }, { name: 'Full (kg)', price: 1900 }] },
  { id: "bbq_9", name: "Cheese Boti", category: "Bar-B-Q", variants: [{ name: 'Regular', price: 400 }, { name: 'Quarter', price: 550 }, { name: 'Half', price: 1100 }, { name: 'Full (kg)', price: 2100 }] },
  { id: "bbq_10", name: "Irani Tikka", category: "Bar-B-Q", variants: [{ name: 'Regular', price: 300 }, { name: 'Quarter', price: 400 }, { name: 'Half', price: 800 }, { name: 'Full (kg)', price: 1600 }] },

  // --- KABAB ---
  { id: "kabab_1", name: "Chicken Kabab", category: "Kabab", variants: [{ name: 'Regular', price: 120 }, { name: 'Half', price: 800 }, { name: 'Full (kg)', price: 1600 }] },
  { id: "kabab_2", name: "Chicken Green Kabab", category: "Kabab", variants: [{ name: 'Regular', price: 130 }, { name: 'Half', price: 850 }, { name: 'Full (kg)', price: 1650 }] },
  { id: "kabab_3", name: "Reshmi Kabab", category: "Kabab", variants: [{ name: 'Regular', price: 130 }, { name: 'Half', price: 850 }, { name: 'Full (kg)', price: 1700 }] },
  { id: "kabab_4", name: "Gola Kabab", category: "Kabab", variants: [{ name: 'Regular', price: 130 }, { name: 'Half', price: 850 }, { name: 'Full (kg)', price: 1700 }] },
  { id: "kabab_5", name: "Little Chef Special Kabab", category: "Kabab", variants: [{ name: 'Regular', price: 150 }, { name: 'Half', price: 1000 }, { name: 'Full (kg)', price: 1980 }] },
  { id: "kabab_6", name: "Gola Cheese Kabab", category: "Kabab", variants: [{ name: 'Regular', price: 160 }, { name: 'Half', price: 1050 }, { name: 'Full (kg)', price: 2100 }] },
  { id: "kabab_7", name: "Chicken Cheese Kabab", category: "Kabab", variants: [{ name: 'Regular', price: 150 }, { name: 'Half', price: 1050 }, { name: 'Full (kg)', price: 2050 }] },
  { id: "kabab_8", name: "Beef Kabab", category: "Kabab", variants: [{ name: 'Regular', price: 140 }, { name: 'Half', price: 850 }, { name: 'Full (kg)', price: 1700 }] },
  { id: "kabab_9", name: "Beef Cheese Kabab", category: "Kabab", variants: [{ name: 'Regular', price: 170 }, { name: 'Half', price: 1100 }, { name: 'Full (kg)', price: 2200 }] },

  // --- CHICKEN PIECE ---
  { id: "cpiece_1", name: "Chicken Chest Piece", category: "Chicken Piece", price: 480 },
  { id: "cpiece_2", name: "Chicken Leg Piece", category: "Chicken Piece", price: 450 },
  { id: "cpiece_3", name: "Malai Piece", category: "Chicken Piece", price: 500 },

  // --- BALOCHI SAJJI ---
  { id: "sajji_1", name: "Sajji", category: "Balochi Sajji", variants: [{ name: 'Quarter Leg', price: 700 }, { name: 'Quarter Chest', price: 750 }, { name: 'Half', price: 1200 }, { name: 'Full (kg)', price: 2400 }] },
  { id: "sajji_2", name: "Kastori Sajji", category: "Balochi Sajji", variants: [{ name: 'Quarter Leg', price: 750 }, { name: 'Quarter Chest', price: 800 }, { name: 'Half', price: 1300 }, { name: 'Full (kg)', price: 2600 }] },
  { id: "sajji_3", name: "Achari Sajji", category: "Balochi Sajji", variants: [{ name: 'Quarter Leg', price: 750 }, { name: 'Quarter Chest', price: 800 }, { name: 'Half', price: 1300 }, { name: 'Full (kg)', price: 2600 }] },

  // --- KARAHI ---
  { id: "karahi_1", name: "Mutton Karahi", category: "Karahi", variants: [{ name: 'Half (kg)', price: 1899 }, { name: 'Full (kg)', price: 3799 }] },
  { id: "karahi_2", name: "Mutton White Makhni Karahi", category: "Karahi", variants: [{ name: 'Half (kg)', price: 1999 }, { name: 'Full (kg)', price: 3999 }] },
  { id: "karahi_3", name: "Chicken Karahi", category: "Karahi", variants: [{ name: 'Half (kg)', price: 999 }, { name: 'Full (kg)', price: 1799 }] },
  { id: "karahi_4", name: "Chicken White Karahi", category: "Karahi", variants: [{ name: 'Half (kg)', price: 1099 }, { name: 'Full (kg)', price: 2099 }] },
  { id: "karahi_5", name: "Beef Karahi", category: "Karahi", variants: [{ name: 'Half (kg)', price: 1499 }, { name: 'Full (kg)', price: 2799 }] },

  // --- BONELESS HANDI ---
  { id: "handi_1", name: "Special Reshmi Boti Handi", category: "Boneless Handi", variants: [{ name: 'Half Plate', price: 800 }, { name: 'Full Plate', price: 1500 }] },
  { id: "handi_2", name: "Chicken Makhni Handi", category: "Boneless Handi", variants: [{ name: 'Half Plate', price: 800 }, { name: 'Full Plate', price: 1500 }] },
  { id: "handi_3", name: "Kastori Boti Handi", category: "Boneless Handi", variants: [{ name: 'Half Plate', price: 800 }, { name: 'Full Plate', price: 1500 }] },
  { id: "handi_4", name: "White Badami Handi", category: "Boneless Handi", variants: [{ name: 'Half Plate', price: 800 }, { name: 'Full Plate', price: 1500 }] },
  { id: "handi_5", name: "Achari Handi", category: "Boneless Handi", variants: [{ name: 'Half Plate', price: 800 }, { name: 'Full Plate', price: 1500 }] },
  { id: "handi_6", name: "Jangli Tawa Handi", category: "Boneless Handi", variants: [{ name: 'Half Plate', price: 700 }, { name: 'Full Plate', price: 1300 }] },

  // --- TAWA CHICKEN ---
  { id: "tawa_1", name: "Chatkhara Tawa Piece", category: "Tawa Chicken", price: 750 },
  { id: "tawa_2", name: "Gravy Tawa Piece", category: "Tawa Chicken", price: 800 },
  { id: "tawa_3", name: "Boneless Tawa Piece", category: "Tawa Chicken", price: 800 },
  { id: "tawa_4", name: "Malai Tawa Piece", category: "Tawa Chicken", price: 900 },
  { id: "tawa_5", name: "Bonless Malai Tawa Piece", category: "Tawa Chicken", price: 900 },
  { id: "tawa_6", name: "Chicken Gravy Kabab", category: "Tawa Chicken", price: 480 },
  { id: "tawa_7", name: "Beef Gravy Kabab", category: "Tawa Chicken", price: 480 },
  { id: "tawa_8", name: "Chicken Qeema", category: "Tawa Chicken", price: 750 },
  { id: "tawa_9", name: "Chicken Egg Qeema", category: "Tawa Chicken", price: 800 },
  { id: "tawa_10", name: "Chicken White Qeema", category: "Tawa Chicken", price: 900 },
  { id: "tawa_11", name: "Beef Qeema", category: "Tawa Chicken", price: 1000 },

  // --- GRILL CHARGHA ---
  { id: "chargha_1", name: "Grill Chargha", category: "Grill Chargha", price: 1700 },

  // --- FISH ---
  { id: "fish_1", name: "Grill Fish", category: "Fish", variants: [{ name: 'Full (kg)', price: 1680 }] },
  { id: "fish_2", name: "Crispy Finger Fish", category: "Fish", variants: [{ name: 'Full (kg)', price: 2800 }] },
  { id: "fish_3", name: "Fish Karahi", category: "Fish", variants: [{ name: 'Full (kg)', price: 2800 }] }
];

const CATEGORIES = [...new Set(INITIAL_MENU.map(item => item.category))];

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [menuItems, setMenuItems] = useState(INITIAL_MENU);

  useEffect(() => {
    // Add SEO Meta tags
    document.title = `${BUSINESS_INFO.fullName} | ${BUSINESS_INFO.tagline}`;
    const metaDescription = document.createElement('meta');
    metaDescription.name = "description";
    metaDescription.content = `Premium Fast Food, BBQ, Pizza and Desi Cuisine in Lahore. Order online from ${BUSINESS_INFO.fullName}.`;
    document.head.appendChild(metaDescription);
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
            <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-red-200">
              <Utensils size={20} />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight text-red-600 uppercase leading-none">{BUSINESS_INFO.name}</h1>
              <p className="text-[10px] font-semibold text-zinc-500 uppercase tracking-widest">{BUSINESS_INFO.tagline}</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 font-semibold text-sm">
            <button onClick={() => navigateTo('home')} className={`hover:text-red-600 transition-colors ${currentPage === 'home' ? 'text-red-600' : 'text-zinc-600'}`}>Home</button>
            <button onClick={() => navigateTo('menu')} className={`hover:text-red-600 transition-colors ${currentPage === 'menu' ? 'text-red-600' : 'text-zinc-600'}`}>Menu</button>
            <button onClick={() => navigateTo('gallery')} className={`hover:text-red-600 transition-colors ${currentPage === 'gallery' ? 'text-red-600' : 'text-zinc-600'}`}>Gallery</button>
            <button onClick={() => navigateTo('about')} className={`hover:text-red-600 transition-colors ${currentPage === 'about' ? 'text-red-600' : 'text-zinc-600'}`}>About</button>
          </nav>

          <div className="flex items-center gap-4">
            <a href={`https://wa.me/${BUSINESS_INFO.whatsapp.replace('+', '')}`} target="_blank" rel="noreferrer" 
               className="hidden lg:flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full font-bold text-sm hover:bg-green-100 transition">
              <MessageSquare size={16} /> Order on WhatsApp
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
              <button onClick={() => navigateTo('gallery')} className="flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 hover:text-red-600 transition text-left"><ImageIcon size={20}/> Gallery</button>
              <button onClick={() => navigateTo('about')} className="flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 hover:text-red-600 transition text-left"><Info size={20}/> About Us</button>
            </div>
            <div className="mt-auto p-6 bg-zinc-50 border-t border-zinc-100">
              <p className="text-sm text-zinc-500 font-semibold mb-3 text-center">Need help? Contact us</p>
              <a href={`https://wa.me/${BUSINESS_INFO.whatsapp.replace('+', '')}`} className="flex items-center justify-center gap-2 bg-green-500 text-white p-3 rounded-xl font-bold shadow-md shadow-green-200">
                <MessageSquare size={20} /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      )}

      {/* PAGE CONTENT */}
      <main className="min-h-[80vh]">
        {currentPage === 'home' && <HomePage navigateTo={navigateTo} />}
        {currentPage === 'menu' && <MenuPage menuItems={menuItems} addToCart={addToCart} />}
        {currentPage === 'gallery' && <GalleryPage />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'admin' && <AdminPage menuItems={menuItems} setMenuItems={setMenuItems} />}
      </main>

      {/* FOOTER */}
      <footer className="bg-zinc-950 text-zinc-300 pt-16 pb-8 border-t-[6px] border-red-600">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white">
                <Utensils size={20} />
              </div>
              <div>
                <h2 className="text-xl font-black text-white uppercase leading-none">{BUSINESS_INFO.name}</h2>
                <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest">{BUSINESS_INFO.tagline}</p>
              </div>
            </div>
            <p className="text-sm text-zinc-400 mb-6 leading-relaxed">
              Premium fast food, mouth-watering BBQ, cheesy pizzas, and authentic Desi cuisine delivered fresh to your doorstep in Lahore.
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
              <li><button onClick={() => navigateTo('gallery')} className="hover:text-red-500 transition">Food Gallery</button></li>
              <li><button onClick={() => navigateTo('about')} className="hover:text-red-500 transition">About Us</button></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2"><MapPin size={18} className="text-red-500"/> Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-red-500 shrink-0 mt-0.5" />
                <span className="leading-tight">{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-red-500 shrink-0" />
                <span className="font-semibold">{BUSINESS_INFO.displayPhone}</span>
              </li>
              <li className="flex items-center gap-3">
                <MessageSquare size={18} className="text-green-500 shrink-0" />
                <span className="font-semibold">{BUSINESS_INFO.whatsapp}</span>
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
            <h3 className="text-white font-bold text-lg mb-6">Location</h3>
            <div className="w-full h-32 bg-zinc-800 rounded-xl overflow-hidden relative group border border-zinc-700">
              <div className="absolute inset-0 flex items-center justify-center bg-zinc-900/50 group-hover:bg-zinc-900/20 transition cursor-pointer" onClick={() => window.open(BUSINESS_INFO.mapsLink, '_blank')}>
                <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 flex items-center gap-2 text-white text-sm font-bold shadow-xl group-hover:scale-105 transition">
                  <MapPin size={16} className="text-red-500"/> View Map
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-zinc-800 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-500 font-medium">
          <p>&copy; {new Date().getFullYear()} {BUSINESS_INFO.fullName}. All rights reserved.</p>
          <button onClick={() => navigateTo('admin')} className="mt-4 md:mt-0 opacity-50 hover:opacity-100 flex items-center gap-1"><Settings size={12}/> Admin Panel</button>
        </div>
      </footer>

      {/* CART DRAWER / CHECKOUT */}
      {isCartOpen && (
        <CartDrawer 
          cart={cart} 
          close={() => setIsCartOpen(false)} 
          updateQty={updateCartQty} 
          remove={removeFromCart} 
          total={cartTotal}
        />
      )}
    </div>
  );
}

// ============================================================================
// PAGE COMPONENTS
// ============================================================================

function HomePage({ navigateTo }) {
  return (
    <div className="animate-in fade-in duration-500">
      {/* HERO SECTION */}
      <section className="relative bg-zinc-900 text-white overflow-hidden">
        {/* Background Graphic elements to simulate premium food feel without relying on external images */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
           <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[60%] rounded-full bg-red-600 blur-[120px]"></div>
           <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[60%] rounded-full bg-yellow-500 blur-[120px]"></div>
           <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px', opacity: 0.1 }}></div>
        </div>

        <div className="container mx-auto px-4 py-24 md:py-32 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-800/80 border border-zinc-700 text-yellow-500 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
              <Star size={12} fill="currentColor" /> {BUSINESS_INFO.tagline}
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tight">
              Fresh, Delicious & <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600">Authentic</span> Food
            </h1>
            <p className="text-lg md:text-xl text-zinc-300 font-medium max-w-lg mx-auto md:mx-0 leading-relaxed">
              Premium Fast Food, BBQ, Pizza and Desi Cuisine Delivered Fresh To Your Doorstep in Lahore.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <button onClick={() => navigateTo('menu')} className="w-full sm:w-auto px-8 py-4 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-bold text-lg shadow-lg shadow-red-600/30 transition transform hover:-translate-y-1 flex items-center justify-center gap-2">
                Order Online <ArrowRight size={20} />
              </button>
              <a href={`https://wa.me/${BUSINESS_INFO.whatsapp.replace('+', '')}`} target="_blank" rel="noreferrer" className="w-full sm:w-auto px-8 py-4 bg-zinc-800 hover:bg-zinc-700 text-white rounded-2xl font-bold text-lg border border-zinc-700 transition flex items-center justify-center gap-2">
                <MessageSquare size={20} className="text-green-500"/> WhatsApp Order
              </a>
            </div>
          </div>
          
          <div className="hidden md:flex justify-center relative">
            <div className="w-[400px] h-[400px] relative rounded-full border-[8px] border-zinc-800 bg-zinc-900 shadow-2xl overflow-hidden flex items-center justify-center">
              <img 
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80" 
                alt="Delicious BBQ Feast" 
                className="absolute inset-0 w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-red-950/80 to-transparent"></div>
              <div className="relative z-10 text-center">
                 <div className="text-3xl font-black text-white drop-shadow-md">LITTLE CHEF</div>
                 <div className="text-yellow-400 font-bold tracking-widest mt-2 uppercase text-sm drop-shadow-sm">Grill Master</div>
              </div>
              
              <div className="absolute top-10 right-10 bg-white text-zinc-900 font-bold px-4 py-2 rounded-full shadow-xl flex items-center gap-1 text-sm transform rotate-6">
                <Star size={14} fill="#eab308" className="text-yellow-500"/> Top Rated
              </div>
              <div className="absolute bottom-10 left-10 bg-red-600 text-white font-bold px-4 py-2 rounded-full shadow-xl flex items-center gap-1 text-sm transform -rotate-6">
                100% Fresh
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS SECTION */}
      <section className="py-12 bg-white border-b border-zinc-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-x divide-zinc-100">
            <div className="p-4">
              <ShieldCheck size={32} className="mx-auto text-red-600 mb-3" />
              <h3 className="font-bold text-zinc-800">Quality Food</h3>
              <p className="text-xs text-zinc-500 mt-1">Premium Ingredients</p>
            </div>
            <div className="p-4">
              <Clock size={32} className="mx-auto text-red-600 mb-3" />
              <h3 className="font-bold text-zinc-800">Fast Delivery</h3>
              <p className="text-xs text-zinc-500 mt-1">Hot & Fresh</p>
            </div>
            <div className="p-4">
              <Star size={32} className="mx-auto text-red-600 mb-3" />
              <h3 className="font-bold text-zinc-800">Grill Master</h3>
              <p className="text-xs text-zinc-500 mt-1">Authentic BBQ</p>
            </div>
            <div className="p-4">
              <MapPin size={32} className="mx-auto text-red-600 mb-3" />
              <h3 className="font-bold text-zinc-800">Karim Park</h3>
              <p className="text-xs text-zinc-500 mt-1">Lahore</p>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK MENU CATEGORIES */}
      <section className="py-20 bg-zinc-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-zinc-900 mb-4 tracking-tight">Explore Our Menu</h2>
            <div className="w-20 h-1 bg-red-600 mx-auto rounded-full mb-4"></div>
            <p className="text-zinc-500 font-medium">From cheesy pizzas to authentic Desi BBQ, we have something to satisfy every craving.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: 'Pizzas', img: FOOD_IMAGES.pizzas },
              { name: 'Burgers', img: FOOD_IMAGES.burgers },
              { name: 'Bar-B-Q', img: FOOD_IMAGES.bbq },
              { name: 'Deals', img: FOOD_IMAGES.deals },
              { name: 'Shawarma', img: FOOD_IMAGES.shawarma },
              { name: 'Platters', img: FOOD_IMAGES.platters }
            ].map((cat, i) => (
              <div key={i} onClick={() => navigateTo('menu')} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-zinc-100 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition duration-300 group">
                <div className="h-24 relative overflow-hidden">
                  <img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500"/>
                  <div className="absolute inset-0 bg-black/30"></div>
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-bold text-zinc-800 group-hover:text-red-600 transition-colors">{cat.name}</h3>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <button onClick={() => navigateTo('menu')} className="inline-flex items-center gap-2 px-8 py-3 bg-zinc-900 text-white font-bold rounded-full hover:bg-red-600 transition shadow-lg">
              View Full Menu <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function MenuPage({ menuItems, addToCart }) {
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
      const y = el.getBoundingClientRect().top + window.scrollY - 100; // Offset for fixed header
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen animate-in fade-in">
      {/* SIDEBAR CATEGORIES (Desktop) */}
      <aside className="hidden md:block w-64 shrink-0 bg-white border-r border-zinc-200 sticky top-20 h-[calc(100vh-5rem)] overflow-y-auto custom-scrollbar">
        <div className="p-4">
          <input 
            type="text" 
            placeholder="Search menu..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-zinc-100 border-none rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-red-500 outline-none"
          />
        </div>
        <div className="pb-8">
          {displayedCategories.map(cat => (
            <button 
              key={cat}
              onClick={() => scrollToCategory(cat)}
              className={`w-full text-left px-6 py-3 font-semibold text-sm border-l-4 transition-colors ${activeCategory === cat ? 'border-red-600 bg-red-50 text-red-700' : 'border-transparent text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </aside>

      {/* TOP CATEGORIES (Mobile) */}
      <div className="md:hidden bg-white sticky top-20 z-40 border-b border-zinc-200 shadow-sm">
        <div className="p-3">
          <input 
            type="text" 
            placeholder="Search menu..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-zinc-100 border-none rounded-lg px-4 py-2 text-sm font-medium focus:ring-2 focus:ring-red-500 outline-none"
          />
        </div>
        {!search && (
          <div className="flex overflow-x-auto hide-scrollbar px-2 pb-2 gap-2">
            {CATEGORIES.map(cat => (
              <button 
                key={cat}
                onClick={() => scrollToCategory(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold transition-colors border ${activeCategory === cat ? 'bg-red-600 text-white border-red-600' : 'bg-white text-zinc-600 border-zinc-200'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* MENU LIST */}
      <div className="flex-1 p-4 md:p-8 bg-zinc-50">
        {displayedCategories.length === 0 ? (
          <div className="text-center py-20 text-zinc-500 font-medium">
            No items found matching "{search}"
          </div>
        ) : (
          displayedCategories.map(cat => (
            <div key={cat} ref={el => categoryRefs.current[cat] = el} className="mb-12 scroll-mt-24">
              <h2 className="text-2xl font-black text-zinc-900 mb-6 uppercase tracking-tight flex items-center gap-3">
                {cat}
                <div className="h-px bg-zinc-200 flex-1"></div>
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredItems.filter(item => item.category === cat).map(item => (
                  <MenuItemCard key={item.id} item={item} addToCart={addToCart} />
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function MenuItemCard({ item, addToCart }) {
  const [selectedVariant, setSelectedVariant] = useState(item.variants ? item.variants[0] : null);

  const handleAdd = () => {
    addToCart(item, selectedVariant);
  };

  const itemImage = getFoodImageByCategory(item.category);

  // Fallback handler if Unsplash image fails to load (bulletproof design)
  const handleImageError = (e) => {
    e.target.onerror = null; // Prevent infinite loops
    e.target.src = FOOD_IMAGES.fallback;
  };

  return (
    <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full overflow-hidden group">
      {/* REAL FOOD IMAGE WITH HIGH FIDELITY COVER & TRANSITION EFFECT */}
      <div className="h-44 bg-zinc-100 w-full relative overflow-hidden">
        <img 
          src={itemImage} 
          alt={item.name} 
          onError={handleImageError}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        <span className="absolute top-3 left-3 bg-red-600 text-white font-bold text-[10px] uppercase px-2 py-1 rounded shadow">
          {item.category}
        </span>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-black text-lg text-zinc-800 leading-tight mb-1 group-hover:text-red-600 transition-colors">{item.name}</h3>
        {item.desc && <p className="text-xs text-zinc-500 font-medium leading-relaxed mb-3 line-clamp-3">{item.desc}</p>}
        
        <div className="mt-auto pt-4 flex flex-col gap-3">
          {item.variants ? (
            <div className="w-full">
              <select 
                className="w-full bg-zinc-50 border border-zinc-200 text-zinc-700 text-sm rounded-lg px-3 py-2 outline-none focus:border-red-500 font-bold appearance-none cursor-pointer"
                value={selectedVariant.name}
                onChange={(e) => setSelectedVariant(item.variants.find(v => v.name === e.target.value))}
                style={{ backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0.5rem center', backgroundSize: '1em' }}
              >
                {item.variants.map((v, i) => (
                  <option key={i} value={v.name}>{v.name} - Rs. {v.price}</option>
                ))}
              </select>
            </div>
          ) : (
            <div className="text-xl font-black text-red-600">Rs. {item.price}</div>
          )}
          
          <button 
            onClick={handleAdd}
            className="w-full bg-zinc-900 hover:bg-red-600 text-white font-bold py-3 px-4 rounded-xl transition-colors flex justify-center items-center gap-2 mt-auto shadow-md"
          >
            <Plus size={18} /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// CHECKOUT & CART SYSTEM
// ============================================================================

function CartDrawer({ cart, close, updateQty, remove, total }) {
  const [isCheckout, setIsCheckout] = useState(false);

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm transition-opacity" onClick={close}></div>
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        
        <div className="p-5 border-b border-zinc-100 flex justify-between items-center bg-zinc-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-red-600">
              <ShoppingCart size={20} />
            </div>
            <h2 className="font-black text-xl text-zinc-800">{isCheckout ? 'Checkout' : 'Your Order'}</h2>
          </div>
          <button onClick={close} className="p-2 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-full transition">
            <X size={24} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-zinc-500">
            <ShoppingCart size={64} className="mb-4 text-zinc-200" />
            <p className="text-lg font-bold text-zinc-700">Your cart is empty</p>
            <button onClick={close} className="mt-6 px-6 py-3 bg-red-600 text-white rounded-full font-bold shadow-lg hover:bg-red-700">Browse Menu</button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto bg-zinc-50 p-4">
              {isCheckout ? (
                <CheckoutForm cart={cart} total={total} close={close} />
              ) : (
                <div className="space-y-4">
                  {cart.map(item => (
                    <div key={item.cartId} className="bg-white p-4 rounded-2xl shadow-sm border border-zinc-100 flex gap-4">
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-bold text-zinc-800 leading-tight">{item.name}</h4>
                            {item.variant && <p className="text-xs text-zinc-500 font-medium mt-1 uppercase tracking-wide bg-zinc-100 inline-block px-2 py-0.5 rounded">{item.variant.name}</p>}
                          </div>
                          <button onClick={() => remove(item.cartId)} className="text-zinc-400 hover:text-red-500 p-1">
                            <Trash2 size={16} />
                          </button>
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
                <div className="flex justify-between mb-2 text-zinc-500 text-sm font-medium">
                  <span>Subtotal</span>
                  <span>Rs. {total}</span>
                </div>
                <div className="flex justify-between mb-4 text-zinc-500 text-sm font-medium">
                  <span>Delivery Charges</span>
                  <span>Calculated on WhatsApp</span>
                </div>
                <div className="flex justify-between mb-6 font-black text-xl text-zinc-800">
                  <span>Total</span>
                  <span className="text-red-600">Rs. {total}</span>
                </div>
                <button 
                  onClick={() => setIsCheckout(true)}
                  className="w-full bg-red-600 text-white font-bold py-4 rounded-xl text-lg hover:bg-red-700 shadow-xl transition-transform active:scale-95 flex items-center justify-center gap-2"
                >
                  Proceed to Checkout <ArrowRight size={20}/>
                </button>
              </div>
            )}
          </>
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
    
    let text = `🍔 *NEW ORDER - ${BUSINESS_INFO.fullName.toUpperCase()}*\n\n`;
    text += `*Customer Info:*\n`;
    text += `Name: ${form.name}\n`;
    text += `Phone: ${form.phone}\n`;
    if(form.whatsapp) text += `WhatsApp: ${form.whatsapp}\n`;
    
    text += `\n*Delivery Address:*\n`;
    if(form.house) text += `House: ${form.house}, `;
    if(form.street) text += `Street: ${form.street}, `;
    text += `\nArea: ${form.area}\n`;
    text += `City: ${form.city}\n`;
    if(form.address) text += `Full Address: ${form.address}\n`;
    if(form.locationLink) text += `📍 Maps Link: ${form.locationLink}\n`;
    
    text += `\n*Ordered Items:*\n`;
    cart.forEach(item => {
      const variantText = item.variant ? ` (${item.variant.name})` : '';
      text += `• ${item.qty}x ${item.name}${variantText} - Rs. ${item.activePrice * item.qty}\n`;
    });
    
    text += `\n*Total Amount:* PKR ${total}\n`;
    if(form.notes) text += `\n*Notes:* ${form.notes}\n`;
    text += `\nPlease confirm my order.`;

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
          <button type="button" onClick={getLocation} className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full flex items-center gap-1 hover:bg-blue-100 transition">
            {locating ? <span className="animate-pulse">Locating...</span> : <><Navigation size={12}/> Get GPS</>}
          </button>
        </div>
        
        <div className="space-y-3">
          {form.locationLink && (
            <div className="text-xs bg-green-50 text-green-700 p-2 rounded flex items-center gap-2 border border-green-200">
               <CheckCircle2 size={14}/> GPS Location Captured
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

      <button type="submit" className="w-full bg-[#25D366] text-white font-bold py-4 rounded-xl text-lg hover:bg-[#20bd5a] shadow-xl flex items-center justify-center gap-2">
        <MessageSquare size={22}/> Send Order via WhatsApp
      </button>
    </form>
  );
}

// ============================================================================
// SECONDARY PAGES
// ============================================================================

function AboutPage() {
  return (
    <div className="py-20 animate-in fade-in">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-zinc-900 mb-4">About Little Chef</h1>
          <div className="w-20 h-1 bg-red-600 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-zinc-600 font-medium leading-relaxed">Your always favorite spot in Karim Park, Lahore for authentic flavors.</p>
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-zinc-100">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-zinc-800">Our Story</h2>
              <p className="text-zinc-600 leading-relaxed text-justify">
                Located in the heart of Karim Park near Lala Dahi Bhallay, Little Chef Restaurant has grown to become a beloved landmark for food enthusiasts. We pride ourselves on offering a diverse menu that caters to all cravings — from our signature grilled BBQ and desi Karahi to modern fast food and cheesy pizzas.
              </p>
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-zinc-900 rounded-3xl overflow-hidden flex items-center justify-center relative shadow-2xl">
                 <Utensils size={100} className="text-zinc-700 absolute" />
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

function GalleryPage() {
  const galleryItems = [
    { cat: 'Pizza', img: FOOD_IMAGES.pizzas },
    { cat: 'Burgers', img: FOOD_IMAGES.burgers },
    { cat: 'BBQ Grill', img: FOOD_IMAGES.bbq },
    { cat: 'Desi Food', img: FOOD_IMAGES.karahi }, // Fixed Desi Food using beautiful chicken karahi image
    { cat: 'Family Dining', img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80" },
    { cat: 'Fast Food', img: FOOD_IMAGES.fried },
  ];

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = FOOD_IMAGES.fallback;
  };

  return (
    <div className="py-20 animate-in fade-in">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-zinc-900 mb-4">Food Gallery</h1>
          <div className="w-20 h-1 bg-red-600 mx-auto rounded-full mb-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, i) => (
            <div key={i} className="group relative rounded-3xl overflow-hidden aspect-[4/3] bg-zinc-100 shadow-sm border border-zinc-200">
               <img 
                 src={item.img} 
                 alt={item.cat} 
                 onError={handleImageError}
                 className="w-full h-full object-cover group-hover:scale-110 transition duration-500" 
               />
               <div className="absolute inset-0 bg-black/40 opacity-70 group-hover:opacity-30 transition-opacity"></div>
               <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                 <span className="font-bold tracking-widest uppercase text-lg shadow-sm">{item.cat}</span>
               </div>
            </div>
          ))}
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