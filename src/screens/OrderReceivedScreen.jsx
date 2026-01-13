import React from 'react';
import './OrderReceivedScreen.css';
import { RESTAURANT_CONFIG } from '../data/restaurantConfig';

const OrderReceivedScreen = ({ 
  onBackToMenu, 
  cartItems = [], 
  totalAmount = 0
}) => {
  return (
    <div 
      className="order-received-container"
      style={{ '--brand-color': RESTAURANT_CONFIG.branding.primary_color }}
    >
      
      {/* 1. Top Icon */}
      <div className="or-icon-wrapper">
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          fill="currentColor" 
          className="or-icon-svg" 
        >
          <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
        </svg>
      </div>

      {/* 2. Success Message */}
      <h1 className="or-title">Order Received</h1>
      <p className="or-subtitle">Serving You In 15 Mins</p>

      {/* 3. Receipt Container */}
      <div className="receipt-card">
        
        {/* List of Items */}
        <div className="receipt-items">
          {cartItems.map((item, index) => (
            <div key={index} className="receipt-item">
              {/* Left side: Category + Name group */}
              <div className="item-info-group">
                <div className="item-category">{item.category}</div>
                <div className="item-name">{item.name}</div>
              </div>
              
              {/* Right side: Price with superscript Ksh (centered vertically) */}
              <div className="item-price">
                <span className="price-currency">Ksh</span>
                <span className="price-amount">
                  {(parseInt(item.price) * item.quantity).toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Divider Line */}
        <hr className="receipt-divider" />

        {/* Total Section */}
        <div className="receipt-total">
          <span className="total-label">Total</span>
          <div className="total-amount">
            <span className="price-currency">Ksh</span>
            <span>{totalAmount.toLocaleString()}</span>
          </div>
        </div>

      </div>

      {/* 4. Footer Button - Fixed at Bottom */}
      <div className="or-footer">
        <button className="back-home-btn" onClick={onBackToMenu}>
          Back to Menu
        </button>
      </div>

    </div>
  );
};

export default OrderReceivedScreen;