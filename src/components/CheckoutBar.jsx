// src/components/CheckoutBar.jsx
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './CheckoutBar.css';

const CheckoutBar = ({ itemCount, totalAmount, onCheckout }) => {
  return (
    <AnimatePresence>
      {itemCount > 0 && (
        <motion.div 
          className="checkout-bar"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ 
            type: "spring", 
            stiffness: 300, 
            damping: 30,
            duration: 0.4
          }}
        >
          {/* Left: Item Count */}
          <div className="item-count">
            {itemCount} {itemCount === 1 ? 'item' : 'items'}
          </div>

          {/* Center: Checkout Button */}
          <button 
            className="checkout-button"
            onClick={onCheckout}
          >
            Review & Checkout
          </button>

          {/* Right: Total Amount (RENAMED CLASS) */}
          <div className="cb-total-amount">
            <span className="cb-currency-super">Ksh</span>
            {totalAmount}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CheckoutBar;