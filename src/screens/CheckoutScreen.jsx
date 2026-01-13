// src/screens/CheckoutScreen.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './CheckoutScreen.css';
import { RESTAURANT_CONFIG } from '../data/restaurantConfig';

const CheckoutScreen = ({ totalAmount, onBack, onPaymentComplete, onPaymentFail }) => {
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [mpesaNumber, setMpesaNumber] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');

  // Responsive heights using VW for mobile, fixed for tablets
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  
  React.useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Calculate responsive heights
  const isTablet = windowWidth >= 768;
  const mpesaHeight = isTablet ? 196 : (196 / 393) * windowWidth;
  const cardHeight = isTablet ? 280 : (280 / 393) * windowWidth;
  const collapsedHeight = isTablet ? 86 : (86 / 393) * windowWidth; // Updated from 80 to 86


  // Check if Pay Now button should be active
  const isPayNowActive = () => {
    if (selectedMethod === 'mpesa') {
      // Remove spaces and check if 9 digits
      const digitsOnly = mpesaNumber.replace(/\s/g, '');
      return digitsOnly.length === 9;
    } else if (selectedMethod === 'card') {
      // Remove spaces from card number and check all fields
      const cardDigits = cardNumber.replace(/\s/g, '');
      const expiryFormatted = expiryDate.replace(/\//g, '');
      return cardDigits.length === 16 && expiryFormatted.length === 4 && cvv.length === 3;
    } else if (selectedMethod === 'paypal') {
      return true; // PayPal redirects immediately
    }
    return false;
  };

  // Handle payment method selection
  const handleMethodSelect = (method) => {
    // Just toggle selection, no auto-redirect for PayPal
    setSelectedMethod(selectedMethod === method ? null : method);
  };

  // Format M-Pesa number (123 456 789)
  const handleMpesaChange = (e) => {
    const value = e.target.value.replace(/\D/g, ''); // Remove non-digits
    if (value.length <= 9) {
      let formatted = value;
      if (value.length > 3) {
        formatted = value.slice(0, 3) + ' ' + value.slice(3);
      }
      if (value.length > 6) {
        formatted = value.slice(0, 3) + ' ' + value.slice(3, 6) + ' ' + value.slice(6);
      }
      setMpesaNumber(formatted);
    }
  };

  // Format card number (0000 0000 0000 0000)
  const handleCardNumberChange = (e) => {
    const value = e.target.value.replace(/\D/g, ''); // Remove non-digits
    if (value.length <= 16) {
      const formatted = value.match(/.{1,4}/g)?.join(' ') || value;
      setCardNumber(formatted);
    }
  };

  // Format expiry date (MM/YY)
  const handleExpiryChange = (e) => {
    const value = e.target.value.replace(/\D/g, ''); // Remove non-digits
    if (value.length <= 4) {
      let formatted = value;
      if (value.length >= 2) {
        formatted = value.slice(0, 2) + '/' + value.slice(2);
      }
      setExpiryDate(formatted);
    }
  };

  // Handle CVV
  const handleCvvChange = (e) => {
    const value = e.target.value.replace(/\D/g, ''); // Remove non-digits
    if (value.length <= 3) {
      setCvv(value);
    }
  };

  // Handle Pay Now
  const handlePayNow = () => {
    if (isPayNowActive()) {
      // Call parent handler which will show LoadingScreen overlay
      if (onPaymentComplete) {
        onPaymentComplete({
          method: selectedMethod,
          amount: totalAmount,
          details: {
            mpesaNumber: selectedMethod === 'mpesa' ? mpesaNumber : null,
            cardNumber: selectedMethod === 'card' ? cardNumber : null,
          }
        });
      }
    }
  };

  return (
    <div 
      className="checkout-container"
      style={{ '--brand-color': RESTAURANT_CONFIG.branding.primary_color }}
    >
      {/* Header */}
      <div className="checkout-header">
        <button className="back-arrow" onClick={onBack} aria-label="Go back">
          <svg width="16" height="13.33" viewBox="0 0 16 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 7H1M1 7L7 1M1 7L7 13" stroke="#707070" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <h1 className="checkout-title">Checkout</h1>
      </div>

      {/* Amount Container */}
      <div className="amount-container">
        <span className="amount-label">Amount</span>
        <div className="amount-value">
          <span className="amount-currency">Ksh</span>
          <span className="amount-number">{totalAmount.toLocaleString()}</span>
        </div>
      </div>

      {/* Payment Methods */}
      <h2 className="payment-methods-title">Payment Methods</h2>

      <div className="payment-methods-list">
        {/* M-Pesa */}
        <motion.div
          className={`payment-card ${selectedMethod === 'mpesa' ? 'active' : ''}`}
          animate={{ height: selectedMethod === 'mpesa' ? mpesaHeight : collapsedHeight }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          <div className="payment-card-header" onClick={() => handleMethodSelect('mpesa')}>
            <div className="logo-container">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/M-PESA_LOGO-01.svg/2560px-M-PESA_LOGO-01.svg.png" 
                alt="M-Pesa" 
                className="payment-logo"
              />
            </div>
            <span className="payment-name">Mpesa</span>
            <label className="radio-wrapper-8" htmlFor="radio-mpesa">
              <input 
                id="radio-mpesa" 
                type="radio" 
                name="payment-method"
                checked={selectedMethod === 'mpesa'}
                readOnly
              />
              <span></span>
            </label>
          </div>

          <AnimatePresence>
            {selectedMethod === 'mpesa' && (
              <motion.div
                className="payment-card-content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <label className="input-label">Enter your M-Pesa number</label>
                <div className="phone-input-container">
                  <span className="country-code">+254</span>
                  <input
                    type="text"
                    className="phone-input"
                    placeholder="123 456 789"
                    value={mpesaNumber}
                    onChange={handleMpesaChange}
                    maxLength={11} // Including spaces
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* PayPal */}
        <div
          className={`payment-card ${selectedMethod === 'paypal' ? 'active' : ''}`}
        >
          <div className="payment-card-header" onClick={() => handleMethodSelect('paypal')}>
            <div className="logo-container">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/PayPal.svg/2560px-PayPal.svg.png" 
                alt="PayPal" 
                className="payment-logo"
              />
            </div>
            <span className="payment-name">Paypal</span>
            <label className="radio-wrapper-8" htmlFor="radio-paypal">
              <input 
                id="radio-paypal" 
                type="radio" 
                name="payment-method"
                checked={selectedMethod === 'paypal'}
                readOnly
              />
              <span></span>
            </label>
          </div>
        </div>

        {/* Credit/Debit Card */}
        <motion.div
          className={`payment-card ${selectedMethod === 'card' ? 'active' : ''}`}
          animate={{ height: selectedMethod === 'card' ? cardHeight : collapsedHeight }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          <div className="payment-card-header" onClick={() => handleMethodSelect('card')}>
            <div className="logo-container">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" 
                alt="Visa" 
                className="payment-logo"
              />
            </div>
            <span className="payment-name">Credit or Debit Card</span>
            <label className="radio-wrapper-8" htmlFor="radio-card">
              <input 
                id="radio-card" 
                type="radio" 
                name="payment-method"
                checked={selectedMethod === 'card'}
                readOnly
              />
              <span></span>
            </label>
          </div>

          <AnimatePresence>
            {selectedMethod === 'card' && (
              <motion.div
                className="payment-card-content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {/* Card Number */}
                <label className="input-label">Card number</label>
                <div className="card-input-container">
                  <svg 
                    className="card-icon" 
                    width="24" 
                    height="18.46" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                    strokeWidth="1.5"
                    stroke="#707070"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
                  </svg>
                  <input
                    type="text"
                    className="card-number-input"
                    placeholder="0000 0000 0000"
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    maxLength={19} // Including spaces
                  />
                </div>

                {/* Expiry & CVV Row */}
                <div className="card-details-row">
                  <div className="card-detail-group">
                    <label className="input-label">Expiry date</label>
                    <input
                      type="text"
                      className="card-detail-input"
                      placeholder="MM/YY"
                      value={expiryDate}
                      onChange={handleExpiryChange}
                      maxLength={5}
                    />
                  </div>

                  <div className="card-detail-group">
                    <label className="input-label">Security code</label>
                    <div className="cvv-input-container">
                      <input
                        type="text"
                        className="card-detail-input"
                        placeholder="CVV"
                        value={cvv}
                        onChange={handleCvvChange}
                        maxLength={3}
                      />
                      <svg 
                        className="cvv-icon" 
                        width="16" 
                        height="16" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        xmlns="http://www.w3.org/2000/svg"
                        strokeWidth="2"
                        stroke="#707070"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Pay Now Button - Fixed at Bottom */}
      <div className="checkout-pay-now-wrapper">
        <button 
          className={`pay-now-btn ${isPayNowActive() ? 'active' : ''}`}
          onClick={handlePayNow}
          disabled={!isPayNowActive()}
        >
          Pay Now
        </button>
      </div>
    </div>
  );
};

export default CheckoutScreen;