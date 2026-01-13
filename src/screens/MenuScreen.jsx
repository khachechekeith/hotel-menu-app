import React, { useState, useEffect } from 'react';
import FoodCard from '../components/FoodCard';
import CategoryPicker from '../components/CategoryPicker';
import CheckoutBar from '../components/CheckoutBar';
import { MENU_ITEMS } from '../data/mockData';
import { RESTAURANT_CONFIG } from '../data/restaurantConfig';
import './MenuScreen.css';

function MenuScreen({ cart, setCart, itemCount, totalAmount, onCheckout }) {
  const [activeCategory, setActiveCategory] = useState("Main Courses");

  // Check if we need to scroll to a specific item (from ReviewOrder navigation)
  useEffect(() => {
    const scrollToItemId = sessionStorage.getItem('scrollToItem');
    const savedCategory = sessionStorage.getItem('activeCategory');
    
    if (scrollToItemId && savedCategory) {
      // Set the category first
      setActiveCategory(savedCategory);
      
      // Wait for render, then scroll to item
      setTimeout(() => {
        const itemElement = document.getElementById(`food-item-${scrollToItemId}`);
        if (itemElement) {
          itemElement.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
          });
          
          // Highlight briefly
          itemElement.style.transition = 'background-color 0.3s ease';
          itemElement.style.backgroundColor = 'rgba(207, 26, 129, 0.1)';
          setTimeout(() => {
            itemElement.style.backgroundColor = '';
          }, 1000);
        }
        
        // Clear the session storage
        sessionStorage.removeItem('scrollToItem');
        sessionStorage.removeItem('activeCategory');
      }, 300);
    }
  }, []);

  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

  // Determine if using background image
  const hasBackgroundImage = RESTAURANT_CONFIG.background.type === "image";
  
  // Get text colors based on background (WITH SAFE DEFAULTS)
  const textColor = hasBackgroundImage 
    ? (RESTAURANT_CONFIG.branding.text_on_image || "#FAFAFA")
    : (RESTAURANT_CONFIG.branding.text_primary || "#111111");
  
  const subtitleColor = hasBackgroundImage
    ? (RESTAURANT_CONFIG.branding.text_on_image || "#FAFAFA")
    : (RESTAURANT_CONFIG.branding.text_secondary || "#707070");

  // Update cart
  const updateCart = (itemId, quantity) => {
    if (quantity === 0) {
      // Remove item from cart
      const newCart = { ...cart };
      delete newCart[itemId];
      setCart(newCart);
    } else {
      setCart(prev => ({
        ...prev,
        [itemId]: quantity
      }));
    }
  };

  // Apply background image to container
  useEffect(() => {
    if (hasBackgroundImage) {
      const container = document.querySelector('.app-container');
      if (container) {
        // Set background image via style
        container.style.setProperty('--bg-image', `url(${RESTAURANT_CONFIG.background.image_url})`);
        container.style.setProperty('--bg-blur', `${RESTAURANT_CONFIG.background.blur_amount}px`);
        container.style.setProperty('--bg-overlay-opacity', RESTAURANT_CONFIG.background.overlay_opacity);
      }
    }
  }, [hasBackgroundImage]);

  return (
    <div 
      className={`app-container ${hasBackgroundImage ? 'has-bg-image' : ''}`}
      style={{
        backgroundColor: hasBackgroundImage ? 'transparent' : RESTAURANT_CONFIG.background.color,
        '--bg-image': hasBackgroundImage ? `url(${RESTAURANT_CONFIG.background.image_url})` : 'none',
        '--bg-blur': `${RESTAURANT_CONFIG.background.blur_amount || 0}px`,
        '--bg-overlay-opacity': RESTAURANT_CONFIG.background.overlay_opacity || 0.75
      }}
    >
      <div className="content-wrapper">
        {/* Header */}
        <header className="app-header">
          <div className="logo-circle">
            <img 
              src={RESTAURANT_CONFIG.logo_url}
              alt={`${RESTAURANT_CONFIG.name} Logo`}
              className="logo-image"
            />
          </div>
          <h1 style={{ color: textColor }}>
            {RESTAURANT_CONFIG.name}
          </h1>
          <p className="subtitle" style={{ color: subtitleColor }}>
            {/* FIXED: Changed from .description to .slogan */}
            {RESTAURANT_CONFIG.slogan}
          </p>
        </header>

        {/* Sticky Category Picker */}
        <CategoryPicker 
          activeCategory={activeCategory} 
          onSelectCategory={setActiveCategory} 
        />

        {/* Food List */}
        <div className="food-list">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <div key={item.id} id={`food-item-${item.id}`}>
                <FoodCard 
                  data={item}
                  quantity={cart[item.id] || 0}
                  onUpdateQuantity={(qty) => updateCart(item.id, qty)}
                />
              </div>
            ))
          ) : (
            <p style={{ color: '#707070', marginTop: '5vw' }}>
              No items in this category
            </p>
          )}
        </div>
      </div>

      {/* Fixed Checkout Bar - Only shows when items in cart */}
      <CheckoutBar 
        itemCount={itemCount}
        totalAmount={totalAmount}
        onCheckout={onCheckout}
      />
    </div>
  );
}

export default MenuScreen;