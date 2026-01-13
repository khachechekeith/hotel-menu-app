// src/data/restaurantConfig.js
// Restaurant branding and configuration

export const RESTAURANT_CONFIG = {
  // Basic Info
  name: "Java House",
  slogan: "Every Bean Tells A Story",
  logo_url: "https://prestigeplaza.co.ke/cdn/shop/files/JavaHouseLogo.webp?v=1754421923&width=1445",
  restaurant_image_url: "https://images.unsplash.com/photo-1689075531564-5c1a03c072a0?q=80&w=261&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // For WelcomeScreen background
  
  // Background Settings
  background: {
    type: "color", // "color" or "image"
    image_url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    color: "#FAFAFA",
    overlay_opacity: 0.25,
    blur_amount: 3
  },
  
  // Branding Colors - ONLY PRIMARY COLOR (user can change this)
  branding: {
    primary_color: "#CB2030" // This controls ALL buttons and brand-colored elements
  },
  
  // Currency
  currency: {
    symbol: "Ksh",
    code: "KES",
    position: "prefix"
  },
  
  // Contact Information
  contact: {
    phone: "+254 748 185530",
    email: "dining@serenahotel.com",
    website: "www.serenahotels.com"
  },
  
  // Operating Hours
  hours: {
    monday: { open: "06:00", close: "23:00" },
    tuesday: { open: "06:00", close: "23:00" },
    wednesday: { open: "06:00", close: "23:00" },
    thursday: { open: "06:00", close: "23:00" },
    friday: { open: "06:00", close: "23:00" },
    saturday: { open: "06:00", close: "23:00" },
    sunday: { open: "06:00", close: "23:00" }
  },
  
  // App Settings
  settings: {
    allow_special_requests: true,
    estimated_delivery_time: "30-45 minutes",
    minimum_order: 0,
    show_allergens: true,
    enable_ratings: true
  }
};

// Helper function to get current open/close status
export const isRestaurantOpen = () => {
  const now = new Date();
  const day = now.toLocaleDateString('en-US', { weekday: 'lowercase' });
  const currentTime = now.toTimeString().slice(0, 5);
  
  const hours = RESTAURANT_CONFIG.hours[day];
  return currentTime >= hours.open && currentTime <= hours.close;
};

// Helper function to format price with currency
export const formatPrice = (price) => {
  const { symbol, position } = RESTAURANT_CONFIG.currency;
  return position === 'prefix' ? `${symbol}${price}` : `${price}${symbol}`;
};

// Helper to check if using background image
export const hasBackgroundImage = () => {
  return RESTAURANT_CONFIG.background.type === "image";
};