// src/screens/ReviewOrderScreen.jsx
// ONLY FIXES APPLIED - No layout changes + Max Servings Support

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './ReviewOrderScreen.css';
import { RESTAURANT_CONFIG } from '../data/restaurantConfig';

const ReviewOrderScreen = ({ cartItems, onBack, onPayNow, onPayAfterMeal, onQuantityUpdate, onItemClick }) => {
  const [activePickerIndex, setActivePickerIndex] = useState(null);

  // Calculate subtotal
  const subtotal = cartItems.reduce((sum, item) => {
    return sum + (parseInt(item.price) * item.quantity);
  }, 0);

  // Calculate tax (3% of subtotal)
  const tax = Math.round(subtotal * 0.03);
  
  // Calculate total
  const total = subtotal + tax;

  // Check if item is at max servings
  const isAtMax = (item) => {
    const maxServings = item.available_servings || 999;
    return item.quantity >= maxServings;
  };

  // FIX: Handle picker click - anywhere on picker makes it pink
  const handlePickerClick = (index, event) => {
    event.stopPropagation();
    setActivePickerIndex(index);
  };

  // FIX: Handle quantity increment
  const handleIncrement = (item, index, event) => {
    event.stopPropagation();
    setActivePickerIndex(index); // Make it pink
    
    // Don't increment if at max
    if (!isAtMax(item) && onQuantityUpdate) {
      onQuantityUpdate(item.id, item.quantity + 1);
    }
  };

  // FIX: Handle quantity decrement
  const handleDecrement = (item, index, event) => {
    event.stopPropagation();
    setActivePickerIndex(index); // Make it pink
    if (item.quantity > 1 && onQuantityUpdate) {
      onQuantityUpdate(item.id, item.quantity - 1);
    }
  };

  // Handle card click - navigate back to menu with this item
  const handleCardClick = (item, event) => {
    if (event.target.closest('.order-quantity-picker')) {
      return;
    }
    if (onItemClick) {
      onItemClick(item);
    }
  };

  return (
    <div 
      className="review-order-container"
      style={{ '--brand-color': RESTAURANT_CONFIG.branding.primary_color }}
    >
      {/* Header */}
      <header className="review-header">
        <button className="back-arrow" onClick={onBack}>
          <svg width="16" height="14" viewBox="0 0 16 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 7H1M1 7L7 1M1 7L7 13" stroke="#707070" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <h1 className="review-title">Review Order</h1>
      </header>

      {/* Order Items */}
      <div className="order-items">
        {cartItems.map((item, index) => {
          const atMax = isAtMax(item);
          
          return (
            <div 
              key={item.id} 
              className="order-card"
              onClick={(e) => handleCardClick(item, e)}
              style={{ cursor: 'pointer' }}
            >
              <img src={item.image} alt={item.name} className="order-image" />
              
              <div className="order-info">
                <p className="order-category">{item.category}</p>
                <h3 className="order-name">{item.name}</h3>
                <div className="order-price">
                  <span className="price-currency">Ksh</span>
                  {/* FIX: Dynamic price updates based on quantity */}
                  <span className="price-amount">
                    {(parseInt(item.price) * item.quantity).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* FIX: Quantity Picker - Entire area clickable, only one pink at a time */}
              <div 
                className={`order-quantity-picker ${activePickerIndex === index ? 'active' : ''}`}
                onClick={(e) => handlePickerClick(index, e)}
              >
                <button 
                  className="qty-btn"
                  onClick={(e) => handleDecrement(item, index, e)}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 12H18" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                
                {/* FIX: Slide animation same as FoodCard + "max" display */}
                <AnimatePresence mode="wait">
                  <motion.span 
                    key={atMax ? 'max' : item.quantity}
                    className="qty-number"
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 10, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {atMax ? 'max' : item.quantity.toString().padStart(2, '0')}
                  </motion.span>
                </AnimatePresence>
                
                <button 
                  className="qty-btn"
                  onClick={(e) => handleIncrement(item, index, e)}
                  style={{
                    opacity: atMax ? 0.5 : 1,
                    cursor: atMax ? 'not-allowed' : 'pointer'
                  }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 6V18M18 12H6" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Section */}
      <div className="order-summary">
        <div className="summary-row">
          <span className="summary-label">Tax & Service Fee</span>
          <div className="summary-amount">
            {/* FIX: Superscript Ksh */}
            <span className="amount-currency">Ksh</span>
            <span className="amount-value">{tax}</span>
          </div>
        </div>

        <div className="summary-row total-row">
          <span className="summary-label">Total</span>
          <div className="amount-value">
            {/* FIX: Superscript Ksh inside amount-value */}
            <span className="price-currency">Ksh</span>
            <span>{total.toLocaleString()}</span>
          </div>
        </div>

        <div className="payment-buttons">
          <button className="pay-later-btn" onClick={onPayAfterMeal}>
            Pay After Meal
          </button>
          <button className="pay-now-btn" onClick={onPayNow}>
            Pay Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewOrderScreen;